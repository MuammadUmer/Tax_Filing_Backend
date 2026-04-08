const SchemaValidator = require('../middlewares/schemaValidator');
const validateRequest = SchemaValidator(true);
const FbrProfileController = require("../controllers/fbrProfile.controller")
const tokenHandler = require('../middlewares/tokenHandler')

const config = require('../configs/config')

module.exports = router => {
    router.post('/' + config.environment + '/user/irisprofile', validateRequest, tokenHandler.authenticateToken, FbrProfileController.updateIrisProfile)
    router.get('/' + config.environment + '/user/irisprofile', validateRequest, tokenHandler.authenticateToken, FbrProfileController.getIrisProfile)

    router.get('/' + config.environment + '/user/irisprofile/paymentstatus', validateRequest, tokenHandler.authenticateToken, FbrProfileController.getIrisProfilePaymentStatus)

}