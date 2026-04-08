const SchemaValidator = require('../middlewares/schemaValidator');
const validateRequest = SchemaValidator(true);
const ImagesController = require("../controllers/images.controller")
const tokenHandler = require('../middlewares/tokenHandler')

const config = require('../configs/config')

module.exports = authentication => {
    authentication.post('/' + config.environment + '/upload/images/cnic', validateRequest, tokenHandler.authenticateToken, ImagesController.upload_CNIC_Images)

}