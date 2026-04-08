const SchemaValidator = require('../middlewares/schemaValidator');
const validateRequest = SchemaValidator(true);
const Controller = require("../controllers/wrapup.controller")
const tokenHandler = require('../middlewares/tokenHandler')

const config = require('../configs/config')

module.exports = authentication => {
    authentication.get('/' + config.environment + '/session/summary/:sessionid', validateRequest, tokenHandler.authenticateToken, Controller.getAllIncomesForOutput)
}