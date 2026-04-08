const SchemaValidator = require('../middlewares/schemaValidator');
const validateRequest = SchemaValidator(true);
const RegistrationController = require("../authentication/registration.controller")
const loginController = require("../authentication/login.controller")
const tokenHandler = require('../middlewares/tokenHandler')
const config = require('../configs/config')

module.exports = authentication => {
    authentication.post('/' + config.environment + '/user/register', validateRequest, RegistrationController.registration)
    authentication.post('/' + config.environment + '/user/login', validateRequest, loginController.login)
    authentication.post('/' + config.environment + '/user/loginWithProvider', validateRequest, tokenHandler.authenticateTokenForProvider, loginController.loginWithServiceProvider)

}