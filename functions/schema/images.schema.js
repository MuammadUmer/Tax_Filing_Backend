const Joi = require('joi');

const cnicSchema = Joi.object().keys({
    cnic: Joi.string().required(),
    index: Joi.number().valid(1,2).required(),
});
module.exports = {
    cnicSchema,
}


