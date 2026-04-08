const Joi = require("joi");
exports.loginResponseSchema = Joi.object().keys({
    userkey: Joi.string().required(),
    phone: Joi.string().required(),
    firstname: Joi.string().required(),
    middlename: Joi.string(),
    lastname: Joi.string().required(),
    role: Joi.number().optional()
    // streetaddress: Joi.string().required(),
});
exports.loginByGoogleSchema = Joi.object().keys({
    userkey: Joi.string().required(),
    email: Joi.string().required(),
    displayName: Joi.string().required(),
    photoURL: Joi.string().required(),
    // streetaddress: Joi.string().required(),
});
// country: Joi.string().required(),
// email: Joi.string().email().required(),
