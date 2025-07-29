const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  itemNo: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  hsn: {
    type: Number,
    required: true,
  },
  qty: {
    type: Number,
    required: true,
  },
  rate: {
    type: Number,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  invoiceNo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Invoice',
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Item', ItemSchema);