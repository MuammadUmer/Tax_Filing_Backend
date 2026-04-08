const Joi = require('joi');
const regexMobile = /^((\+92)|(0092))-{0,1}\d{3}-{0,1}\d{7}$|^\d{11}$|^\d{4}-\d{7}$/i

const updateIrisProfile = Joi.object().keys({
    email: Joi.string().email().required(),
    presentaddress: Joi.string().required(),
    mobilenumber: Joi.string().regex(regexMobile).required(),
    pin: Joi.number().required(),
    password: Joi.string().required(),
});

module.exports = {
    updateIrisProfile
}


