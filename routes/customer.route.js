const express = require("express");
const router = express.Router();
const {
  getAllInvoices,
  getInvoiceById,
  createInvoice,
  updateInvoice,
  deleteInvoice
} = require("../controller/invoice.controller");

// Debugging: Verify all imported functions are actually functions
console.log('Invoice Controller types:', {
  getAllInvoices: typeof getAllInvoices,
  getInvoiceById: typeof getInvoiceById,
  createInvoice: typeof createInvoice,
  updateInvoice: typeof updateInvoice,
  deleteInvoice: typeof deleteInvoice
});

// Routes
router.route("/")
  .get(getAllInvoices)
  .post(createInvoice);

router.route("/:invoiceId")
  .get(getInvoiceById)
  .put(updateInvoice)
  .delete(deleteInvoice);

module.exports = router;