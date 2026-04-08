const Joi = require('joi');
exports.create = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow('', null),
  price: Joi.number().required(),
  sku: Joi.string().allow('', null)
});
