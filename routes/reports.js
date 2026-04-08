const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Invoice = require('../models/Invoice');
const Customer = require('../models/Customer');

router.get('/summary', auth, async (req, res) => {
  try {
    const totalInvoices = await Invoice.countDocuments();
    const totalCustomers = await Customer.countDocuments();
    const invoices = await Invoice.find();
    const totalRevenue = invoices.reduce((s, i) => s + (i.total || 0), 0);
    res.json({ totalInvoices, totalCustomers, totalRevenue });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/monthly-revenue', auth, async (req, res) => {
  try {
    const result = await Invoice.aggregate([
      { $group: { _id: { $month: "$issueDate" }, totalRevenue: { $sum: "$total" } } },
      { $sort: { "_id": 1 } }
    ]);
    res.json(result);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
