const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  complaintId: {
    type: String,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  complainantName: {
    type: String,
    required: [true, 'Complainant name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone is required']
  },
  crimeType: {
    type: String,
    required: [true, 'Crime type is required'],
    enum: [
      'Online Fraud',
      'Cyberbullying',
      'Identity Theft',
      'Phishing',
      'Hacking',
      'Child Pornography',
      'Online Harassment',
      'Ransomware',
      'Social Media Crime',
      'Other'
    ]
  },
  incidentDate: {
    type: Date,
    required: [true, 'Incident date is required']
  },
  incidentLocation: {
    type: String,
    required: [true, 'Incident location is required']
  },
  suspectInfo: {
    type: String,
    default: 'Unknown'
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [20, 'Description must be at least 20 characters']
  },
  evidenceInfo: {
    type: String,
    default: 'None'
  },
  status: {
    type: String,
    enum: ['Pending', 'Under Review', 'Investigating', 'Resolved', 'Closed'],
    default: 'Pending'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  adminRemarks: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-generate complaintId before saving
complaintSchema.pre('save', async function (next) {
  if (!this.complaintId) {
    const count = await mongoose.model('Complaint').countDocuments();
    this.complaintId = `CYB${new Date().getFullYear()}${String(count + 1).padStart(5, '0')}`;
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Complaint', complaintSchema);
