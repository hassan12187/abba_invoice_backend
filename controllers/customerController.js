const Customer = require('../models/Customer');

exports.create = async (req, res) => {
  try { const c = new Customer(req.body); await c.save(); res.json(c); } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.list = async (req, res) => { try { const customers = await Customer.find().sort({ createdAt: -1 }); res.json(customers); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.get = async (req, res) => { try { const customer = await Customer.findById(req.params.id); if (!customer) return res.status(404).json({ message: 'Not found' }); res.json(customer); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.update = async (req, res) => { try { const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(customer); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.delete = async (req, res) => { try { await Customer.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (err) { res.status(500).json({ message: err.message }); } };
