const SchemaValidator = require('../middlewares/schemaValidator');
const validateRequest = SchemaValidator(true);
const OutputController = require("../controllers/output.controller")
const tokenHandler = require('../middlewares/tokenHandler')
const config = require('../configs/config')

module.exports = output => {
    output.get('/' + config.environment + '/generate/excel', validateRequest, OutputController.generateExcel)
    output.post('/' + config.environment + '/generate/excel', validateRequest, OutputController.generateNewExcel)
    output.get('/' + config.environment + '/generate/output/excel/:sessionid', validateRequest, OutputController.getAllIncomesForOutput)
}