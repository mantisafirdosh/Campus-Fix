/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Wrench, 
  Droplet, 
  Zap, 
  Hourglass, 
  CheckCircle, 
  QrCode, 
  MapPin, 
  MoreVertical, 
  ArrowLeft, 
  Share2, 
  Calendar, 
  User, 
  Filter, 
  MessageSquare, 
  Phone, 
  Mail, 
  Menu, 
  Bell, 
  LogOut, 
  Search, 
  SlidersHorizontal,
  X,
  Camera,
  Layers,
  Shield,
  Clock,
  Plus,
  Send,
  Sparkles,
  Paperclip,
  Check,
  CheckCircle2,
  AlertTriangle,
  Info,
  ExternalLink,
  ChevronRight,
  BookOpen,
  Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { initialStaff, initialTickets } from './data.js';
import { generateAvatar } from './utils.js';

export const ADITYA_BRANCHES = [
  { name: 'ADC RJY', prefix: '244674', lat: 17.0253, lng: 81.7766, address: 'Aditya Degree College, Danavaipeta, Rajahmundry, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Rajahmundry+Andhra+Pradesh' },
  { name: 'ADC AKP', prefix: '246585', lat: 17.6896, lng: 83.0024, address: 'Aditya Degree College, Main Road, Anakapalle, Visakhapatnam, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Anakapalle+Andhra+Pradesh' },
  { name: 'ADC ASL', prefix: '244185', lat: 17.7249, lng: 83.3039, address: 'Aditya Degree College, Opposite RTC Complex, Asilmetta, Visakhapatnam, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Asilmetta+Visakhapatnam' },
  { name: 'ADC MTM', prefix: '249689', lat: 16.1830, lng: 81.1345, address: 'Aditya Degree College, Chilakalapudi, Machilipatnam, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Machilipatnam+Andhra+Pradesh' },
  { name: 'ADC KKD', prefix: '244497', lat: 16.9890, lng: 82.2439, address: 'Aditya Degree College, Srinagar, Kakinada, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Kakinada+Andhra+Pradesh' },
  { name: 'ADC VZM', prefix: '245564', lat: 18.1124, lng: 83.4072, address: 'Aditya Degree College, Balaji Junction, Vizianagaram, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Vizianagaram+Andhra+Pradesh' },
  { name: 'ADC VJA', prefix: '248574', lat: 16.5061, lng: 80.6480, address: 'Aditya Degree College, MG Road, Labbipet, Vijayawada, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Vijayawada+Andhra+Pradesh' },
  { name: 'ADC TPG', prefix: '245064', lat: 16.8143, lng: 81.5262, address: 'Aditya Degree College, KN Road, Tadepalligudem, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Tadepalligudem+Andhra+Pradesh' },
  { name: 'AWDC ASL', prefix: '246085', lat: 17.7249, lng: 83.3039, address: 'Aditya Women’s Degree College, VIP Road, Visakhapatnam, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Womens+Degree+College+Asilmetta+Visakhapatnam' },
  { name: 'AWDC GWK', prefix: '246764', lat: 17.6905, lng: 83.2045, address: 'Aditya Women’s Degree College, Gajuwaka, Visakhapatnam, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Womens+Degree+College+Gajuwaka+Visakhapatnam' },
  { name: 'AWDC RJY', prefix: '244885', lat: 17.0270, lng: 81.7900, address: 'Aditya Women’s Degree College, Danavaipeta, Rajahmundry, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Womens+Degree+College+Rajahmundry+Andhra+Pradesh' },
  { name: 'AWDC KKD', prefix: '244774', lat: 16.9890, lng: 82.2439, address: 'Aditya Women’s Degree College, Road No: 5, Srinagar, Kakinada, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Womens+Degree+College+Kakinada' },
  { name: 'AWDC SKLM', prefix: '245464', lat: 18.3019, lng: 83.8960, address: 'Aditya Women’s Degree College, Srikakulam Campus, Andhra Pradesh', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aditya+Womens+Degree+College+Srikakulam' }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('cfg_currentUser');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Auth screen inputs
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [authError, setAuthError] = useState('');

  // Student Portal Auth States
  const [loginMode, setLoginMode] = useState('staff'); // 'staff' or 'student'
  const [studentId, setStudentId] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [studentBranch, setStudentBranch] = useState('ADC RJY');
  const [studentAuthError, setStudentAuthError] = useState('');
  const [previewImageModal, setPreviewImageModal] = useState(null);

  // Student Dispatch Form States
  const [studentForm, setStudentForm] = useState({
    title: '',
    description: '',
    category: 'Plumbing',
    location: '',
    customLocationDetails: '',
    urgency: 'Normal',
    labNumber: '',
    affectedEquipment: ''
  });
  const [studentBase64Img, setStudentBase64Img] = useState('');

  // Backend state integration instead of local-only storage
  const [tickets, setTickets] = useState([]);
  const [dbStatus, setDbStatus] = useState({
    status: 'offline',
    database: 'Connecting to server...',
    mongoConnected: false
  });

  const [staffList, setStaffList] = useState(initialStaff);
  const [stats, setStats] = useState({ inProgress: 0, pendingReview: 0, completedToday: 0 });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  
  // Notification center
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Sidebar controls
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filter for Directory
  const [directoryFilter, setDirectoryFilter] = useState('All');
  const [directorySearch, setDirectorySearch] = useState('');

  // Filter for My Tickets
  const [myTicketsFilter, setMyTicketsFilter] = useState('All');

  // Interactive scanner simulation
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  // New Note state (on details page)
  const [newNoteValue, setNewNoteValue] = useState('');
  const [newNoteTargetVisibility, setNewNoteTargetVisibility] = useState('Internal (Technicians Only)');

  // Contact Drawer State
  const [activeContactStaff, setActiveContactStaff] = useState(null);
  const [simulatedChatText, setSimulatedChatText] = useState('');
  const [simulatedChatHistory, setSimulatedChatHistory] = useState([]);

  // Toast controls
  const [toastMessage, setToastMessage] = useState(null);

  // Load from Full-Stack MERN API on boot
  useEffect(() => {
    // 1. Fetch backend database status
    fetch('/api/db-status')
      .then(res => {
        if (!res.ok) throw new Error('Offline');
        return res.json();
      })
      .then(data => {
        setDbStatus(data);
      })
      .catch(err => {
        console.error('Failed to resolve DB status', err);
        setDbStatus({ status: 'offline', database: 'Server Offline', mongoConnected: false });
      });

    // 2. Fetch active work order tickets
    fetch('/api/tickets')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load tickets');
        return res.json();
      })
      .then((data) => {
        setTickets(data);
        
        // Dynamically compute layout statistics
        const inProgressCount = data.filter(t => t.status === 'In Progress').length;
        const pendingCount = data.filter(t => t.status === 'Pending' || t.status === 'Pending Review').length;
        const completedCount = data.filter(t => t.status === 'Completed').length;

        setStats({
          inProgress: inProgressCount,
          pendingReview: pendingCount,
          completedToday: completedCount
        });
      })
      .catch(err => {
        console.error('Full-stack loading failed.', err);
        triggerToast('Failed to connect to backend ticketing service.');
      });
  }, []);

  // Sync state modifications dynamically
  useEffect(() => {
    const inProgressCount = tickets.filter(t => t.status === 'In Progress').length;
    const pendingCount = tickets.filter(t => t.status === 'Pending' || t.status === 'Pending Review').length;
    const completedCount = tickets.filter(t => t.status === 'Completed').length;
    
    setStats({
      inProgress: inProgressCount,
      pendingReview: pendingCount,
      completedToday: completedCount
    });
  }, [tickets]);

  // Trigger Toast Notification
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Helper: Category styling mappings
  const getCategoryTheme = (category) => {
    switch (category) {
      case 'Plumbing':
        return {
          icon: <Droplet className="w-5 h-5 text-error" />,
          bgColor: 'bg-error-container/20',
          borderColor: 'border-error',
          textColor: 'text-error',
        };
      case 'Electrical':
        return {
          icon: <Zap className="w-5 h-5 text-tertiary" />,
          bgColor: 'bg-tertiary-container/10',
          borderColor: 'border-tertiary',
          textColor: 'text-tertiary',
        };
      case 'HVAC':
        return {
          icon: <Wrench className="w-5 h-5 text-primary" />,
          bgColor: 'bg-primary-container/10',
          borderColor: 'border-primary',
          textColor: 'text-primary',
        };
      case 'Lab Equipment/Facilities':
        return {
          icon: <BookOpen className="w-5 h-5 text-purple-600" />,
          bgColor: 'bg-purple-100/60',
          borderColor: 'border-purple-300',
          textColor: 'text-purple-700',
        };
      case 'Structural':
        return {
          icon: <Layers className="w-5 h-5 text-cyan-600" />,
          bgColor: 'bg-cyan-100/60',
          borderColor: 'border-cyan-300',
          textColor: 'text-cyan-700',
        };
      case 'Custodial':
        return {
          icon: <Shield className="w-5 h-5 text-orange-600" />,
          bgColor: 'bg-orange-100/50',
          borderColor: 'border-orange-300',
          textColor: 'text-orange-700',
        };
      case 'Chemistry Lab':
        return {
          icon: <BookOpen className="w-5 h-5 text-emerald-600" />,
          bgColor: 'bg-emerald-100/50',
          borderColor: 'border-emerald-300',
          textColor: 'text-emerald-700',
        };
      case 'Computer Lab':
        return {
          icon: <Layers className="w-5 h-5 text-blue-600" />,
          bgColor: 'bg-blue-100/50',
          borderColor: 'border-blue-300',
          textColor: 'text-blue-700',
        };
      case 'Electronics Lab':
        return {
          icon: <Zap className="w-5 h-5 text-amber-600" />,
          bgColor: 'bg-amber-100/50',
          borderColor: 'border-amber-300',
          textColor: 'text-amber-700',
        };
      case 'Physics Lab':
        return {
          icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
          bgColor: 'bg-indigo-100/50',
          borderColor: 'border-indigo-300',
          textColor: 'text-indigo-700',
        };
      case 'Robotics Lab':
        return {
          icon: <Wrench className="w-5 h-5 text-purple-600" />,
          bgColor: 'bg-purple-100/50',
          borderColor: 'border-purple-300',
          textColor: 'text-purple-700',
        };
      case 'Washrooms':
        return {
          icon: <Droplet className="w-5 h-5 text-sky-600" />,
          bgColor: 'bg-sky-100/50',
          borderColor: 'border-sky-300',
          textColor: 'text-sky-700',
        };
      default:
        return {
          icon: <Shield className="w-5 h-5 text-slate-500" />,
          bgColor: 'bg-slate-100',
          borderColor: 'border-slate-300',
          textColor: 'text-slate-700',
        };
    }
  };

  // Helper to resolve geographic telemetry data for tickets
  const resolveTicketBranchData = (ticket) => {
    if (!ticket) return null;
    if (ticket.branch) {
      const found = ADITYA_BRANCHES.find(b => b.name === ticket.branch);
      if (found) return found;
    }
    if (ticket.location) {
      const found = ADITYA_BRANCHES.find(b => ticket.location.includes(b.name));
      if (found) return found;
    }
    return ADITYA_BRANCHES[0]; // Fallback to Rajahmundry (default)
  };

  // Smart Staff Prioritization Recommendation Algorithm
  const getRecommendedStaff = (ticket) => {
    if (!ticket) return [];
    
    // Map ticket category to specialized staff profiles
    const categoryToSpecialization = {
      'Chemistry Lab': 'Chemistry',
      'Computer Lab': 'Computer',
      'Electronics Lab': 'Electronics',
      'Physics Lab': 'Physics',
      'Robotics Lab': 'Robotics',
      'Washrooms': 'Custodial/Washrooms',
      'Custodial': 'Custodial/Washrooms',
      'Electrical': 'Electronics',
      'Plumbing': 'Chemistry', // fallback or general plumbing
    };

    const targetSpec = categoryToSpecialization[ticket.category] || ticket.category;
    const ticketBranchName = ticket.branch || 'ADC RJY';

    return [...staffList].map(staff => {
      let score = 0;
      let reasons = [];

      // 1. Check specialization/department match
      const specMatches = staff.specialization === targetSpec || staff.department === ticket.category;
      if (specMatches) {
        score += 50;
        reasons.push(`Specialist in ${targetSpec}`);
      }

      // 2. Proximity: Check if currentLocation is same branch
      const isAtSameBranch = staff.currentLocation === ticketBranchName;
      if (isAtSameBranch) {
        score += 40;
        reasons.push(`Stationed at ${ticketBranchName} (On-Site proximity)`);
      } else {
        reasons.push(`Stationed at ${staff.currentLocation}`);
      }

      // 3. Status availability
      if (staff.statusColor === 'green') {
        score += 10;
        reasons.push('Available Now');
      } else if (staff.statusColor === 'amber') {
        score += 5;
        reasons.push('On Duty');
      } else {
        score -= 10;
        reasons.push('Offline');
      }

      return {
        ...staff,
        score,
        reasons
      };
    }).sort((a, b) => b.score - a.score);
  };

  // Action: Assign Tech to Incident
  const handleAssignTech = async (ticketId, techName) => {
    const timestampNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newLog = {
      id: `H-ASSIGN-${Date.now()}`,
      type: 'status',
      title: 'Dispatcher Assigned Technician',
      description: `Technician ${techName} was dispatched to the failure scene. Status updated to In Progress.`,
      timestamp: `Today, ${timestampNow}`,
      author: currentUser?.name || 'Dispatcher',
    };

    const updates = {
      status: 'In Progress',
      assignedTo: techName,
      newLog
    };

    try {
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        const updated = await response.json();
        setTickets(prev => prev.map(t => t.id === ticketId ? updated : t));
        if (selectedTicket && selectedTicket.id === ticketId) {
          setSelectedTicket(updated);
        }
        triggerToast(`Dispatched & Assigned to: ${techName}`);
      } else {
        throw new Error('Failed API response');
      }
    } catch (e) {
      // Offline fallback
      setTickets(prev => prev.map(t => {
        if (t.id === ticketId) {
          const updated = {
            ...t,
            status: 'In Progress',
            assignedTo: techName,
            history: [newLog, ...(t.history || [])]
          };
          if (selectedTicket && selectedTicket.id === ticketId) {
            setSelectedTicket(updated);
          }
          return updated;
        }
        return t;
      }));
      triggerToast(`Assigned: ${techName}`);
    }
  };

  // Action: Accept & Start Ticket
  const handleAcceptAndStart = async (ticketId, e) => {
    if (e) e.stopPropagation();
    
    const timestampNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newLog = {
      id: `H-ADD-${Date.now()}`,
      type: 'status',
      title: 'Status Updated to "In Progress"',
      description: `${currentUser?.name || 'Technician'} accepted the dispatch order and checked in.`,
      timestamp: `Today, ${timestampNow}`,
      author: currentUser?.name || 'Technician',
    };

    const updates = {
      status: 'In Progress',
      assignedTo: `${currentUser?.name || 'Technician'} (${currentUser?.email || 'Operations'})`,
      newLog
    };

    try {
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (!response.ok) throw new Error('Failed to update ticket status on backend');

      const updatedTicket = await response.json();
      
      setTickets(prev => prev.map(t => t.id === ticketId ? updatedTicket : t));
      
      setStats(prev => ({
        ...prev,
        pendingReview: Math.max(0, prev.pendingReview - 1),
        inProgress: prev.inProgress + 1
      }));

      triggerToast(`Ticket ${ticketId} accepted! Shifted database state to In Progress.`);
    } catch (error) {
      console.error(error);
      triggerToast('Error connecting to Server to accept ticket.');
    }
  };

  // Action: Add Note to ticket
  const handlePostNote = async (ticketId) => {
    if (!newNoteValue.trim()) return;

    const timestampNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const isInternal = newNoteTargetVisibility.includes('Internal');

    const newLog = {
      id: `H-ADD-${Date.now()}`,
      type: 'comment',
      title: isInternal ? 'Internal Dispatch Log Added' : 'Public Announcement Submitted',
      description: `"${newNoteValue}"`,
      timestamp: `Today, ${timestampNow}`,
      author: currentUser?.name || 'Technician',
      visibility: isInternal ? 'Internal' : 'Public'
    };

    try {
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newLog })
      });

      if (!response.ok) throw new Error('Failed to post note on backend');

      const updatedTicket = await response.json();
      setTickets(prev => prev.map(t => t.id === ticketId ? updatedTicket : t));
      
      setNewNoteValue('');
      triggerToast('Added comment to ticket activity stream!');
    } catch (error) {
      console.error(error);
      triggerToast('Failed to save comment to backend database.');
    }
  };

  // Action: Mark ticket as Resolved
  const handleMarkResolved = async (ticketId) => {
    const timestampNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newLog = {
      id: `H-ADD-${Date.now()}`,
      type: 'status',
      title: 'Ticket Marked as Resolved',
      description: `SLA Target Fulfilled. Maintenance inspection signed off by ${currentUser?.name || 'Technician'}.`,
      timestamp: `Today, ${timestampNow}`,
      author: currentUser?.name || 'Technician',
    };

    const updates = {
      status: 'Completed',
      newLog
    };

    try {
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (!response.ok) throw new Error('Failed to resolve ticket on backend');

      const updatedTicket = await response.json();
      setTickets(prev => prev.map(t => t.id === ticketId ? updatedTicket : t));
      
      setStats(prev => ({
        ...prev,
        inProgress: Math.max(0, prev.inProgress - 1),
        completedToday: prev.completedToday + 1
      }));

      triggerToast(`Ticket ${ticketId} successfully resolved and archived!`);
    } catch (error) {
      console.error(error);
      triggerToast('Failed to resolve ticket on backend database.');
    }
  };

  // Action: New Ticket Create
  const [newTicketForm, setNewTicketForm] = useState({
    branch: 'ADC RJY',
    location: '',
    category: 'Plumbing',
    description: '',
    customLocationDetails: ''
  });
  const [photoAddedSimulated, setPhotoAddedSimulated] = useState(false);

  const handleCreateTicketSubmit = async (e) => {
    e.preventDefault();
    if (!newTicketForm.location) {
      alert("Please select a location.");
      return;
    }
    if (!newTicketForm.description.trim()) {
      alert("Please provide issue description notes.");
      return;
    }

    const mockID = `TK-${Math.floor(1000 + Math.random() * 9000)}`;
    const timestampNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newTicket = {
      id: mockID,
      title: `Fault Reported: ${newTicketForm.category} in ${newTicketForm.location}`,
      category: newTicketForm.category,
      priority: 'High',
      status: 'Pending',
      timeAgo: 'Just now',
      createdTime: `Today, ${timestampNow}`,
      reporter: currentUser?.name || 'Emergency Dispatch Unit',
      building: newTicketForm.branch,
      branch: newTicketForm.branch,
      location: `${newTicketForm.location}${newTicketForm.customLocationDetails ? ` - ${newTicketForm.customLocationDetails}` : ''}`,
      description: newTicketForm.description,
      assignedTo: 'Unassigned',
      slaHours: 4,
      slaPercentRemaining: 100,
      photos: photoAddedSimulated ? ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=60'] : [],
      history: [
        {
          id: `H-INIT-${Date.now()}`,
          type: 'creation',
          title: 'Ticket Reported',
          description: `Dispatched order created by ${currentUser?.name || 'System Representative'}. Priority flagged as High.`,
          timestamp: `Today, ${timestampNow}`,
          author: currentUser?.name || 'Dispatcher',
        }
      ]
    };

    try {
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTicket)
      });

      if (!response.ok) throw new Error('Failed to create ticket on backend');

      const savedTicket = await response.json();
      setTickets(prev => [savedTicket, ...prev]);
      setStats(prev => ({
         ...prev,
        pendingReview: prev.pendingReview + 1
      }));

      // Reset Form
      setNewTicketForm({
        branch: 'ADC RJY',
        location: '',
        category: 'Plumbing',
        description: '',
        customLocationDetails: ''
      });
      setPhotoAddedSimulated(false);
      triggerToast(`Success! Generated Ticket ${savedTicket.id} and updated live database.`);
      setActiveTab('dashboard');
    } catch (error) {
      console.error(error);
      triggerToast('Failed to save ticket to backend database.');
    }
  };

  // Handle Student Auth Submit
  const handleStudentAuthSubmit = (e) => {
    e.preventDefault();
    setStudentAuthError('');

    const trimmedSuc = studentId.trim();
    if (!trimmedSuc) {
      setStudentAuthError('Please enter your 10-digit SUC Number.');
      return;
    }

    if (trimmedSuc.length !== 10 || !/^\d{10}$/.test(trimmedSuc)) {
      setStudentAuthError('SUC Number must be exactly 10 digits.');
      return;
    }

    const branchInfo = ADITYA_BRANCHES.find(b => b.name === studentBranch);
    if (!branchInfo) {
      setStudentAuthError('Please select a valid campus branch.');
      return;
    }

    if (!trimmedSuc.startsWith(branchInfo.prefix)) {
      setStudentAuthError(`Invalid SUC number for ${studentBranch}. It must start with the branch prefix ${branchInfo.prefix}.`);
      return;
    }

    if (!studentPassword || !studentPassword.trim()) {
      setStudentAuthError('Please enter your portal password.');
      return;
    }

    const verifiedSuc = trimmedSuc;
    const studentProfile = {
      name: `Student: ${verifiedSuc} (${studentBranch})`,
      email: `student-${verifiedSuc}@aditya.edu.in`,
      avatarUrl: generateAvatar(verifiedSuc),
      reporterId: verifiedSuc,
      sucNumber: verifiedSuc,
      branch: studentBranch,
      isStudent: true
    };

    localStorage.setItem('cfg_currentUser', JSON.stringify(studentProfile));
    setCurrentUser(studentProfile);
    triggerToast(`Welcome back! SUC ${verifiedSuc} Verified for ${studentBranch}.`);
    
    // reset inputs
    setStudentId('');
    setStudentPassword('');
  };

  // Handle Student Ticket Submit
  const handleStudentTicketSubmit = async (e) => {
    e.preventDefault();
    
    if (!studentForm.title.trim()) {
      alert("Please provide a descriptive title for this issue.");
      return;
    }
    if (!studentForm.location) {
      alert("Please select the target campus complex sector.");
      return;
    }
    if (!studentForm.description.trim()) {
      alert("Please enter a detailed description of the incident.");
      return;
    }

    const randomIDNum = Math.floor(1000 + Math.random() * 9000);
    const mockID = `TK-${randomIDNum}`;
    const timestampNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Handle lab numbers specifically if a lab category or Lab Equipment/Facilities category is used
    let formattedLocation = studentForm.location;
    if (studentForm.customLocationDetails) {
      formattedLocation += ` - ${studentForm.customLocationDetails}`;
    }
    const isLabCategory = ['Chemistry Lab', 'Computer Lab', 'Electronics Lab', 'Physics Lab', 'Robotics Lab', 'Lab Equipment/Facilities'].includes(studentForm.category);
    if (isLabCategory && studentForm.labNumber) {
      formattedLocation += ` (Room: ${studentForm.labNumber}${studentForm.affectedEquipment ? `, Equipment: ${studentForm.affectedEquipment}` : ''})`;
    }

    const currentBranchName = currentUser?.branch || 'ADC RJY';
    const currentSucNum = currentUser?.sucNumber || currentUser?.reporterId || 'CAMPUS_USER';

    const newTicketPayload = {
      id: mockID,
      title: studentForm.title.trim(),
      category: studentForm.category,
      priority: studentForm.urgency, // 'High', 'Normal', 'Low'
      status: 'Pending',
      timeAgo: 'Just now',
      createdTime: `Today, ${timestampNow}`,
      reporter: `Student: ${currentSucNum} (${currentBranchName})`,
      reporterId: `${currentSucNum} (${currentBranchName})`,
      sucNumber: currentSucNum,
      branch: currentBranchName,
      building: currentBranchName,
      location: formattedLocation,
      description: studentForm.description.trim(),
      assignedTo: 'Unassigned',
      slaHours: studentForm.urgency === 'High' ? 2 : studentForm.urgency === 'Normal' ? 4 : 8,
      slaPercentRemaining: 100,
      photos: studentBase64Img ? [studentBase64Img] : [],
      history: [
        {
          id: `H-INIT-${Date.now()}`,
          type: 'creation',
          title: 'Student Portal Dispatch Logged',
          description: `Incident verified and registered by Student SUC: ${currentSucNum} belonging to branch: ${currentBranchName}. Default status set to Pending.`,
          timestamp: `Today, ${timestampNow}`,
          author: `Student: ${currentSucNum}`
        }
      ]
    };

    try {
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTicketPayload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server error creating ticket');
      }

      const savedTicket = await response.json();
      setTickets(prev => [savedTicket, ...prev]);
      
      // Reset student form states
      setStudentForm({
        title: '',
        description: '',
        category: 'Plumbing',
        location: '',
        customLocationDetails: '',
        urgency: 'Normal',
        labNumber: '',
        affectedEquipment: ''
      });
      setStudentBase64Img('');
      triggerToast(`Success! Logged ticket ${savedTicket.id} to remote server ledger.`);
    } catch (err) {
      console.error(err);
      triggerToast(`Submission Failed: ${err.message}`);
    }
  };

  // Secure local authentication flow action handler
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    if (!authEmail.trim() || !authPassword) {
      setAuthError('All credentials are required.');
      return;
    }

    if (isSignUp) {
      if (!authName.trim()) {
        setAuthError('Please state your full name.');
        return;
      }
      const newUserProfile = {
        name: authName.trim(),
        email: authEmail.trim(),
        avatarUrl: generateAvatar(authName.trim())
      };
      localStorage.setItem('cfg_currentUser', JSON.stringify(newUserProfile));
      setCurrentUser(newUserProfile);
      triggerToast(`Account created successfully! Welcome, ${newUserProfile.name}`);
    } else {
      // Direct simulation authentication auto-matches password requirements
      const derivedName = authEmail.split('@')[0].split('.').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Campus Technician';
      const newUserProfile = {
        name: derivedName,
        email: authEmail.trim(),
        avatarUrl: generateAvatar(derivedName)
      };
      localStorage.setItem('cfg_currentUser', JSON.stringify(newUserProfile));
      setCurrentUser(newUserProfile);
      triggerToast(`Welcome back, ${newUserProfile.name}! Connected to CampusFix secure hub.`);
    }

    // Reset login inputs
    setAuthEmail('');
    setAuthPassword('');
    setAuthName('');
  };

  const handleLogout = () => {
    localStorage.removeItem('cfg_currentUser');
    setCurrentUser(null);
    triggerToast('Logged out of telemetry server secure dashboard.');
  };

  // Actions for Barcode/QR Scanning simulation
  const handleStartScan = () => {
    setScannerOpen(true);
    setScanning(true);
    setScanResult(null);

    // Simulated 3.5s camera scan to parse code
    setTimeout(() => {
      setScanning(false);
      // Pick random active ticket ID to mock check-in
      const targetTK = tickets.find(t => t.status === 'Pending')?.id || 'TK-2042';
      setScanResult(targetTK);
      triggerToast(`Parsed barometric QR matrix successfully! Reference verified: ${targetTK}`);
    }, 3200);
  };

  const handleScanSuccessRedirect = () => {
    if (scanResult) {
      setSelectedTicketId(scanResult);
      setScannerOpen(false);
      setScanResult(null);
    }
  };

  // Quick Action: Simulate secure dispatch radio chat
  const handleContactInitiate = (staff) => {
    setActiveContactStaff(staff);
    setSimulatedChatText('');
    setSimulatedChatHistory([
      { sender: 'staff', text: `HQ Dispatch: This is ${staff.name} (${staff.department} unit). Received radio link. How can I assist?`, time: '1 min ago' }
    ]);
  };

  const sendSimulatedChat = () => {
    if (!simulatedChatText.trim() || !activeContactStaff) return;

    const timeStringNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'me', text: simulatedChatText, time: timeStringNow };
    
    setSimulatedChatHistory(prev => [...prev, userMsg]);
    setSimulatedChatText('');

    // Mock dynamic automated dispatch operator feedback
    setTimeout(() => {
      const respTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const automatedReplies = [
        `Understood, on my way to check the field telemetry data. Keep the portal open.`,
        `Received. I have scheduled structural support panels for arrival at the scene in 15 mins.`,
        `10-4. Proceeding with mechanical shutoff valve override right now. Watch for pressure drops.`,
        `Roger that. Keep safety protocols active. Updating the ticketing ledger immediately.`
      ];
      const randomIdx = Math.floor(Math.random() * automatedReplies.length);
      setSimulatedChatHistory(prev => [...prev, {
        sender: 'staff',
        text: automatedReplies[randomIdx],
        time: respTime
      }]);
    }, 1500);
  };

  // Selected Ticket calculations
  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  // Authentication screen render
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
        {/* Abstract background graphics */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/15 rounded-full filter blur-3xl -translate-x-12 -translate-y-12"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-tertiary-container/10 rounded-full filter blur-3xl translate-x-12 translate-y-12"></div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl w-full max-w-md border border-white/20 relative z-10 text-left"
        >
          <div className="flex items-center gap-3 mb-6 select-none">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Wrench className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none">CampusFix</h2>
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1 block">Full-Stack Dispatch Center</span>
            </div>
          </div>

          <p className="text-xs text-outline font-semibold mb-6 uppercase tracking-wider">
            Access Gateway Security clearance required
          </p>

          {/* SECURE HUB SELECT SWITCHER */}
          <div className="flex bg-slate-100 p-1 rounded-2xl mb-6 select-none shrink-0 border border-slate-200/50">
            <button
              onClick={() => { setLoginMode('staff'); setAuthError(''); }}
              className={`flex-grow text-center text-[11px] py-2.5 font-black uppercase tracking-wider rounded-xl transition-all border-0 cursor-pointer ${
                loginMode === 'staff' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 bg-transparent'
              }`}
            >
              Staff Hub Login
            </button>
            <button
              onClick={() => { setLoginMode('student'); setStudentAuthError(''); }}
              className={`flex-grow text-center text-[11px] py-2.5 font-black uppercase tracking-wider rounded-xl transition-all border-0 cursor-pointer ${
                loginMode === 'student' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 bg-transparent'
              }`}
            >
              Student Portal
            </button>
          </div>

          {loginMode === 'student' ? (
            <form onSubmit={handleStudentAuthSubmit} className="space-y-4">
              <div className="space-y-1 text-left">
                <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Aditya Branch Campus</label>
                <div className="relative">
                  <select 
                    value={studentBranch}
                    onChange={(e) => {
                      setStudentBranch(e.target.value);
                      setStudentAuthError('');
                    }}
                    className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl px-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface cursor-pointer"
                  >
                    {ADITYA_BRANCHES.map(branch => (
                      <option key={branch.name} value={branch.name}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-[10px] font-black uppercase text-outline tracking-wider block">10-Digit student SUC Number</label>
                <div className="relative">
                  <User className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                  <input 
                    type="text" 
                    maxLength={10}
                    value={studentId}
                    onChange={(e) => {
                      const numericOnly = e.target.value.replace(/\D/g, '');
                      setStudentId(numericOnly);
                      setStudentAuthError('');
                    }}
                    placeholder="e.g. 2446741234"
                    className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl pl-11.5 pr-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                  />
                </div>
                <span className="text-[9px] text-slate-500 font-bold block mt-1 leading-normal">
                  Please enter your complete 10-digit campus-issued SUC identifier.
                </span>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Portal Secret Password</label>
                <div className="relative">
                  <Shield className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                  <input 
                    type="password" 
                    value={studentPassword}
                    onChange={(e) => {
                      setStudentPassword(e.target.value);
                      setStudentAuthError('');
                    }}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl pl-11.5 pr-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                  />
                </div>
              </div>

              {studentAuthError && (
                <p className="text-[11px] font-bold text-error flex items-center gap-1.5 pt-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {studentAuthError}
                </p>
              )}

              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-md active:scale-98 cursor-pointer border-0 mt-2 block"
              >
                Access Student Dispatch Gate
              </button>
            </form>
          ) : (
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {isSignUp && (
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Full Legal Name</label>
                  <div className="relative">
                    <User className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                    <input 
                      type="text" 
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="e.g. Officer Marcus Cole"
                      className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl pl-11.5 pr-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Authorized Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                  <input 
                    type="email" 
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl pl-11.5 pr-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Security PIN Phrase</label>
                <div className="relative">
                  <Shield className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                  <input 
                    type="password" 
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl pl-11.5 pr-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                  />
                </div>
              </div>

              {authError && (
                <p className="text-[11px] font-bold text-error flex items-center gap-1.5 pt-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {authError}
                </p>
              )}

              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-md active:scale-98 cursor-pointer border-0 mt-2 block"
              >
                {isSignUp ? 'Generate Digital Badge' : 'Unlock Access Port'}
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3">
            {loginMode === 'staff' && (
              <button 
                type="button" 
                onClick={() => { setIsSignUp(!isSignUp); setAuthError(''); }}
                className="text-primary hover:underline text-xs font-bold leading-normal border-0 bg-transparent cursor-pointer"
              >
                {isSignUp ? 'Already registered? System sign-in' : 'New operator? Request digital credentials'}
              </button>
            )}
            <span className="text-[9px] font-bold text-outline font-mono ml-auto">v2.4 SECURE</span>
          </div>
        </motion.div>
      </div>
    );
  }

  if (currentUser?.isStudent) {
    // Get student issues
    const studentTickets = tickets.filter(t => t.reporterId === currentUser.reporterId || t.reporter?.includes(currentUser.reporterId));
    const activeDispatches = studentTickets.filter(t => ['Pending', 'In Progress', 'Pending Review'].includes(t.status));
    const solvedDispatches = studentTickets.filter(t => ['Completed', 'Resolved'].includes(t.status));

    // Handle Image file input parsing
    const handleStudentImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          alert("Image is too large. Please select an image under 2MB.");
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          setStudentBase64Img(reader.result);
          triggerToast("Photo captured and attached successfully!");
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans relative antialiased leading-normal">
        {/* GLOBAL TOAST NOTICE */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -45 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              className="fixed top-6 inset-x-4 max-w-sm mx-auto bg-slate-900 border border-slate-700/60 shadow-2xl rounded-2xl p-4 flex items-center gap-3 z-200 text-left"
            >
              <div className="p-2 bg-primary/20 rounded-xl">
                <Bell className="w-4.5 h-4.5 text-primary-fixed-dim" />
              </div>
              <div className="flex-grow">
                <p className="text-[11px] font-black text-slate-100 leading-tight uppercase tracking-wider">System Event Alert</p>
                <p className="text-xs text-slate-300 font-semibold leading-snug mt-0.5">{toastMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STUDENT PORTAL HEADER */}
        <header className="bg-white border-b border-slate-200/80 sticky top-0 z-50 h-16.5 flex justify-between items-center px-4 md:px-8 select-none">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Wrench className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <h1 className="font-bold text-lg text-slate-900 tracking-tight leading-none">CampusFix</h1>
              <span className="text-[9px] text-primary font-bold uppercase tracking-widest block mt-0.5">Student Complaint Portal</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right leading-none hidden sm:block">
              <p className="text-[9px] text-outline uppercase font-mono tracking-widest font-bold">Logged in as Student</p>
              <p className="text-xs font-extrabold text-primary mt-0.5">SUC: {currentUser.sucNumber || currentUser.reporterId} ({currentUser.branch || 'ADC RJY'})</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-xl transition-all cursor-pointer border-0 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* MAIN BODY GRID */}
        <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: COMPLAINT/DISPATCH SUBMISSION FORM */}
          <section className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm text-left space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-lg leading-tight">File Campus Distress Dispatch</h3>
              <p className="text-xs text-outline font-semibold mt-1">Provide telemetry and issue logs to request dispatch operations</p>
            </div>

            <form onSubmit={handleStudentTicketSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-outline block">Issue Headline / Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lab 3 projector bulb failure, water leakage, etc."
                  value={studentForm.title}
                  onChange={(e) => setStudentForm({...studentForm, title: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-outline block">Category</label>
                  <select
                    value={studentForm.category}
                    onChange={(e) => setStudentForm({...studentForm, category: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    <option value="Plumbing">Plumbing</option>
                    <option value="Electrical">Electrical</option>
                    <option value="HVAC">HVAC</option>
                    <option value="Structural">Structural</option>
                    <option value="Custodial">Custodial</option>
                    <option value="Chemistry Lab">Chemistry Lab</option>
                    <option value="Computer Lab">Computer Lab</option>
                    <option value="Electronics Lab">Electronics Lab</option>
                    <option value="Physics Lab">Physics Lab</option>
                    <option value="Robotics Lab">Robotics Lab</option>
                    <option value="Washrooms">Washrooms</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-outline block">Urgency Level</label>
                  <select
                    value={studentForm.urgency}
                    onChange={(e) => setStudentForm({...studentForm, urgency: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    <option value="Low">Low (Routine)</option>
                    <option value="Normal">Normal (SLA Standard)</option>
                    <option value="High">High (Immediate Response)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-outline block">Campus Sector Location</label>
                <select
                  required
                  value={studentForm.location}
                  onChange={(e) => setStudentForm({...studentForm, location: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-slate-800 cursor-pointer"
                >
                  <option value="">-- Select Sector --</option>
                  <option value={`Engineering Hall (${currentUser?.branch || 'ADC RJY'})`}>Engineering Hall ({currentUser?.branch || 'ADC RJY'})</option>
                  <option value={`Central Library (${currentUser?.branch || 'ADC RJY'})`}>Central Library ({currentUser?.branch || 'ADC RJY'})</option>
                  <option value={`Science Block (${currentUser?.branch || 'ADC RJY'})`}>Science Block ({currentUser?.branch || 'ADC RJY'})</option>
                  <option value={`Computer Centre (${currentUser?.branch || 'ADC RJY'})`}>Computer Centre ({currentUser?.branch || 'ADC RJY'})</option>
                  <option value={`Seminar Hall (${currentUser?.branch || 'ADC RJY'})`}>Seminar Hall ({currentUser?.branch || 'ADC RJY'})</option>
                  <option value={`Admin & Accounts Block (${currentUser?.branch || 'ADC RJY'})`}>Admin & Accounts Block ({currentUser?.branch || 'ADC RJY'})</option>
                  <option value={`Student Hostel (${currentUser?.branch || 'ADC RJY'})`}>Student Hostel ({currentUser?.branch || 'ADC RJY'})</option>
                </select>
              </div>

              {/* Dynamic field for Lab Category */}
              {['Chemistry Lab', 'Computer Lab', 'Electronics Lab', 'Physics Lab', 'Robotics Lab'].includes(studentForm.category) && (
                <div className="p-4 bg-purple-50/50 border border-purple-200 rounded-2xl space-y-3 animate-fade-in">
                  <p className="text-[10px] font-black uppercase text-purple-700 tracking-wider">Affected Lab Room & Equipment Info</p>
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-500 uppercase block">Lab Number</label>
                      <input
                        type="text"
                        placeholder="e.g. Lab 202"
                        value={studentForm.labNumber || ''}
                        onChange={(e) => setStudentForm({...studentForm, labNumber: e.target.value})}
                        className="w-full bg-white border border-purple-200 rounded-xl px-3 py-2 focus:outline-none text-xs font-semibold text-slate-700"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-500 uppercase block">Equipment Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Printer PC-3"
                        value={studentForm.affectedEquipment || ''}
                        onChange={(e) => setStudentForm({...studentForm, affectedEquipment: e.target.value})}
                        className="w-full bg-white border border-purple-200 rounded-xl px-3 py-2 focus:outline-none text-xs font-semibold text-slate-700"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-outline block">Specific Location Details</label>
                <input
                  type="text"
                  placeholder="e.g. Suite 3A, Floor 2, room corner by technical desk"
                  value={studentForm.customLocationDetails}
                  onChange={(e) => setStudentForm({...studentForm, customLocationDetails: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-outline block">Issue Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell campus facility operators what happened. Be as distinct as possible..."
                  value={studentForm.description}
                  onChange={(e) => setStudentForm({...studentForm, description: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-slate-800 leading-relaxed"
                />
              </div>

              {/* Secure Image upload block */}
              <div className="space-y-2 select-none">
                <label className="text-[10px] text-outline font-black uppercase tracking-widest block font-bold">Photo Evidence Attachment</label>
                
                <div className="flex flex-wrap items-center gap-3">
                  <label 
                    htmlFor="student-photo-attach"
                    className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-slate-300 hover:border-primary rounded-xl transition-all hover:bg-slate-50 text-xs font-bold text-slate-700 bg-transparent cursor-pointer shrink-0"
                  >
                    <Camera className="w-4.5 h-4.5 text-slate-500 shrink-0" />
                    Browse Photo File
                  </label>
                  <input
                    type="file"
                    id="student-photo-attach"
                    accept="image/*"
                    onChange={handleStudentImageChange}
                    className="hidden"
                  />

                  {studentBase64Img && (
                    <div className="relative overflow-hidden rounded-xl border border-slate-200 w-12 h-12 shrink-0 aspect-square group shadow-sm cursor-zoom-in" onClick={() => setPreviewImageModal(studentBase64Img)}>
                      <img src={studentBase64Img} alt="Preview attach" className="w-full h-full object-cover" />
                      <button 
                        type="button" 
                        onClick={(e) => { e.stopPropagation(); setStudentBase64Img(''); }} 
                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 duration-200 text-white flex items-center justify-center p-0 border-0 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-md active:scale-98 cursor-pointer border-0 mt-3"
              >
                Dispatch Complaint Order
              </button>
            </form>
          </section>

          {/* RIGHT: TRACK MY DISPATCHES HISTORY & DETAIL VIEW */}
          <section className="lg:col-span-7 bg-transparent space-y-6">
            
            {/* Split historical grid */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm text-left">
              <h3 className="font-extrabold text-slate-900 text-base leading-none">Dispatcher Telemetry History</h3>
              <p className="text-[11px] text-outline font-semibold mt-1">Real-time status trackers connecting your Unique ID tickets with mechanical operators</p>
            </div>

            {studentTickets.length === 0 ? (
              <div className="bg-white rounded-3xl border border-dashed border-slate-300 py-16 text-center select-none">
                <Wrench className="w-12 h-12 text-slate-300 mx-auto stroke-1 mb-2 animate-pulse" />
                <p className="text-sm font-black text-slate-700">No telemetry tickets reported yet</p>
                <p className="text-xs text-outline font-semibold mt-1">Fill the form to dispatch technicians immediately.</p>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Active unsolved segment */}
                <div className="space-y-3 text-left">
                  <h4 className="text-[10px] font-black text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 inline-block uppercase tracking-wider font-mono">
                    ● Active / Unsolved Dispatches ({activeDispatches.length})
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeDispatches.map(t => {
                      const categoryData = getCategoryTheme(t.category);
                      return (
                        <div 
                          key={t.id}
                          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-center mb-3 select-none">
                              <span className="text-[9px] bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded font-mono font-bold">{t.id}</span>
                              <span className="text-[9px] font-extrabold font-mono text-amber-700 uppercase">{t.status}</span>
                            </div>
                            <h5 className="font-extrabold text-[13px] text-slate-800 leading-snug line-clamp-2">{t.title}</h5>
                            <p className="text-[11px] font-medium text-slate-500 mt-1 line-clamp-2 leading-relaxed">{t.description}</p>
                            
                            {/* photo preview card */}
                            {t.photos && t.photos.length > 0 && (
                              <div className="mt-3 rounded-lg overflow-hidden border border-slate-100 max-h-24 select-none">
                                <img src={t.photos[0]} alt="Submission" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>

                          <div className="pt-3.5 mt-3 border-t border-slate-50 flex items-center justify-between">
                            <span className="text-[10px] text-slate-400 font-mono font-bold">{t.createdTime}</span>
                            <button
                              onClick={() => setSelectedTicketId(t.id)}
                              className="text-[10px] text-primary hover:underline font-bold bg-transparent border-0 cursor-pointer"
                            >
                              Track Progress →
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Solved / Archived segment */}
                <div className="space-y-3 text-left">
                  <h4 className="text-[10px] font-black text-green-800 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5 inline-block uppercase tracking-wider font-mono">
                    ✓ Archived / Solved Dispatches ({solvedDispatches.length})
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {solvedDispatches.map(t => (
                      <div 
                        key={t.id}
                        className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm opacity-80 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex justify-between items-center mb-3 select-none">
                            <span className="text-[9px] bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded font-mono font-bold">{t.id}</span>
                            <span className="text-[9px] font-extrabold font-mono text-green-700 uppercase">RESOLVED</span>
                          </div>
                          <h5 className="font-extrabold text-[13px] text-slate-800 leading-snug line-clamp-2">{t.title}</h5>
                          <p className="text-[11px] font-medium text-slate-500 mt-1 line-clamp-2 leading-relaxed">{t.description}</p>
                          
                          {/* photo preview card in solved */}
                          {t.photos && t.photos.length > 0 && (
                            <div className="mt-3 rounded-lg overflow-hidden border border-slate-100 max-h-24 select-none">
                              <img src={t.photos[0]} alt="Submission solved" className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>

                        <div className="pt-3.5 mt-3 border-t border-slate-50 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 font-mono font-bold">{t.createdTime}</span>
                          <button
                            onClick={() => setSelectedTicketId(t.id)}
                            className="text-[10px] text-primary hover:underline font-bold bg-transparent border-0 cursor-pointer"
                          >
                            Inspection Log →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submitted Timeline details tracker drawer */}
                <AnimatePresence>
                  {selectedTicketId && selectedTicket && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="bg-white border border-slate-200 rounded-3xl p-5 shadow-lg relative text-left"
                    >
                      <button 
                        onClick={() => setSelectedTicketId(null)}
                        className="absolute top-4 right-4 p-1.5 bg-slate-100 hover:bg-slate-200 rounded-full border-0 cursor-pointer"
                      >
                        <X className="w-4.5 h-4.5 text-slate-600" />
                      </button>

                      <p className="text-[9px] text-primary font-black uppercase tracking-wider font-mono">LIVE TRACKING: {selectedTicket.id}</p>
                      <h4 className="font-black text-slate-900 text-base mt-2 mb-3">{selectedTicket.title}</h4>

                      <div className="space-y-4">
                        <div className="p-3.5 bg-slate-50 rounded-xl space-y-1.5 select-text text-xs leading-relaxed border border-slate-100">
                          <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Operator Diagnostic Logs</p>
                          <p className="font-semibold text-slate-700">{selectedTicket.description}</p>
                        </div>

                        <div className="space-y-3">
                          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Incident Log Timeline</h5>
                          
                          <div className="border-l-2 border-slate-100 pl-4 space-y-4">
                            {selectedTicket.history && selectedTicket.history.length > 0 ? (
                              selectedTicket.history.map(log => (
                                <div key={log.id} className="relative">
                                  <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-slate-200 ring-4 ring-white" />
                                  <p className="text-xs font-bold text-slate-800 leading-tight">{log.title}</p>
                                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{log.description}</p>
                                  <span className="text-[9px] text-outline font-mono mt-0.5 block">{log.author} • {log.timestamp}</span>
                                </div>
                              ))
                            ) : (
                              <p className="text-xs text-slate-400 font-medium">Awaiting dispatcher assignment in active queue.</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            )}
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-sans relative antialiased leading-normal">
      
      {/* GLOBAL TOAST NOTICE */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -45 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            className="fixed top-22 inset-x-4 max-w-sm mx-auto bg-slate-900 border border-slate-700/60 shadow-2xl rounded-2xl p-4 flex items-center gap-3 z-200"
          >
            <div className="p-2 bg-primary/20 rounded-xl">
              <Bell className="w-4.5 h-4.5 text-primary-fixed-dim" />
            </div>
            <div className="flex-grow text-left">
              <p className="text-[11px] font-black text-slate-100 leading-tight uppercase tracking-wider">System Event Alert</p>
              <p className="text-xs text-slate-300 font-semibold leading-snug mt-0.5">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER BAR */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-outline-variant/30 h-16.5 flex justify-between items-center px-4 md:px-8 z-100 shrink-0 select-none">
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700 md:hidden cursor-pointer border-0 shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-baseline gap-2 cursor-pointer" onClick={() => { setActiveTab('dashboard'); setSelectedTicketId(null); }}>
            <h1 className="font-bold text-xl md:text-2xl text-primary tracking-tight">CampusFix</h1>
            <span className="hidden md:inline-block text-[10px] bg-primary/10 text-primary-container px-2 py-0.5 rounded font-mono font-semibold text-xs">Full-Stack</span>
            {dbStatus && (
              <span className={`hidden md:inline-block text-[9px] px-2 py-0.5 rounded font-mono font-extrabold ${
                dbStatus.mongoConnected 
                  ? 'bg-green-100 text-green-800 border border-green-200' 
                  : 'bg-amber-100 text-amber-800 border border-amber-200'
              }`}>
                {dbStatus.database}
              </span>
            )}
          </div>
        </div>

        {/* Header Right Widgets */}
        <div className="flex items-center gap-4.5">
          <button 
            onClick={handleStartScan}
            className="hidden md:flex items-center gap-2 bg-slate-900 text-white rounded-xl px-4 py-2 hover:bg-slate-800 transition-colors cursor-pointer border-0 text-xs font-bold leading-normal active:scale-95"
          >
            <QrCode className="w-4 h-4 shrink-0" />
            Scan QR Code
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-700 cursor-pointer border-0 relative bg-transparent"
            >
              <Bell className="w-5 h-5" />
              {notifications.some(n => n.unread) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
              )}
            </button>

            {/* Notification Center Popover */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-80 bg-white border border-outline-variant/40 rounded-2xl shadow-2xl overflow-hidden py-2 z-150 border-solid"
                >
                  <div className="px-4 py-2 border-b border-slate-100 flex justify-between items-center select-none">
                    <span className="text-xs font-black text-slate-800 tracking-wide uppercase">Hub Notifications</span>
                    <button 
                      onClick={() => {
                        setNotifications(prev => prev.map(n => ({...n, unread: false})));
                        triggerToast("All notifications marked as read!");
                      }} 
                      className="text-[10px] text-primary hover:underline font-bold bg-transparent border-0 cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        onClick={() => {
                          if (notif.ticketId) {
                            setSelectedTicketId(notif.ticketId);
                          }
                          setNotifications(prev => prev.map(n => n.id === notif.id ? {...n, unread: false} : n));
                          setShowNotifications(false);
                        }}
                        className={`px-4 py-3 border-b border-slate-50 text-left hover:bg-slate-50 transition-colors cursor-pointer ${notif.unread ? 'bg-primary/5' : ''}`}
                      >
                        <p className={`text-xs ${notif.unread ? 'font-bold text-slate-900' : 'font-medium text-slate-600'}`}>{notif.text}</p>
                        <span className="text-[9px] text-outline font-mono mt-1 block">{notif.time}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User profile dropdown block */}
          <div className="flex items-center gap-3 border-l border-slate-200 pl-4.5 select-none" onClick={() => setActiveTab('profile')}>
            <img 
              className="w-9.5 h-9.5 rounded-full border border-slate-200 shrink-0 object-cover cursor-pointer hover:opacity-90" 
              src={currentUser.avatarUrl} 
              alt={currentUser.name} 
            />
            <div className="hidden lg:block text-left leading-tight cursor-pointer">
              <p className="text-xs font-extrabold text-slate-800">{currentUser.name}</p>
              <p className="text-[9px] text-outline uppercase font-mono tracking-widest">Active Dispatcher</p>
            </div>
          </div>
        </div>
      </header>

      {/* THREE COLUMN PANELS OR SECTIONS */}
      <div className="flex-grow flex relative">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="hidden md:flex flex-col w-64 bg-white border-r border-outline-variant/30 px-4 py-6 justify-between select-none shrink-0">
          <div className="space-y-1.5 text-left">
            <p className="text-[9px] text-outline font-black uppercase tracking-widest pl-3.5 mb-3">OPERATIONAL TERMINAL</p>
            <button 
              onClick={() => { setActiveTab('dashboard'); setSelectedTicketId(null); }}
              className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-bold tracking-wide transition-all uppercase cursor-pointer border-0 ${
                activeTab === 'dashboard' && !selectedTicketId 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Wrench className="w-5 h-5 shrink-0" />
              Overview Terminal
            </button>

            <button 
              onClick={() => { setActiveTab('new-ticket'); setSelectedTicketId(null); }}
              className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-bold tracking-wide transition-all uppercase cursor-pointer border-0 ${
                activeTab === 'new-ticket'
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Plus className="w-5 h-5 shrink-0" />
              File Dispatch Order
            </button>

            <button 
              onClick={() => { setActiveTab('directory'); setSelectedTicketId(null); }}
              className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-bold tracking-wide transition-all uppercase cursor-pointer border-0 ${
                activeTab === 'directory'
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <User className="w-5 h-5 shrink-0" />
              Active Field Staff
            </button>

            <button 
              onClick={() => { setActiveTab('my-tickets'); setSelectedTicketId(null); }}
              className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-bold tracking-wide transition-all uppercase cursor-pointer border-0 ${
                activeTab === 'my-tickets'
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Layers className="w-5 h-5 shrink-0" />
              Track My Dispatches
            </button>
          </div>

          <div className="space-y-2 text-left">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] text-outline font-extrabold uppercase tracking-widest">SLA Dispatch Rate</p>
              <p className="text-lg font-black text-slate-800 mt-1">98.4% Efficiency</p>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-2">
                <div className="bg-primary h-full w-[94.8%]" />
              </div>
            </div>

            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-bold text-error hover:bg-error-container/20 hover:text-outline transition-all uppercase border-0 bg-transparent cursor-pointer"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              Sever Session Port
            </button>
          </div>
        </aside>

        {/* MOBILE NAVIGATION SIDEBAR */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 bg-slate-900/60 z-150 md:hidden"
              />
              <motion.aside 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 20 }}
                className="fixed inset-y-0 left-0 w-64 bg-white z-160 p-6 flex flex-col justify-between md:hidden select-none shadow-2xl"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-extrabold text-xl text-primary tracking-tight">CampusFix</h2>
                    <button onClick={() => setSidebarOpen(false)} className="p-1 hover:bg-slate-50 rounded-lg text-slate-700 bg-transparent border-0 cursor-pointer">
                      <X className="w-5 h-5 shrink-0" />
                    </button>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <p className="text-[8px] text-outline font-black uppercase tracking-widest pl-3.5 mb-1.5">Dispatch Services</p>
                    <button 
                      onClick={() => { setActiveTab('dashboard'); setSelectedTicketId(null); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide uppercase border-0 cursor-pointer ${
                        activeTab === 'dashboard' && !selectedTicketId ? 'bg-primary text-white shadow' : 'bg-transparent text-slate-600'
                      }`}
                    >
                      <Wrench className="w-5 h-5 shrink-0" />
                      Overview Terminal
                    </button>

                    <button 
                      onClick={() => { setActiveTab('new-ticket'); setSelectedTicketId(null); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide uppercase border-0 cursor-pointer ${
                        activeTab === 'new-ticket' ? 'bg-primary text-white shadow' : 'bg-transparent text-slate-600'
                      }`}
                    >
                      <Plus className="w-5 h-5 shrink-0" />
                      File Dispatch Order
                    </button>

                    <button 
                      onClick={() => { setActiveTab('directory'); setSelectedTicketId(null); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide uppercase border-0 cursor-pointer ${
                        activeTab === 'directory' ? 'bg-primary text-white shadow' : 'bg-transparent text-slate-600'
                      }`}
                    >
                      <User className="w-5 h-5 shrink-0" />
                      Active Field Staff
                    </button>

                    <button 
                      onClick={() => { setActiveTab('my-tickets'); setSelectedTicketId(null); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide uppercase border-0 cursor-pointer ${
                        activeTab === 'my-tickets' ? 'bg-primary text-white shadow' : 'bg-transparent text-slate-600'
                      }`}
                    >
                      <Layers className="w-5 h-5 shrink-0" />
                      Track My Dispatches
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={handleStartScan}
                    className="w-full flex items-center justify-center gap-3 bg-slate-900 text-white rounded-xl py-3 text-xs font-bold uppercase transition-all shadow-md active:scale-98 cursor-pointer border-0"
                  >
                    <QrCode className="w-4.5 h-4.5 shrink-0" />
                    Scan QR Code
                  </button>

                  <button 
                    onClick={() => { handleLogout(); setSidebarOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-error hover:bg-error-container/20 transition-all uppercase border-0 bg-transparent cursor-pointer pl-4"
                  >
                    <LogOut className="w-5 h-5 shrink-0" />
                    Sever Connection Port
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* PRIMARY MAIN DASHBOARD CONTENT AREA */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto bg-slate-50 select-text max-w-full">
          
          {/* INTERACTIVE SCANNER POPUP SIMULATION */}
          <AnimatePresence>
            {scannerOpen && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-200"
              >
                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 max-w-sm w-full border border-white/10 text-center select-none shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <button 
                      onClick={() => setScannerOpen(false)} 
                      className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full bg-transparent border-0 cursor-pointer"
                    >
                      <X className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  <p className="text-slate-100 text-sm font-extrabold tracking-wide uppercase mb-6 mt-2">Check-In Interface Scanner</p>
                  
                  {/* Holographic scanner mockup */}
                  <div className="w-48 h-48 mx-auto relative border-2 border-white/20 rounded-2xl flex items-center justify-center bg-slate-900 overflow-hidden shadow-inner">
                    <div className="absolute inset-4 border border-dashed border-primary/40 rounded-xl" />
                    {scanning ? (
                      <>
                        <motion.div 
                          animate={{ y: [0, 180, 0] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                          className="absolute left-0 right-0 h-0.5 bg-primary shadow-[0_0_12px_rgba(0,121,255,1)]"
                        />
                        <div className="space-y-2">
                          <Camera className="w-8 h-8 text-white/50 mx-auto animate-pulse" />
                          <p className="text-[9px] text-primary font-black uppercase tracking-widest font-mono">Acquiring Core Frame...</p>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-2 z-10">
                        <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
                        <p className="text-[10px] text-white font-extrabold uppercase tracking-wider font-mono">Reference Parsed</p>
                      </div>
                    )}
                  </div>

                  {scanResult ? (
                    <div className="mt-6 space-y-4">
                      <div className="p-3 bg-white/10 rounded-2xl border border-white/10 text-left">
                        <p className="text-[9px] text-primary font-black uppercase tracking-widest font-mono">MATCH DETECTED</p>
                        <p className="text-xs text-white font-bold mt-1">SLA Ticket Identifier: {scanResult}</p>
                        <p className="text-[10px] text-slate-300 font-semibold mt-0.5">Faculty Комплекс Science B Sector 2</p>
                      </div>
                      <button 
                        onClick={handleScanSuccessRedirect}
                        className="w-full bg-primary hover:bg-primary-container text-white py-3 border-0 transition-all cursor-pointer font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
                      >
                        Navigate to Check-In Console
                      </button>
                    </div>
                  ) : (
                    <p className="text-xs font-semibold text-slate-400 mt-6 leading-relaxed">
                      Align the secure university barcode patch found on the mechanical complex panel within camera focus indicators.
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            
            {/* TAB: TICKETS LIST / OVERVIEW */}
            {activeTab === 'dashboard' && !selectedTicketId && (
              <motion.div 
                key="dashboard-tab" 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6 text-left"
              >
                {/* Statistics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 select-none">
                  <div className="bg-white p-5 rounded-3xl border border-outline-variant/30 text-left flex items-center justify-between shadow-sm">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-outline tracking-wider block">Skins Active Orders</p>
                      <p className="text-3xl font-black text-slate-900 leading-none">{stats.inProgress}</p>
                      <p className="text-[10px] text-outline font-semibold">Active Technicians checking in</p>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-2xl shrink-0">
                      <Hourglass className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-3xl border border-outline-variant/30 text-left flex items-center justify-between shadow-sm">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-outline tracking-wider block">Orders Awaiting Review</p>
                      <p className="text-3xl font-black text-slate-900 leading-none">{stats.pendingReview}</p>
                      <p className="text-[10px] text-outline font-semibold">Ready for dispatch assignment</p>
                    </div>
                    <div className="p-3 bg-tertiary-container/10 rounded-2xl shrink-0">
                      <Wrench className="w-6 h-6 text-tertiary" />
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-3xl border border-outline-variant/30 text-left flex items-center justify-between shadow-sm sm:col-span-2 lg:col-span-1">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-outline tracking-wider block">Archived Solutions Today</p>
                      <p className="text-3xl font-black text-slate-900 leading-none">{stats.completedToday}</p>
                      <p className="text-[10px] text-outline font-semibold">Completed work signed off</p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-2xl shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-700" />
                    </div>
                  </div>
                </div>

                {/* Main Filter and Search Header */}
                <div className="bg-white rounded-3xl p-5 border border-outline-variant/30 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 shadow-sm">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base leading-none">Security Operational Ledger</h3>
                    <p className="text-[11px] text-outline font-medium mt-1">Real-time status tracking feeds from campus complex</p>
                  </div>

                  <button 
                    onClick={() => setActiveTab('new-ticket')}
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-white rounded-xl px-5 py-2.5 transition-colors cursor-pointer border-0 text-xs font-bold leading-normal active:scale-95 shadow"
                  >
                    <Plus className="w-4 h-4" />
                    Register New Fault
                  </button>
                </div>

                {/* Dynamic Ticket Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {tickets.length === 0 ? (
                    <div className="col-span-full py-16 text-center select-none bg-white border border-dashed border-outline-variant/40 rounded-3xl">
                      <Wrench className="w-12 h-12 text-outline/30 mx-auto animate-bounce mb-3" />
                      <p className="text-sm font-black text-slate-700">No active work orders locked in ledger.</p>
                      <p className="text-xs text-outline font-semibold mt-1">All campus complex systems are operating at nominal capacity.</p>
                    </div>
                  ) : (
                    tickets.map((t) => {
                      const categoryData = getCategoryTheme(t.category);
                      const isHighPriority = t.priority === 'High';

                      return (
                        <div 
                          key={t.id} 
                          onClick={() => setSelectedTicketId(t.id)}
                          className="bg-white rounded-3xl border border-outline-variant/30 hover:border-slate-300 transition-all shadow-sm p-5 text-left flex flex-col justify-between hover:shadow-md cursor-pointer relative overflow-hidden group active:scale-[0.99]"
                        >
                          {/* Priority bar indicator */}
                          {isHighPriority && (
                            <div className="absolute top-0 left-0 right-0 h-1 bg-error" />
                          )}

                          {/* Ticket Top Meta */}
                          <div className="flex justify-between items-start select-none">
                            <div className="flex items-center gap-2.5">
                              <div className={`p-2 rounded-xl border border-outline-variant/30 shrink-0 ${categoryData.bgColor}`}>
                                {categoryData.icon}
                              </div>
                              <div>
                                <span className="text-[9px] bg-slate-100 text-slate-600 border border-slate-200 rounded px-1.5 py-0.5 font-mono font-bold">{t.id}</span>
                                <span className={`text-[10px] ml-2 font-bold uppercase tracking-wider ${categoryData.textColor}`}>{t.category}</span>
                              </div>
                            </div>

                            <span className={`text-[9px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-mono ${
                              t.status === 'Completed' ? 'bg-green-100 text-green-800' :
                              t.status === 'In Progress' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {t.status}
                            </span>
                          </div>

                          {/* Info center */}
                          <div className="my-4">
                            <h4 className="font-extrabold text-sm md:text-base text-slate-800 tracking-tight leading-snug group-hover:text-primary transition-colors">{t.title}</h4>
                            <p className="text-xs text-outline font-semibold mt-1.5 flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                              {t.location}
                            </p>
                            <p className="text-xs font-medium text-slate-600 line-clamp-2 mt-2 leading-relaxed">{t.description}</p>
                          </div>

                          {/* Ticket Meta Footer */}
                          <div className="pt-4 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mt-1.5 select-none">
                            <div className="flex items-center gap-2.5 text-left">
                              <p className="text-xs text-slate-700 font-extrabold">{t.reporter}</p>
                              <span className="w-1 h-1 bg-outline-variant rounded-full" />
                              <span className="text-[10px] text-outline font-bold uppercase tracking-wide font-mono mt-0.5">{t.timeAgo}</span>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-3 text-right">
                              {t.status === 'Pending' ? (
                                <button 
                                  onClick={(e) => handleAcceptAndStart(t.id, e)}
                                  className="bg-primary hover:bg-primary-container text-white text-[10px] font-black tracking-wider uppercase px-4 py-2 rounded-xl transition-all border-0 cursor-pointer active:scale-95 shadow"
                                >
                                  Accept & Start Ticket
                                </button>
                              ) : (
                                <div className="text-right leading-none">
                                  <p className="text-[9px] text-outline font-bold uppercase tracking-wider">Assigned Tech</p>
                                  <p className="text-xs font-extrabold text-slate-800 mt-0.5">{t.assignedTo.split(' ')[0]}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB: SELECTED TICKET DETAIL HUB */}
            {selectedTicketId && selectedTicket && (
              <motion.div 
                key="detail-tab" 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                {/* Back controls navigation */}
                <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4 select-none">
                  <button 
                    onClick={() => setSelectedTicketId(null)}
                    className="flex items-center gap-2 text-slate-700 hover:text-primary transition-colors border-0 bg-transparent cursor-pointer font-bold text-xs uppercase"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                    Back to Dispatch Ledger
                  </button>

                  <div className="flex gap-2">
                    <span className="text-[10px] bg-slate-100 text-slate-700 border border-slate-200 rounded px-2 py-1 font-mono font-bold leading-normal">
                      ID REFERENCE: {selectedTicket.id}
                    </span>
                  </div>
                </div>

                {/* Primary split layout layout: Info details left, timeline stream right */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                  
                  {/* Left layout: Details Info Card */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-3xl p-6 border border-outline-variant/30 shadow-sm relative overflow-hidden">
                      {selectedTicket.priority === 'High' && (
                        <div className="absolute top-0 inset-x-0 h-1 bg-error" />
                      )}

                      <div className="flex flex-wrap justify-between items-center gap-3 mb-6 select-none">
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                            selectedTicket.category === 'Plumbing' ? 'bg-error-container/20 text-error' :
                            selectedTicket.category === 'Electrical' ? 'bg-amber-100 text-amber-800' : 'bg-primary/10 text-primary'
                          }`}>
                            {selectedTicket.category}
                          </span>
                          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest ${
                            selectedTicket.priority === 'High' ? 'bg-red-50 text-error border border-error/25' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {selectedTicket.priority} Priority
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="relative flex h-2 w-2">
                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${selectedTicket.status === 'In Progress' ? 'bg-amber-400' : 'bg-slate-400'}`} />
                            <span className={`relative inline-flex rounded-full h-2 w-2 ${selectedTicket.status === 'In Progress' ? 'bg-amber-500' : 'bg-slate-500'}`} />
                          </span>
                          <span className="text-xs font-black uppercase text-slate-700 tracking-wide">{selectedTicket.status}</span>
                        </div>
                      </div>

                      <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">{selectedTicket.title}</h2>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 select-none">
                        <div className="space-y-1">
                          <p className="text-[9px] text-outline font-bold uppercase tracking-wider">Facility Address Location</p>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                            <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                            {selectedTicket.location}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <p className="text-[9px] text-outline font-bold uppercase tracking-wider">Original Caller / Faculty</p>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                            <User className="w-4 h-4 text-slate-400 shrink-0" />
                            {selectedTicket.reporter}
                          </div>
                        </div>

                        <div className="space-y-1 pt-3 border-t border-dashed border-slate-200">
                          <p className="text-[9px] text-outline font-bold uppercase tracking-wider">Assigned Tech Operator</p>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                            <Wrench className="w-4 h-4 shrink-0" />
                            {selectedTicket.assignedTo}
                          </div>
                        </div>

                        <div className="space-y-1 pt-3 border-t border-dashed border-slate-200">
                          <p className="text-[9px] text-outline font-bold uppercase tracking-wider">SLA Timeline Allocation</p>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                            {selectedTicket.slaHours} Hours Initial Limit
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 select-text">
                        <label className="text-[10px] text-outline font-black uppercase tracking-wider select-none">Caller Incident Log Description</label>
                        <p className="text-xs md:text-sm font-medium text-slate-700 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-inner leading-relaxed select-text">
                          {selectedTicket.description}
                        </p>
                      </div>

                      {/* Enhanced Geographical Map Tracker */}
                      {(() => {
                        const branchData = resolveTicketBranchData(selectedTicket);
                        if (!branchData) return null;
                        const { lat, lng, address, mapUrl } = branchData;
                        const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng-0.003}%2C${lat-0.003}%2C${lng+0.003}%2C${lat+0.003}&layer=mapnik&marker=${lat}%2C${lng}`;
                        
                        return (
                          <div className="mt-6 p-4.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3 select-none text-left">
                            <div className="flex items-center justify-between gap-3 flex-wrap">
                              <div>
                                <span className="text-[9px] text-primary font-black uppercase tracking-wider block">Live Campus Physical Telemetry</span>
                                <h3 className="text-sm font-black text-slate-800 flex items-center gap-1.5 mt-0.5">{branchData.name} Campus Facility</h3>
                              </div>
                              <a 
                                href={mapUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3.5 py-2 bg-primary hover:bg-sky-700 text-white border-0 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer active:scale-95 transition-all flex items-center gap-1.5 shadow no-underline"
                              >
                                🗺️ Open Google Map
                              </a>
                            </div>

                            {/* Map Iframe render */}
                            <div className="w-full h-56 rounded-xl overflow-hidden border border-slate-200 bg-white relative">
                              <iframe 
                                title="Campus GIS Live Location"
                                width="100%" 
                                height="100%" 
                                frameBorder="0" 
                                marginHeight="0" 
                                marginWidth="0" 
                                src={osmEmbedUrl}
                                className="absolute inset-0 w-full h-full"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                              <div className="p-3 bg-white border border-slate-100 rounded-xl text-left leading-tight">
                                <span className="text-[8px] text-outline font-extrabold uppercase tracking-wider block">Exact Campus Address</span>
                                <p className="text-xs font-bold text-slate-700 mt-1 lines-clamp-2" title={address}>{address}</p>
                              </div>
                              <div className="p-3 bg-white border border-slate-100 rounded-xl text-left leading-tight">
                                <span className="text-[8px] text-outline font-extrabold uppercase tracking-wider block">GPS Telemetry Coordinates</span>
                                <p className="text-xs font-mono font-bold text-primary mt-1">{lat.toFixed(4)}° N, {lng.toFixed(4)}° E</p>
                              </div>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Photo evidence mockup if exists */}
                      {selectedTicket.photos.length > 0 && (
                        <div className="mt-6 select-none">
                          <label className="text-[10px] text-outline font-black uppercase tracking-wider block mb-2">Image Attachments Evidence</label>
                          <div className="overflow-hidden rounded-2xl border border-slate-200 max-w-sm cursor-zoom-in hover:brightness-95 transition-all" onClick={() => setPreviewImageModal(selectedTicket.photos[0])}>
                            <img className="w-full h-48 object-cover object-center" src={selectedTicket.photos[0]} alt="Telemetry evidence" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Operational Action Panel */}
                    <div className="bg-white rounded-3xl p-6 border border-outline-variant/30 shadow-sm text-left">
                      <h4 className="font-extrabold text-slate-900 text-sm tracking-wide uppercase mb-4 select-none">Dispatcher Telemetry Console</h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 select-none">
                        {selectedTicket.status === 'Pending' && (
                          <button 
                            onClick={(e) => handleAcceptAndStart(selectedTicket.id, e)}
                            className="bg-primary hover:bg-primary-container text-white py-4 px-4 rounded-2xl transition-all text-xs font-black tracking-wide uppercase cursor-pointer border-0 shadow flex items-center justify-center gap-2"
                          >
                            <Hourglass className="w-4.5 h-4.5 text-white animate-pulse" />
                            Checkout dispatch to myself
                          </button>
                        )}

                        {selectedTicket.status === 'In Progress' && (
                          <button 
                            onClick={() => handleMarkResolved(selectedTicket.id)}
                            className="bg-green-700 hover:bg-green-800 text-white py-4 px-4 rounded-2xl transition-all text-xs font-black tracking-wide uppercase cursor-pointer border-0 shadow flex items-center justify-center gap-2"
                          >
                            <CheckCircle className="w-4.5 h-4.5 text-white" />
                            Lock SLA solved & file archives
                          </button>
                        )}

                        <div className="space-y-3">
                          <button 
                            onClick={() => {
                              const listStr = "Choose Status:\n1. Pending\n2. In Progress\n3. On-Hold";
                              const select = prompt(listStr, selectedTicket.status);
                              if (select) {
                                setTickets(prev => prev.map(item => {
                                  if (item.id === selectedTicket.id) {
                                    return { ...item, status: select };
                                  }
                                  return item;
                                }));
                                triggerToast(`Status changed successfully to ${select}`);
                              }
                            }}
                            className="w-full flex items-center gap-3 p-3.5 border border-outline-variant/40 rounded-xl hover:bg-slate-50 transition-colors text-left font-bold text-xs tracking-wide uppercase border-dashed hover:border-solid cursor-pointer group"
                          >
                            <Wrench className="w-5 h-5 text-primary group-hover:scale-115 duration-200 shrink-0" />
                            <div>
                              <p className="text-xs font-black">Update Ticket Status</p>
                              <p className="text-[10px] text-outline lowercase font-medium mt-0.5">Toggle diagnostic hold state</p>
                            </div>
                          </button>
                        </div>

                        {/* Smart Allocation section */}
                        <div className="col-span-1 md:col-span-2 pt-5 border-t border-slate-100 space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <h5 className="text-[11px] font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5 leading-none">
                                <Sparkles className="w-4 h-4 text-primary animate-pulse shrink-0" />
                                Smart Tech Allocation (Proximity & Specialty)
                              </h5>
                              <p className="text-[10px] text-slate-500 font-semibold mt-1">Priority score for Branch: <span className="text-primary font-bold">{selectedTicket.branch || 'ADC RJY'}</span> & Category: <span className="text-primary font-bold">{selectedTicket.category}</span></p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const recommendedList = getRecommendedStaff(selectedTicket);
                                if (recommendedList.length > 0) {
                                  const bestTech = recommendedList[0];
                                  handleAssignTech(selectedTicket.id, `${bestTech.name} (${bestTech.specialization})`);
                                } else {
                                  triggerToast('No online staff found to auto-assign.');
                                }
                              }}
                              className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary border-0 rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer active:scale-95 transition-all self-start sm:self-center"
                            >
                              Auto-Assign Best Match
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {getRecommendedStaff(selectedTicket).slice(0, 4).map(tech => (
                              <div 
                                key={tech.id} 
                                className="p-3 bg-slate-50 border border-slate-200/60 rounded-2xl flex flex-col justify-between hover:border-primary/40 hover:bg-slate-100/50 transition-all text-left"
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className="relative shrink-0">
                                    <img src={tech.image} alt={tech.name} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                                    <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                                      tech.statusColor === 'green' ? 'bg-green-500' :
                                      tech.statusColor === 'amber' ? 'bg-amber-400' : 'bg-red-500'
                                    }`} />
                                  </div>
                                  <div className="leading-tight overflow-hidden">
                                    <p className="text-xs font-extrabold text-slate-800 leading-none truncate">{tech.name}</p>
                                    <p className="text-[9px] text-outline font-semibold mt-1 uppercase tracking-wide truncate">{tech.role}</p>
                                  </div>
                                </div>

                                <div className="mt-2.5 pt-2 border-t border-slate-200/50 flex items-center justify-between gap-1.5">
                                  <div className="text-[9px] leading-tight shrink-0">
                                    <span className="font-black text-primary block">Score: {tech.score}% Match</span>
                                    <span className="text-[8px] text-slate-500 font-bold block mt-0.5 truncate max-w-[120px]">{tech.reasons[0]}</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleAssignTech(selectedTicket.id, `${tech.name} (${tech.specialization})`)}
                                    className="px-2.5 py-1 bg-white hover:bg-primary hover:text-white text-slate-700 hover:border-primary border border-slate-200 rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer transition-all shrink-0"
                                  >
                                    Dispatch
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right layout: History timeline logs stream */}
                  <div className="space-y-6">
                    {/* Add note panel */}
                    <div className="bg-white rounded-3xl p-5 border border-outline-variant/30 shadow-sm">
                      <h4 className="font-extrabold text-slate-800 text-xs tracking-wider uppercase mb-3 select-none">Add Log Entry Note</h4>
                      
                      <div className="space-y-3.5">
                        <textarea 
                          rows={3}
                          value={newNoteValue}
                          onChange={(e) => setNewNoteValue(e.target.value)}
                          placeholder="Type notes for the radio log stream..."
                          className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                        />

                        {/* Visibility toggler selector */}
                        <div className="flex gap-2 select-none">
                          <button 
                            onClick={() => setNewNoteTargetVisibility('Internal (Technicians Only)')}
                            className={`flex-grow py-2 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all border-0 cursor-pointer ${
                              newNoteTargetVisibility.includes('Internal') 
                                ? 'bg-primary text-white' 
                                : 'bg-slate-100 text-outline'
                            }`}
                          >
                            Internal Log
                          </button>
                          <button 
                            onClick={() => setNewNoteTargetVisibility('Public (Faculty Visible)')}
                            className={`flex-grow py-2 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all border-0 cursor-pointer ${
                              newNoteTargetVisibility.includes('Public') 
                                ? 'bg-primary text-white' 
                                : 'bg-slate-100 text-outline'
                            }`}
                          >
                            Public Note
                          </button>
                        </div>

                        <button 
                          onClick={() => handlePostNote(selectedTicket.id)}
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl font-bold text-xs tracking-wide uppercase transition-colors cursor-pointer border-0"
                        >
                          Push Note to Timeline
                        </button>
                      </div>
                    </div>

                    {/* Timeline Log Feed */}
                    <div className="bg-white rounded-3xl p-5 border border-outline-variant/30 shadow-sm text-left">
                      <h4 className="font-extrabold text-slate-800 text-xs tracking-wider uppercase mb-4 select-none">Inspection Ledger Timeline</h4>
                      
                      <div className="relative border-l-2 border-slate-100 pl-4 space-y-5 select-text">
                        {selectedTicket.history.map((log) => {
                          const isInternal = log.visibility === 'Internal';
                          return (
                            <div key={log.id} className="relative">
                              {/* circular timestamp point icon */}
                              <span className="absolute -left-7 top-1 w-3 h-3 rounded-full bg-slate-200 ring-4 ring-white" />
                              
                              <p className="text-xs font-extrabold text-slate-800 leading-tight">{log.title}</p>
                              
                              <p className="text-[11px] font-medium text-slate-600 mt-1 italic break-words leading-relaxed select-text">{log.description}</p>
                              
                              <div className="flex items-center gap-2 mt-1.5 select-none">
                                <span className="text-[9px] text-outline font-mono font-bold uppercase">{log.author}</span>
                                <span className="w-1 h-1 bg-outline-variant rounded-full animate-pulse" />
                                <span className="text-[9px] text-outline font-mono uppercase">{log.timestamp}</span>

                                {log.visibility && (
                                  <span className={`text-[8px] font-black uppercase tracking-widest px-1 ml-auto rounded font-mono ${
                                    isInternal ? 'bg-slate-100 text-slate-700' : 'bg-primary/10 text-primary-container'
                                  }`}>
                                    {log.visibility}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: NEW WORK ORDER DISPATCH FORM */}
            {activeTab === 'new-ticket' && (
              <motion.div 
                key="new-ticket-tab" 
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl mx-auto bg-white rounded-3xl p-6 border border-outline-variant/30 shadow-sm text-left"
              >
                <div className="border-b border-slate-100 pb-4 mb-6 select-none">
                  <h3 className="font-extrabold text-slate-900 text-lg leading-tight">File University Dispatch Warrant</h3>
                  <p className="text-xs text-outline font-semibold mt-1">Submit high priority repair order coordinates to the campus operational framework</p>
                </div>

                <form onSubmit={handleCreateTicketSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 select-none">
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-outline">Incident Category</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'Plumbing', icon: <Droplet className="w-4 h-4" /> },
                          { id: 'Electrical', icon: <Zap className="w-4 h-4" /> },
                          { id: 'HVAC', icon: <Wrench className="w-4 h-4" /> },
                          { id: 'Structural', icon: <Layers className="w-4 h-4" /> },
                          { id: 'Custodial', icon: <Shield className="w-4 h-4" /> },
                          { id: 'Chemistry Lab', icon: <BookOpen className="w-4 h-4" /> },
                          { id: 'Computer Lab', icon: <Layers className="w-4 h-4" /> },
                          { id: 'Electronics Lab', icon: <Zap className="w-4 h-4" /> },
                          { id: 'Physics Lab', icon: <BookOpen className="w-4 h-4" /> },
                          { id: 'Robotics Lab', icon: <Wrench className="w-4 h-4" /> },
                          { id: 'Washrooms', icon: <Droplet className="w-4 h-4" /> }
                        ].map(cat => (
                          <button 
                            key={cat.id}
                            type="button"
                            onClick={() => setNewTicketForm({ ...newTicketForm, category: cat.id })}
                            className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                              newTicketForm.category === cat.id 
                                ? 'border-primary bg-primary/5 text-primary font-bold' 
                                : 'border-outline-variant/40 bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {cat.icon}
                            <span className="text-[10px] tracking-wide uppercase font-black">{cat.id}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-outline block">Target Aditya College Branch</label>
                      <select 
                        value={newTicketForm.branch || 'ADC RJY'}
                        onChange={(e) => {
                          const updatedBranch = e.target.value;
                          setNewTicketForm({ 
                            ...newTicketForm, 
                            branch: updatedBranch,
                            location: newTicketForm.location ? `${newTicketForm.location.split(' (')[0]} (${updatedBranch})` : ''
                          });
                        }}
                        className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl px-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface cursor-pointer"
                      >
                        {ADITYA_BRANCHES.map(b => (
                          <option key={b.name} value={b.name}>{b.name} - {b.address.split(',')[0]}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-outline block">Selected Complex Sector</label>
                      <select 
                        value={newTicketForm.location ? newTicketForm.location.split(' (')[0] : ''}
                        onChange={(e) => {
                          const baseLoc = e.target.value;
                          const bName = newTicketForm.branch || 'ADC RJY';
                          setNewTicketForm({ 
                            ...newTicketForm, 
                            location: baseLoc ? `${baseLoc} (${bName})` : ''
                          });
                        }}
                        className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl px-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface cursor-pointer"
                      >
                        <option value="">-- Choose Target Facility Sector --</option>
                        <option value="Engineering Hall">Engineering Hall</option>
                        <option value="Central Library">Central Library</option>
                        <option value="Science Block">Science Block</option>
                        <option value="Computer Centre">Computer Centre</option>
                        <option value="Seminar Hall">Seminar Hall</option>
                        <option value="Admin & Accounts Block">Admin & Accounts Block</option>
                        <option value="Student Hostel Block">Student Hostel Block</option>
                      </select>
                    </div>

                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-outline block select-none">Specific Location Placement Coordinates</label>
                    <input 
                      type="text" 
                      value={newTicketForm.customLocationDetails}
                      onChange={(e) => setNewTicketForm({ ...newTicketForm, customLocationDetails: e.target.value })}
                      placeholder="e.g. Room 342, Floor 3 behind elevator mechanical shaft B"
                      className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl px-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-outline block select-none">Detailed Incident Telemetry Logs</label>
                    <textarea 
                      rows={4}
                      value={newTicketForm.description}
                      onChange={(e) => setNewTicketForm({ ...newTicketForm, description: e.target.value })}
                      placeholder="Exhaustively delineate structural parameters of the failure, including any dangerous fumes, high voltage arc hazards, or structural leaks..."
                      className="w-full bg-slate-50 border border-outline-variant/60 rounded-xl p-4.5 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface leading-relaxed"
                    />
                  </div>

                  {/* Simulated telemetry photo attachment */}
                  <div className="space-y-2 select-none">
                    <label className="text-[10px] text-outline font-black uppercase tracking-widest block">Photo Analysis Evidence</label>
                    
                    <div className="flex flex-wrap items-center gap-3.5">
                      <button 
                        type="button"
                        onClick={() => {
                          setPhotoAddedSimulated(true);
                          triggerToast("Telemetry image scanned successfully and parsed into upload matrix.");
                        }}
                        className="flex items-center gap-2 p-3.5 border-2 border-dashed border-outline-variant hover:border-primary rounded-xl transition-all hover:bg-slate-50 text-xs font-bold text-slate-700 bg-transparent shrink-0 cursor-pointer"
                      >
                        <Camera className="w-4.5 h-4.5 text-slate-500" />
                        Capture Live Field Image
                      </button>

                      {photoAddedSimulated && (
                        <div className="flex items-center gap-2 bg-green-100 border border-green-200 text-green-800 rounded-xl py-2 px-3.5 text-xs font-bold animate-fade-in animate-duration-300">
                          <Check className="w-4 h-4 text-green-700 shrink-0" />
                          telemetry_analysis_IMG_0432.png Verified
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3 select-none">
                    <button 
                      type="button" 
                      onClick={() => setActiveTab('dashboard')}
                      className="px-6 py-3 border border-outline-secondary-variant hover:bg-slate-50 rounded-xl text-xs font-bold uppercase transition-colors cursor-pointer text-slate-700 bg-transparent border-solid"
                    >
                      Abort Dispatch
                    </button>
                    <button 
                      type="submit" 
                      className="px-8 py-3 bg-primary hover:bg-primary-container text-white rounded-xl text-xs font-bold uppercase transition-all shadow-md active:scale-98 cursor-pointer border-0"
                    >
                      Authenticate & Issue Order Warrant
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* TAB: SECURE STAFF DIRECTORY OVERVIEW */}
            {activeTab === 'directory' && (
              <motion.div 
                key="directory-tab" 
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                <div className="bg-white rounded-3xl p-5 border border-outline-variant/30 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4.5 shadow-sm">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base leading-tight">Field Operator Active Roster</h3>
                    <p className="text-xs text-outline font-semibold mt-1">Secure microwave communications link with active engineers and on-site specialists</p>
                  </div>

                  {/* Filter elements directory */}
                  <div className="flex flex-wrap items-center gap-2 select-none">
                    {['All', 'Electrical', 'Plumbing', 'HVAC', 'Custodial'].map(f => {
                      const isActive = directoryFilter === f;
                      return (
                        <button 
                          key={f}
                          onClick={() => setDirectoryFilter(f)}
                          className={`px-3.5 py-1.5 rounded-lg text-[10px] font-black tracking-wider uppercase transition-all border-0 cursor-pointer ${
                            isActive ? 'bg-primary text-white shadow-sm' : 'bg-slate-100 text-outline hover:bg-slate-200'
                          }`}
                        >
                          {f}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {staffList
                    .filter(staff => directoryFilter === 'All' || staff.department === directoryFilter)
                    .map(staff => (
                      <div 
                        key={staff.id}
                        className="bg-white rounded-3xl border border-outline-variant/30 shadow-sm p-5 text-left flex flex-col justify-between hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-4">
                          <img 
                            className="w-12 h-12 rounded-full border border-slate-200 shrink-0 select-none object-cover" 
                            src={staff.image} 
                            alt={staff.name} 
                          />
                          <div className="text-left leading-tight mt-0.5">
                            <h4 className="font-extrabold text-sm text-slate-800">{staff.name}</h4>
                            <p className="text-[10px] text-outline font-bold uppercase tracking-wider mt-0.5">{staff.role}</p>
                            <span className="inline-block text-[9px] font-mono bg-slate-100 text-slate-500 rounded px-1.5 py-0.5 font-semibold mt-1.5">{staff.id}</span>
                          </div>
                        </div>

                        <div className="mt-5 pt-4.5 border-t border-slate-50 flex justify-between items-center select-none">
                          <div className="flex items-center gap-1.5 leading-none text-left">
                            <span className={`w-2 h-2 rounded-full animate-pulse ${
                              staff.statusColor === 'green' ? 'bg-green-500' :
                              staff.statusColor === 'amber' ? 'bg-amber-400' : 'bg-red-500'
                            }`} />
                            <span className="text-[10px] font-black uppercase text-slate-700 tracking-wider">{staff.status}</span>
                          </div>

                          <button 
                            onClick={() => handleContactInitiate(staff)}
                            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border-0 rounded-lg px-3 py-1.5 text-[10px] font-black tracking-wider uppercase cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            Secure Link
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            )}

            {/* TAB: SECURE MY TICKETS OVERVIEW */}
            {activeTab === 'my-tickets' && (
              <motion.div 
                key="my-tickets-tab" 
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                <div className="bg-white rounded-3xl p-5 border border-outline-variant/30 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4.5 shadow-sm">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base leading-tight">My Assigned SLA Dispatch Units</h3>
                    <p className="text-xs text-outline font-semibold mt-1">Operational checkout ledger of incidents assigned to your badge credentials</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 select-none">
                    {['All', 'Pending', 'In Progress', 'Completed'].map(statusFilter => (
                      <button 
                        key={statusFilter}
                        onClick={() => setMyTicketsFilter(statusFilter)}
                        className={`px-3.5 py-1.5 rounded-lg text-[10px] font-black tracking-wider uppercase transition-all border-0 cursor-pointer ${
                          myTicketsFilter === statusFilter ? 'bg-primary text-white shadow' : 'bg-slate-100 text-outline hover:bg-slate-200'
                        }`}
                      >
                        {statusFilter}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {tickets
                    .filter(t => t.assignedTo.includes(currentUser.name))
                    .filter(t => myTicketsFilter === 'All' || t.status === myTicketsFilter)
                    .length === 0 ? (
                      <div className="col-span-full py-16 text-center select-none bg-white border border-dashed border-outline-variant/40 rounded-3xl">
                        <CheckCircle2 className="w-12 h-12 text-primary/30 mx-auto mb-3" />
                        <p className="text-sm font-black text-slate-700">No checked out dispatches verified.</p>
                        <p className="text-xs text-outline font-semibold mt-1">Toggle the status filters or checkout new active targets on the primary ledger.</p>
                      </div>
                    ) : (
                      tickets
                        .filter(t => t.assignedTo.includes(currentUser.name))
                        .filter(t => myTicketsFilter === 'All' || t.status === myTicketsFilter)
                        .map(t => {
                          const categoryData = getCategoryTheme(t.category);
                          return (
                            <div 
                              key={t.id} 
                              onClick={() => setSelectedTicketId(t.id)}
                              className="bg-white rounded-3xl border border-outline-variant/30 hover:border-slate-300 transition-all shadow-sm p-5 text-left flex flex-col justify-between cursor-pointer group hover:shadow-md relative overflow-hidden"
                            >
                              <div className="flex justify-between items-start select-none">
                                <div className="flex items-center gap-2.5">
                                  <div className={`p-2 rounded-xl shrink-0 ${categoryData.bgColor}`}>
                                    {categoryData.icon}
                                  </div>
                                  <div>
                                    <span className="text-[9px] bg-slate-100 text-slate-600 border border-slate-200 rounded px-1.5 py-0.5 font-mono font-bold">{t.id}</span>
                                    <span className={`text-[10px] ml-2 font-black uppercase tracking-wider ${categoryData.textColor}`}>{t.category}</span>
                                  </div>
                                </div>
                                <span className={`text-[9px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-mono ${
                                  t.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                  t.status === 'In Progress' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                                }`}>
                                  {t.status}
                                </span>
                              </div>

                              <div className="my-4">
                                <h4 className="font-extrabold text-sm md:text-base text-slate-800 group-hover:text-primary transition-colors tracking-tight leading-snug">{t.title}</h4>
                                <p className="text-xs text-outline font-semibold mt-1 flex items-center gap-1.5">
                                  <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                                  {t.location}
                                </p>
                              </div>

                              <div className="pt-4 border-t border-slate-50 flex justify-between items-center select-none">
                                <span className="text-[9px] text-outline font-bold uppercase tracking-wider font-mono">Assigned To Me</span>
                                <span className="text-xs text-primary font-bold uppercase tracking-wide flex items-center gap-1.5">
                                  View Dispatch Hub
                                  <ChevronRight className="w-4 h-4 shrink-0" />
                                </span>
                              </div>
                            </div>
                          );
                        })
                    )}
                </div>
              </motion.div>
            )}

            {/* TAB: SECURE DIGITAL USER PROFILE */}
            {activeTab === 'profile' && (
              <motion.div 
                key="profile-tab" 
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-md mx-auto bg-white rounded-3xl p-6 border border-outline-variant/30 shadow-sm text-center"
              >
                <div className="relative mb-6 select-none">
                  <div className="w-24 h-24 rounded-full border-4 border-primary/10 overflow-hidden mx-auto">
                    <img className="w-full h-full object-cover object-center" src={currentUser.avatarUrl} alt={currentUser.name} />
                  </div>
                  <span className="absolute bottom-1 right-1/2 translate-x-12 w-3.5 h-3.5 bg-green-500 rounded-full ring-4 ring-white animate-pulse" />
                </div>

                <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none">{currentUser.name}</h3>
                <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-1.5">Authorized Field Operator Specialist</p>

                <div className="space-y-3.5 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-left my-6">
                  <div className="space-y-0.5">
                    <p className="text-[9px] text-outline font-bold uppercase tracking-wider">Authentication Identity Email</p>
                    <p className="text-xs font-bold text-slate-800 font-mono">{currentUser.email}</p>
                  </div>
                  <div className="space-y-0.5 pt-3.5 border-t border-dashed border-slate-200 flex justify-between items-center">
                    <div>
                      <p className="text-[9px] text-outline font-bold uppercase tracking-wider">Device Radio Channel Code</p>
                      <p className="text-xs font-bold text-slate-800 font-mono">SEC-CH_982-FM</p>
                    </div>
                    <span className="text-[9px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono font-bold select-none">ACTIVE</span>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100 select-none">
                  <button 
                    onClick={handleLogout}
                    className="w-full bg-error hover:bg-error-container/20 text-white hover:text-outline py-3 rounded-xl text-xs font-black tracking-wide uppercase transition-all border-0 shadow cursor-pointer active:scale-98 block"
                  >
                    Disconnect Secure Telemetry Link
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>

      {/* QUICK CHAT DIALOG FOR STAFF DIRECTORY */}
      <AnimatePresence>
        {activeContactStaff && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="cfg-chat-modal-backdrop"
            className="fixed inset-0 bg-slate-900/60 flex items-end sm:items-center justify-center p-4 z-150"
          >
            <motion.div 
              initial={{ scale: 0.92, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 40 }}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-sm w-full border border-slate-100 flex flex-col h-[500px]"
            >
              {/* Chat Header */}
              <div className="bg-primary text-white p-4 flex justify-between items-center select-none shrink-0">
                <div className="flex items-center gap-3">
                  <img 
                    className="w-10 h-10 rounded-full object-cover border-2 border-white/20 select-none" 
                    alt={activeContactStaff.name} 
                    src={activeContactStaff.image}
                  />
                  <div className="text-left leading-tight">
                    <h4 className="font-extrabold text-sm">{activeContactStaff.name}</h4>
                    <p className="text-[10px] text-primary-fixed-dim uppercase font-bold">{activeContactStaff.role}</p>
                  </div>
                </div>
                <button onClick={() => setActiveContactStaff(null)} className="p-1 hover:bg-white/10 rounded-full text-white cursor-pointer border-0 bg-transparent">
                  <X className="w-5 h-5 shrink-0" />
                </button>
              </div>

              {/* Chat Stream Area */}
              <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-slate-50/60 select-text">
                {simulatedChatHistory.map((msg, idx) => {
                  const isMe = msg.sender === 'me';
                  return (
                    <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`p-3 rounded-2xl max-w-[85%] text-xs font-medium leading-relaxed shadow-sm leading-normal ${
                        isMe ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-on-surface rounded-tl-none border border-slate-100'
                      }`}>
                        <p>{msg.text}</p>
                        <span className={`text-[8px] text-right block mt-1.5 font-bold uppercase tracking-widest ${isMe ? 'text-white/70' : 'text-outline'}`}>{msg.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input Container */}
              <div className="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0 select-none">
                <input 
                  type="text" 
                  value={simulatedChatText}
                  onChange={(e) => setSimulatedChatText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendSimulatedChat()}
                  placeholder={`Send secure radio text to ${activeContactStaff.name.split(' ')[0]}...`}
                  className="flex-grow bg-slate-50 border border-outline-variant/60 rounded-xl px-4.5 py-3 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold text-on-surface"
                />
                <button 
                  onClick={sendSimulatedChat}
                  className="p-3 bg-primary hover:bg-primary-container text-white rounded-xl flex items-center justify-center shrink-0 cursor-pointer border-0 active:scale-95 transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox / Clickable Image Preview Modal */}
      {previewImageModal && (
        <div 
          className="fixed inset-0 bg-black/85 z-[9999] flex flex-col items-center justify-center p-4 cursor-zoom-out select-none"
          onClick={() => setPreviewImageModal(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-slate-800 shadow-2xl bg-slate-900 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
            <img 
              src={previewImageModal} 
              alt="High-resolution evidence" 
              className="max-h-[80vh] w-auto max-w-full object-contain mx-auto"
            />
            <button 
              onClick={() => setPreviewImageModal(null)}
              className="absolute top-4 right-4 bg-slate-950/85 hover:bg-slate-950 text-white p-2.5 rounded-full border border-slate-805 cursor-pointer transition-all active:scale-90 flex items-center justify-center border-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-white text-[10px] font-bold uppercase tracking-widest mt-4 opacity-75">Click anywhere outside to exit full preview</p>
        </div>
      )}

    </div>
  );
}
