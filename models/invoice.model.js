const mongoose = require('mongoose');

const InvoiceSchema = new mongoose.Schema({
  invoiceNo: {
    type: String,
    required: true,
    unique: true,
  },
  invoiceDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  poNo: {
    type: String,
  },
  poDate: {
    type: Date,
  },
  dcNo: {
    type: String,
  },
  dcDate: {
    type: Date,
  },
  cgst: {
    type: Number,
    default: 0,
  },
  sgst: {
    type: Number,
    default: 0,
  },
  igst: {
    type: Number,
    default: 0,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true,
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  amountInWords: {
    type: String,
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Invoice', InvoiceSchema);