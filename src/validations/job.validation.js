const Joi = require("joi");

const jobCreateSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  company: Joi.string().required(),
  location: Joi.string().optional(),
  salary: Joi.number().optional(),
  status: Joi.string().valid("open", "closed").optional(),
});

const jobUpdateSchema = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional(),
  company: Joi.string().optional(),
  location: Joi.string().optional(),
  salary: Joi.number().optional(),
  status: Joi.string().valid("open", "closed").optional(),
});

module.exports = { jobCreateSchema, jobUpdateSchema };
