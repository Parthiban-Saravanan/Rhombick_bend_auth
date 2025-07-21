const Invoice = require("../models/invoice.model");
const mongoose = require("mongoose");

// Using consistent export pattern
module.exports = {
  getAllInvoices: async (req, res) => {
    try {
      const invoices = await Invoice.find();
      res.status(200).json({ success: true, data: invoices });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  getInvoiceById: async (req, res) => {
    try {
      const invoice = await Invoice.findById(req.params.invoiceId);
      if (!invoice) {
        return res.status(404).json({ success: false, message: "Invoice not found" });
      }
      res.status(200).json({ success: true, data: invoice });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  createInvoice: async (req, res) => {
    try {
      const newInvoice = await Invoice.create(req.body);
      res.status(201).json({ success: true, data: newInvoice });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  },

  updateInvoice: async (req, res) => {
    try {
      const updatedInvoice = await Invoice.findByIdAndUpdate(
        req.params.invoiceId,
        req.body,
        { new: true }
      );
      res.status(200).json({ success: true, data: updatedInvoice });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  },

  deleteInvoice: async (req, res) => {
    try {
      await Invoice.findByIdAndDelete(req.params.invoiceId);
      res.status(200).json({ success: true, message: "Invoice deleted" });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
};