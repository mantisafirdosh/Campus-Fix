import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { initialTickets } from '../data.js';
import { TicketModel } from './ticketModel.js';

const LOCAL_DB_PATH = path.join(process.cwd(), 'src', 'db', 'local_db.json');

export class CampusDatabase {
  static isMongoConnected = false;
  static isConnecting = false;

  static async connect() {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      console.log('MongoDB: No MONGODB_URI detected in environment. Running in persistent fallback JSON mode.');
      this.ensureLocalFileDb();
      return false;
    }

    if (this.isMongoConnected) return true;
    if (this.isConnecting) return false;

    try {
      this.isConnecting = true;
      console.log('MongoDB: Found MONGODB_URI. Attempting to connect to database...');
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
      });
      this.isMongoConnected = true;
      console.log('MongoDB: Successfully connected to remote database Atlas/Instance.');
      
      // Clear Mongo database to ensure complete clean-slate for user's fresh app request
      console.log('MongoDB: Cleaning up pre-existing collections for a fresh end-to-end launch...');
      await TicketModel.deleteMany({});
      console.log('MongoDB: Database successfully cleared.');
      
      return true;
    } catch (error) {
      console.warn('MongoDB connection unavailable (falling back gracefully to stateful JSON database):', error.message || error);
      this.isMongoConnected = false;
      this.ensureLocalFileDb();
      return false;
    } finally {
      this.isConnecting = false;
    }
  }

  // Ensure JSON database exists
  static ensureLocalFileDb() {
    const dir = path.dirname(LOCAL_DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(LOCAL_DB_PATH)) {
      fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initialTickets, null, 2), 'utf-8');
      console.log(`Fallback Local DB: Created file at ${LOCAL_DB_PATH}`);
    }
  }

  // Helper to read local JSON
  static readLocalFileDb() {
    this.ensureLocalFileDb();
    try {
      const data = fs.readFileSync(LOCAL_DB_PATH, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Failed to read local JSON database', error);
      return initialTickets;
    }
  }

  // Helper to write local JSON
  static writeLocalFileDb(tickets) {
    this.ensureLocalFileDb();
    try {
      fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(tickets, null, 2), 'utf-8');
    } catch (error) {
      console.error('Failed to write to local JSON database', error);
    }
  }

  // DB API: Get all tickets
  static async getTickets() {
    const isConnected = await this.connect();
    if (isConnected) {
      try {
        const rawTickets = await TicketModel.find().lean();
        // Map any Mongoose document formats back to clean values
        return rawTickets.map((t) => ({
          id: t.id,
          title: t.title,
          category: t.category,
          priority: t.priority,
          status: t.status,
          timeAgo: t.timeAgo || 'Recently',
          createdTime: t.createdTime || new Date(t.createdAt).toLocaleDateString(),
          reporter: t.reporter,
          reporterId: t.reporterId || '',
          sucNumber: t.sucNumber || '',
          branch: t.branch || '',
          building: t.building,
          location: t.location,
          description: t.description,
          assignedTo: t.assignedTo || 'Unassigned',
          slaHours: t.slaHours || 4,
          slaPercentRemaining: t.slaPercentRemaining || 100,
          photos: t.photos || [],
          history: t.history || []
        }));
      } catch (error) {
        console.error('Mongo read failed, using JSON fallback', error);
        return this.readLocalFileDb();
      }
    } else {
      return this.readLocalFileDb();
    }
  }

  // DB API: Create ticket
  static async createTicket(ticket) {
    const isConnected = await this.connect();
    if (isConnected) {
      try {
        await TicketModel.create(ticket);
        console.log(`MongoDB: Created ticket ${ticket.id}`);
        return ticket;
      } catch (error) {
        console.error('Mongo write failed, saving to JSON fallback', error);
      }
    }
    
    // Fallback mode
    const list = this.readLocalFileDb();
    list.unshift(ticket);
    this.writeLocalFileDb(list);
    return ticket;
  }

  // DB API: Update ticket (e.g., Status, notes / histories)
  static async updateTicket(id, updates) {
    const isConnected = await this.connect();
    if (isConnected) {
      try {
        const docUpdates = { ...updates };
        
        // Remove helper logging structures from manual payload
        delete docUpdates.newLog;

        let query;
        if (updates.newLog) {
          query = TicketModel.findOneAndUpdate(
            { id }, 
            { 
              $set: docUpdates,
              $push: { history: { $each: [updates.newLog], $position: 0 } }
            }, 
            { new: true }
          );
        } else {
          query = TicketModel.findOneAndUpdate({ id }, { $set: docUpdates }, { new: true });
        }

        const updatedDoc = await query.lean();
        if (updatedDoc) {
          console.log(`MongoDB: Updated ticket ${id}`);
          return updatedDoc;
        }
      } catch (error) {
        console.error('Mongo update failed, falling back to JSON schema', error);
      }
    }

    // Fallback mode
    const list = this.readLocalFileDb();
    const index = list.findIndex(t => t.id === id);
    if (index !== -1) {
      const existing = list[index];
      const updatedTicket = { ...existing, ...updates };
      
      // If we have a new line to push to history
      if (updates.newLog) {
        updatedTicket.history = [updates.newLog, ...existing.history];
      }

      list[index] = updatedTicket;
      this.writeLocalFileDb(list);
      return updatedTicket;
    }
    return null;
  }

  // DB API: Delete ticket
  static async deleteTicket(id) {
    const isConnected = await this.connect();
    if (isConnected) {
      try {
        const res = await TicketModel.deleteOne({ id });
        return res.deletedCount > 0;
      } catch (error) {
        console.error('Mongo delete failed, fallback to JSON', error);
      }
    }

    const list = this.readLocalFileDb();
    const originalLen = list.length;
    const filtered = list.filter(t => t.id !== id);
    this.writeLocalFileDb(filtered);
    return filtered.length < originalLen;
  }

  static getModeString() {
    return this.isMongoConnected ? 'MongoDB Connected' : 'Fallback File System DB';
  }
}
