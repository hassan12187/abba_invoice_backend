const Product = require('../models/Product');
exports.create = async (req, res) => { try { const p = new Product(req.body); await p.save(); res.json(p); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.list = async (req, res) => { try { const products = await Product.find().sort({ createdAt: -1 }); res.json(products); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.get = async (req, res) => { try { const product = await Product.findById(req.params.id); if (!product) return res.status(404).json({ message: 'Not found' }); res.json(product); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.update = async (req, res) => { try { const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(product); } catch (err) { res.status(500).json({ message: err.message }); } };
exports.delete = async (req, res) => { try { await Product.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (err) { res.status(500).json({ message: err.message }); } };
