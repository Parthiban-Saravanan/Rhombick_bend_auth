const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoice.model');
const Item = require('../models/item.model');
const Customer = require('../models/customer.model');

// Create a new invoice with items
router.post('/', async (req, res) => {
  try {
    const { customerId, items, ...invoiceData } = req.body;

    // Verify customer exists
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    // Calculate total amount
    let subtotal = 0;
    items.forEach(item => {
      subtotal += item.rate * item.qty;
    });

    // Calculate taxes
    const cgstAmount = subtotal * (invoiceData.cgst / 100);
    const sgstAmount = subtotal * (invoiceData.sgst / 100);
    const igstAmount = subtotal * (invoiceData.igst / 100);
    const totalAmount = subtotal + cgstAmount + sgstAmount + igstAmount;

    // Create invoice
    const invoice = new Invoice({
      ...invoiceData,
      customerId,
      totalAmount,
      amountInWords: numberToWords(totalAmount),
    });

    await invoice.save();

    // Create items
    const createdItems = await Promise.all(
      items.map(async (item) => {
        const newItem = new Item({
          ...item,
          amount: item.rate * item.qty,
          invoiceNo: invoice._id,
        });
        await newItem.save();
        return newItem;
      })
    );

    res.status(201).json({ invoice, items: createdItems });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all invoices with customer details
router.get('/', async (req, res) => {
  try {
    const invoices = await Invoice.find().populate('customerId');
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a single invoice with items and customer details
router.get('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate('customerId');
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    const items = await Item.find({ invoiceNo: invoice._id });
    res.json({ invoice, items });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update an invoice
router.put('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }
    res.json(invoice);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete an invoice and its items
router.delete('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    await Item.deleteMany({ invoiceNo: invoice._id });
    res.json({ message: 'Invoice and related items deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Helper function to convert number to words
function numberToWords(num) {
  // Implement a proper number to words conversion
  // For simplicity, using a placeholder here
  return "Amount in words placeholder";
}

module.exports = router;