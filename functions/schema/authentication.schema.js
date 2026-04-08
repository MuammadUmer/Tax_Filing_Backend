const Joi = require('joi');
const regexMobile = /^((\+92)|(0092))-{0,1}\d{3}-{0,1}\d{7}$|^\d{11}$|^\d{4}-\d{7}$/i

const registrationSchema = Joi.object().keys({
    phone: Joi.string().regex(regexMobile).required(),
    dateofbirth: Joi.date().max('1-1-2004').iso().required(),
    password: Joi.string().min(8).max(40).required(),
    firstname: Joi.string().required(),
    // middlename: Joi.string(),
    lastname: Joi.string().required(),
    // city: Joi.string().required(),
    // streetaddress: Joi.string().required(),
});
// country: Joi.string().required(),
// email: Joi.string().email().required(),
// state: Joi.string().required(),
// zipcode: Joi.string().required()

const loginSchema = Joi.object().keys({
    phone: Joi.string().regex(regexMobile).required(),
    password: Joi.string().min(8).max(40).required(),
});

module.exports = {
    loginSchema,
    registrationSchema
}


