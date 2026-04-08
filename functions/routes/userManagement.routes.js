const SchemaValidator = require('../middlewares/schemaValidator');
const validateRequest = SchemaValidator(true);
const Controller = require("../controllers/userManagement.controller")
const tokenHandler = require('../middlewares/tokenHandler')
const roleValidator = require('../middlewares/roleValidator')
const config = require('../configs/config')

module.exports = router => {
    router.post('/' + config.environment + '/user/role', Controller.UserManagementLimiter, validateRequest, tokenHandler.authenticateToken, roleValidator.validateRole([1, 2]), Controller.assignRole)
    router.get('/' + config.environment + '/user/all', Controller.UserManagementLimiter, validateRequest, tokenHandler.authenticateToken, roleValidator.validateRole([1, 2]), Controller.getAllUsers)
}