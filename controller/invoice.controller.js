const Invoice = require("../models/invoice.model");
const mongoose = require("mongoose");

const getAllInvoices = async (req, res) => {
  try {
    console.log('[GET] /api/invoices requested');
    
    // Validate query parameters
    const page = Math.max(1, parseInt(req.query.page) || 1;
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit))) || 10;
    const skip = (page - 1) * limit;

    // Build query
    const query = {};
    if (req.query.customerId) {
      if (!mongoose.Types.ObjectId.isValid(req.query.customerId)) {
        console.warn('Invalid customerId:', req.query.customerId);
        return res.status(400).json({ 
          success: false,
          error: "Invalid customer ID format" 
        });
      }
      query.customer = req.query.customerId;
    }

    // Execute queries in parallel
    const [invoices, total] = await Promise.all([
      Invoice.find(query)
        .populate('customer', 'name email')
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      Invoice.countDocuments(query).exec()
    ]);

    console.log(`Found ${invoices.length} invoices`);

    return res.status(200).json({
      success: true,
      count: invoices.length,
      data: invoices,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Error in getAllInvoices:', error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch invoices",
      error: process.env.NODE_ENV === 'development' ? {
        message: error.message,
        stack: error.stack
      } : undefined
    });
  }
};

// Add this to your exports
module.exports = {
  getAllInvoices,
  // ... keep your other controller methods
};