const express = require('express');
const router = express.Router();
const Item = require('../models/item.model');
const Invoice = require('../models/invoice.model');

// Get all items for an invoice
router.get('/invoice/:invoiceId', async (req, res) => {
  try {
    const items = await Item.find({ invoiceNo: req.params.invoiceId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new item for an invoice
router.post('/', async (req, res) => {
  try {
    const { invoiceNo, ...itemData } = req.body;
    // Verify invoice exists
    const invoice = await Invoice.findById(invoiceNo);
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    const item = new Item({
      ...itemData,
      amount: itemData.rate * itemData.qty,
      invoiceNo,
    });

    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update an item
router.put('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete an item
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;