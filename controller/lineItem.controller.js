const LineItem = require("../models/lineItem.model");
const Invoice = require("../models/invoice.model");
const mongoose = require("mongoose");

module.exports = {
  // Create new line item and add to invoice
  createLineItem: async (req, res) => {
    try {
      const { invoiceId } = req.params;
      
      // Create the line item
      const lineItem = new LineItem({
        ...req.body,
        invoice: invoiceId
      });
      await lineItem.save();
      
      // Add to invoice's items array
      await Invoice.findByIdAndUpdate(
        invoiceId,
        { $push: { items: lineItem._id } },
        { new: true }
      );
      
      res.status(201).json({
        success: true,
        data: lineItem
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  // Get all line items for an invoice
  getLineItems: async (req, res) => {
    try {
      const { invoiceId } = req.params;
      const lineItems = await LineItem.find({ invoice: invoiceId });
      
      res.status(200).json({
        success: true,
        count: lineItems.length,
        data: lineItems
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Get single line item
  getLineItem: async (req, res) => {
    try {
      const lineItem = await LineItem.findOne({
        _id: req.params.itemId,
        invoice: req.params.invoiceId
      });
      
      if (!lineItem) {
        return res.status(404).json({
          success: false,
          message: "Line item not found"
        });
      }
      
      res.status(200).json({
        success: true,
        data: lineItem
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Update line item
  updateLineItem: async (req, res) => {
    try {
      const lineItem = await LineItem.findOneAndUpdate(
        {
          _id: req.params.itemId,
          invoice: req.params.invoiceId
        },
        req.body,
        { new: true }
      );
      
      if (!lineItem) {
        return res.status(404).json({
          success: false,
          message: "Line item not found"
        });
      }
      
      // Trigger invoice recalculation
      await Invoice.findById(lineItem.invoice).save();
      
      res.status(200).json({
        success: true,
        data: lineItem
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  // Delete line item
  deleteLineItem: async (req, res) => {
    try {
      const lineItem = await LineItem.findOneAndDelete({
        _id: req.params.itemId,
        invoice: req.params.invoiceId
      });
      
      if (!lineItem) {
        return res.status(404).json({
          success: false,
          message: "Line item not found"
        });
      }
      
      // Remove from invoice's items array
      await Invoice.findByIdAndUpdate(
        lineItem.invoice,
        { $pull: { items: lineItem._id } }
      );
      
      res.status(200).json({
        success: true,
        message: "Line item deleted"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};