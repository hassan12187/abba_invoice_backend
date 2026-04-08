const Invoice = require('../models/Invoice');
const PDFDocument = require('pdfkit');
const Customer = require('../models/Customer');
const Product = require('../models/Product');

const calcTotal = (items, tax = 0, discount = 0) => {
  let subtotal = 0;
  items.forEach(i => subtotal += (i.price * i.quantity));
  const total = subtotal + (subtotal * (tax/100)) - (discount || 0);
  return { subtotal, total };
};

exports.create = async (req, res) => {
  try {
    const data = req.body;
    const { subtotal, total } = calcTotal(data.items || [], data.tax, data.discount);
    data.total = total;
    if (!data.invoiceNumber) data.invoiceNumber = 'INV-' + Date.now();
    const invoice = new Invoice(data);
    await invoice.save();
    res.json(invoice);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.list = async (req, res) => { try { const invoices = await Invoice.find().populate('customer').sort({ createdAt: -1 }); res.json(invoices); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.get = async (req, res) => { try { const invoice = await Invoice.findById(req.params.id).populate('customer items.product'); if (!invoice) return res.status(404).json({ message: 'Not found' }); res.json(invoice); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.update = async (req, res) => { try { const data = req.body; const { subtotal, total } = calcTotal(data.items || [], data.tax, data.discount); data.total = total; const invoice = await Invoice.findByIdAndUpdate(req.params.id, data, { new: true }); res.json(invoice); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.delete = async (req, res) => { try { await Invoice.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (err) { res.status(500).json({ message: err.message }); } };

exports.generatePDF = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate('customer items.product');
    if (!invoice) return res.status(404).json({ message: 'Not found' });

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    let buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => {
      const pdfData = Buffer.concat(buffers);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoice.invoiceNumber}.pdf`);
      res.send(pdfData);
    });

    doc.fontSize(20).text('INVOICE', { align: 'right' });
    doc.moveDown();
    doc.fontSize(12).text(`Invoice #: ${invoice.invoiceNumber}`);
    doc.text(`Issue Date: ${invoice.issueDate.toDateString()}`);
    if (invoice.dueDate) doc.text(`Due Date: ${invoice.dueDate.toDateString()}`);
    doc.moveDown();

    doc.text('Bill To:');
    if (invoice.customer) {
      doc.text(invoice.customer.name);
      if (invoice.customer.address) doc.text(invoice.customer.address);
      if (invoice.customer.email) doc.text(invoice.customer.email);
    }
    doc.moveDown();

    doc.text('Items:');
    invoice.items.forEach(item => {
      const name = (item.product && item.product.name) ? item.product.name : (item.description || 'Item');
      doc.text(`${name} — ${item.quantity} x ${item.price} = ${item.quantity * item.price}`);
    });
    doc.moveDown();
    doc.text(`Tax: ${invoice.tax || 0}%`);
    doc.text(`Discount: ${invoice.discount || 0}`);
    doc.text(`Total: ${invoice.total}`);

    doc.end();
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.generateHTMLPDF = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate('customer items.product');
    if (!invoice) return res.status(404).json({ message: 'Not found' });

    const html = `
      <html><head><meta charset="utf-8"/></head><body>
      <h1>INVOICE</h1>
      <p>Invoice #: ${invoice.invoiceNumber}</p>
      <p>Issue Date: ${new Date(invoice.issueDate).toLocaleDateString()}</p>
      <h3>Bill To</h3>
      <p>${invoice.customer ? invoice.customer.name : ''}<br/>${invoice.customer ? (invoice.customer.address||'') : ''}</p>
      <h3>Items</h3>
      <ul>${invoice.items.map(i => '<li>' + (i.product && i.product.name ? i.product.name : (i.description||'Item')) + ' — ' + i.quantity + ' x ' + i.price + ' = ' + (i.quantity * i.price) + '</li>').join('')}</ul>
      <p><strong>Total:</strong> ${invoice.total}</p>
      </body></html>
    `;

    const { generateFromHTML } = require('../utils/htmlToPdf');
    const { sendInvoice } = require('../utils/mailer');
    const pdfBuffer = await generateFromHTML(html);

    if (req.query.email === 'true' && invoice.customer && invoice.customer.email) {
      await sendInvoice({
        to: invoice.customer.email,
        subject: `Invoice ${invoice.invoiceNumber}`,
        text: 'Please find attached your invoice.',
        attachments: [{ filename: `invoice-${invoice.invoiceNumber}.pdf`, content: pdfBuffer }]
      });
      return res.json({ message: 'Email sent' });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoice.invoiceNumber}.pdf`);
    res.send(pdfBuffer);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
