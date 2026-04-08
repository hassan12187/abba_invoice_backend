const mongoose = require('mongoose');
const InvoiceSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    description: String,
    quantity: { type: Number, default: 1 },
    price: { type: Number, required: true }
  }],
  status: { type: String, enum: ['draft','sent','paid','cancelled'], default: 'draft' },
  issueDate: { type: Date, default: Date.now },
  dueDate: Date,
  tax: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  notes: String
}, { timestamps: true });

module.exports = mongoose.model('Invoice', InvoiceSchema);
