const Joi = require('joi');
const item = Joi.object({
  product: Joi.string().allow('', null),
  description: Joi.string().allow('', null),
  quantity: Joi.number().min(1).required(),
  price: Joi.number().min(0).required()
});
exports.create = Joi.object({
  invoiceNumber: Joi.string().allow('', null),
  customer: Joi.string().required(),
  items: Joi.array().items(item).min(1).required(),
  tax: Joi.number().min(0).default(0),
  discount: Joi.number().min(0).default(0),
  issueDate: Joi.date().iso().optional(),
  dueDate: Joi.date().iso().optional(),
  notes: Joi.string().allow('', null)
});
