import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

// Activity Log schema for embedded histories
const ActivityLogSchema = new Schema({
  id: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['status', 'comment', 'photo', 'creation'], 
    required: true 
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  timestamp: { type: String, required: true },
  author: { type: String, required: true },
  photoUrl: { type: String },
  visibility: { type: String, enum: ['Internal', 'Public'] }
});

// Ticket schema
const TicketSchema = new Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Plumbing', 'Electrical', 'HVAC', 'Structural', 'Other', 'Custodial', 'Lab Equipment/Facilities', 'Chemistry Lab', 'Computer Lab', 'Electronics Lab', 'Physics Lab', 'Robotics Lab', 'Washrooms'], 
    required: true 
  },
  priority: { 
    type: String, 
    enum: ['High', 'Normal', 'Low'], 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['Pending', 'In Progress', 'Completed', 'Pending Review', 'Resolved'], 
    required: true 
  },
  timeAgo: { type: String },
  createdTime: { type: String },
  reporter: { type: String, required: true },
  reporterId: { type: String },
  sucNumber: { type: String },
  branch: { type: String },
  building: { type: String },
  location: { type: String, required: true },
  description: { type: String, required: true },
  assignedTo: { type: String },
  slaHours: { type: Number },
  slaPercentRemaining: { type: Number },
  photos: [{ type: String }],
  history: [ActivityLogSchema]
}, {
  timestamps: true
});

export const TicketModel = models.Ticket || model('Ticket', TicketSchema);
