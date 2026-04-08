const Joi = require('joi');
exports.create = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().allow('', null),
  phone: Joi.string().allow('', null),
  address: Joi.string().allow('', null),
  notes: Joi.string().allow('', null)
});
