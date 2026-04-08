const _ = require('lodash');
const Joi = require('joi');
const Schemas = require('../schema/exportschemas')
const config = require('../configs/config')

module.exports = (useJoiError = false) => {

    const _useJoiError = _.isBoolean(useJoiError) && useJoiError;
    const _supportedMethods = ['post', 'put'];
    const _validationOptions = {
        abortEarly: false,  // abort after the last validation error
        allowUnknown: true, // allow unknown keys that will be ignored
        stripUnknown: true  // remove unknown keys from the validated data
    };

    // return the validation middleware
    return (req, res, next) => {
        const route = req.route.path
        const method = req.method.toLowerCase()

        if (_.includes(_supportedMethods, method) && _.has(Schemas, route)) {
            // get schema for the current route
            const _schema = _.get(Schemas, route);

            if (_schema) {
                // Validate req.body using the schema and validation options


                // console.log(_schema.validate(req.body,_validationOptions))
                const results = _schema.validate(req.body, _validationOptions);
                if (results.error) {
                    const JoiError = {
                        status: 'failed',
                        error: {
                            original: results.error._object,
                            // fetch only message and type from each error
                            details: _.map(results.error.details, ({ message, type }) => ({
                                message: message.replace(/['"]/g, ''),
                                type
                            }))
                        }
                    };
                    const CustomError = {
                        status: 'failed',
                        error: 'Invalid request data. Please review request and try again.'
                    };
                    return res.status(422).json(_useJoiError ? JoiError : CustomError);
                } else {
                    req.body = results.value
                    // console.log(results)
                    next();
                }
            }
        } else {
            next();
        }

    };
};