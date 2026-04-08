const SchemaValidator = require('../middlewares/schemaValidator')
const validateRequest = SchemaValidator(true);
const Controller = require("../controllers/employee.controller")
const tokenHandler = require('../middlewares/tokenHandler')
const roleValidator = require('../middlewares/roleValidator')
const config = require('../configs/config')

module.exports = router => {
    router.get('/' + config.environment + '/employee/user/all', validateRequest, Controller.EmployeeLimiter, tokenHandler.authenticateToken, roleValidator.validateRole([1, 2, 3]), Controller.getAllUsers)
    router.get('/' + config.environment + '/employee/user/:userid', validateRequest, Controller.EmployeeLimiter, tokenHandler.authenticateToken, roleValidator.validateRole([1, 2, 3]), Controller.getAllSessions)
    router.get('/' + config.environment + '/employee/session/completed', validateRequest, Controller.EmployeeLimiter, tokenHandler.authenticateToken, roleValidator.validateRole([1, 2, 3]), Controller.getCompletedSessions)
    router.post('/' + config.environment + '/employee/session/startfilling', validateRequest, Controller.EmployeeLimiter, tokenHandler.authenticateToken, roleValidator.validateRole([1, 2, 3]), Controller.startFillingSession)
    router.post('/' + config.environment + '/employee/session/self', validateRequest, Controller.EmployeeLimiter, tokenHandler.authenticateToken, roleValidator.validateRole([1, 2, 3]), Controller.getEmployeeStartedSessions)
}