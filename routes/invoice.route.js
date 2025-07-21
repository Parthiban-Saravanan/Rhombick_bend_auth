const express = require("express");
const router = express.Router();
const invoiceController = require("../controller/invoice.controller");

// Verify controller methods exist
const requiredMethods = [
  'getAllInvoices', 
  'getInvoiceById',
  'createInvoice',
  'updateInvoice',
  'deleteInvoice'
];

requiredMethods.forEach(method => {
  if (typeof invoiceController[method] !== 'function') {
    console.error(`❌ Missing or invalid method: ${method}`);
    process.exit(1);
  }
});

// Routes
router.route("/")
  .get(invoiceController.getAllInvoices)
  .post(invoiceController.createInvoice);

router.route("/:invoiceId")
  .get(invoiceController.getInvoiceById)
  .put(invoiceController.updateInvoice)
  .delete(invoiceController.deleteInvoice);

module.exports = router;