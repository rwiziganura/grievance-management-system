const express = require('express');
const router = express.Router();
const db = require('../config/database');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Generate unique tracking ID
const getTrackingId = async () => {
  try {
    const sql = "SELECT tracking_id FROM complaints ORDER BY id DESC LIMIT 1";
    const result = await db.query(sql);
    
    let nextNumber = 1;
    
    if (result.length > 0) {
      const lastId = result[0].tracking_id;
      if (lastId) {
        const lastNumber = parseInt(lastId.split("-")[2]);
        nextNumber = lastNumber + 1;
      }
    }
    
    const year = new Date().getFullYear();
    const newId = `GRV-${year}-${String(nextNumber).padStart(3, "0")}`;
    
    return newId;
  } catch (error) {
    console.error('Error generating tracking ID:', error);
    // Fallback to simple timestamp-based ID
    const year = new Date().getFullYear();
    const timestamp = Date.now().toString().slice(-3);
    return `GRV-${year}-${timestamp}`;
  }
};

// POST /api/complaints - Create a new complaint
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, phone, category, description, latitude, longitude } = req.body;
    const image = req.file ? req.file.filename : null;

    // Validate required fields
    if (!name || !phone || !category || !description) {
      return res.status(400).json({
        success: false,
        message: 'All fields (name, phone, category, description) are required'
      });
    }

    // Generate tracking ID
    const trackingId = await getTrackingId();

    const sql = `
      INSERT INTO complaints (tracking_id, name, phone, category, description, image, latitude, longitude)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await db.query(sql, [trackingId, name, phone, category, description, image, latitude || null, longitude || null]);
    
    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      data: {
        id: result.insertId,
        tracking_id: trackingId,
        name,
        phone,
        category,
        description,
        image: image,
        status: 'Pending'
      }
    });
  } catch (error) {
    console.error('Error creating complaint:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// GET /api/complaints - Get all complaints
router.get('/', async (req, res) => {
  try {
    const sql = `
      SELECT * FROM complaints 
      ORDER BY created_at DESC
    `;
    
    const complaints = await db.query(sql);
    
    res.status(200).json({
      success: true,
      message: 'Complaints retrieved successfully',
      data: complaints
    });
  } catch (error) {
    console.error('Error fetching complaints:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// GET /api/complaints/:id - Get single complaint by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Valid complaint ID is required'
      });
    }

    const sql = 'SELECT * FROM complaints WHERE id = ?';
    const complaints = await db.query(sql, [id]);
    
    if (complaints.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Complaint retrieved successfully',
      data: complaints[0]
    });
  } catch (error) {
    console.error('Error fetching complaint:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// PUT /api/complaints/:id/status - Update complaint status
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Valid complaint ID is required'
      });
    }

    // Validate status
    const validStatuses = ['Pending', 'In Progress', 'Resolved'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be: Pending, In Progress, or Resolved'
      });
    }

    const sql = 'UPDATE complaints SET status = ? WHERE id = ?';
    const result = await db.query(sql, [status, id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Complaint status updated successfully',
      data: {
        id: parseInt(id),
        status: status
      }
    });
  } catch (error) {
    console.error('Error updating complaint status:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

module.exports = router;
