const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const { protect, adminOnly } = require('../middleware/auth');

// @route   POST /api/complaints
// @desc    Submit a new complaint
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      complainantName, email, phone, crimeType,
      incidentDate, incidentLocation, suspectInfo,
      description, evidenceInfo
    } = req.body;

    const complaint = await Complaint.create({
      userId: req.user._id,
      complainantName, email, phone, crimeType,
      incidentDate, incidentLocation, suspectInfo,
      description, evidenceInfo
    });

    res.status(201).json({
      success: true,
      message: `Complaint filed successfully! Your Complaint ID: ${complaint.complaintId}`,
      complaint
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// @route   GET /api/complaints
// @desc    Get complaints (admin gets all, user gets own)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let query = {};
    if (req.user.role !== 'admin') {
      query.userId = req.user._id;
    }

    // Search & Filter
    if (req.query.status) query.status = req.query.status;
    if (req.query.crimeType) query.crimeType = req.query.crimeType;
    if (req.query.search) {
      query.$or = [
        { complaintId: { $regex: req.query.search, $options: 'i' } },
        { complainantName: { $regex: req.query.search, $options: 'i' } },
        { crimeType: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    const complaints = await Complaint.find(query)
      .populate('userId', 'fullName email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: complaints.length, complaints });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// @route   GET /api/complaints/stats
// @desc    Get dashboard statistics (admin only)
// @access  Private/Admin
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({ status: 'Pending' });
    const investigating = await Complaint.countDocuments({ status: 'Investigating' });
    const resolved = await Complaint.countDocuments({ status: 'Resolved' });
    const underReview = await Complaint.countDocuments({ status: 'Under Review' });

    const byType = await Complaint.aggregate([
      { $group: { _id: '$crimeType', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const recentComplaints = await Complaint.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('userId', 'fullName');

    res.status(200).json({
      success: true,
      stats: { total, pending, investigating, resolved, underReview },
      byType,
      recentComplaints
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// @route   GET /api/complaints/:id
// @desc    Get single complaint
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('userId', 'fullName email');
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }
    // Allow only owner or admin
    if (complaint.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    res.status(200).json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// @route   PUT /api/complaints/:id
// @desc    Update complaint status (admin only)
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { status, priority, adminRemarks } = req.body;
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, priority, adminRemarks, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }
    res.status(200).json({ success: true, message: 'Complaint updated successfully!', complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// @route   DELETE /api/complaints/:id
// @desc    Delete a complaint (admin only)
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }
    res.status(200).json({ success: true, message: 'Complaint deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
