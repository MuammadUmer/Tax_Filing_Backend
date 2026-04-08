var admin = require("firebase-admin")
var db = admin.firestore()
const responseMessage = require("../model/responsemessage").responseMessage
const rateLimit = require("express-rate-limit")
const config = require('../configs/config')
const logCreater = require('../middlewares/logsHandler')

const EmployeeLimiter = rateLimit({
    windowMs: 10000,
    max: 10,
    message:
        "Too many login attempts from this IP, please try again after half an hour"
});

const getAllUsers = async (req, res) => {
    const ref = await db.collection('privateCredential' + config.environment).get()
    if (ref.empty) {
        return responseMessage(res, 403, "Users do not exists", null)
    } else {
        let response = []
        ref.forEach(doc => {
            let data = doc.data()
            if (data.role && data.role > 2) {
                delete data['password']
                data['userid'] = doc.id
                response.push(data)
            }
        })
        return responseMessage(res, 200, "Users retruned successfully", response)
    }
}

const getEmployeeStartedSessions = async (req, res) => {
    const ref = await db.collectionGroup('sessions').where('employeeUserKey', '==', req.user.userkey).get()
    if (ref.empty) {
        return responseMessage(res, 403, "You do not have any current session, please start a session with priority 1.", null)
    } else {
        const response = []
        ref.forEach(doc => {
            response.push(doc.data())
        })
        return responseMessage(res, 200, "Employee Sessions has been returen successfully", response)
    }
}

const getAllSessions = async (req, res) => {
    const ref = await db.collection('userdata' + config.environment).doc(req.params.userid).collection('session').orderBy('sessionid', 'desc').get()
    if (ref.empty) {
        return responseMessage(res, 403, "Users data not exists", null)
    } else {
        let response = []
        ref.forEach(doc => {
            response.push(doc.data())
        })
        return responseMessage(res, 200, "Users data retruned successfully", response)
    }
}
const getCompletedSessions = async (req, res) => {
    const ref = await db.collectionGroup('session').where('paymentstatus', '==', true).where('fillingstatus', '==', false).orderBy('paymentdate', 'asc').get()
    if (ref.empty) {
        return responseMessage(res, 403, "Users data not exists", null)
    } else {
        let response = []
        ref.forEach(doc => {
            response.push({ ...doc.data(), userid: ref.docs[0].ref.path.split('/')[1], paymentdate: doc.data().paymentdate.toDate() })
        })
        return responseMessage(res, 200, "Users data retruned successfully", response)
    }
}

const startFillingSession = async (req, res) => {
    db.collection('userdata' + config.environment).doc(req.body.userid).collection('session').doc(`${req.body.sessionid}`).get().then(ref => {
        if (ref.exists) {
            if (ref.data().fillingstatus && ref.data().fillingstatus === false) {
                db.collection('userdata' + config.environment).doc(req.params.userid).collection('session').doc(`${req.body.sessionid}`).update({
                    fillingstatus: true,
                    fillingstartdate: admin.firestore.FieldValue.serverTimestamp(),
                    employeeFirstName: req.user.firstname,
                    employeeLastName: req.user.lastname,
                    employeeUserKey: req.user.userkey,
                    employeeRole: req.user.role,
                    fillingcompletionstatus: false
                })
                return responseMessage(res, 200, "Session filling started successfully", response)
            } else {
                return responseMessage(res, 200, "Session filling is in progress", response)
            }
        } else {
            return responseMessage(res, 403, "Session does not exist", null)
        }
    })
}

const endFillingSession = async (req, res) => {
    db.collection('userdata' + config.environment).doc(req.params.userid).collection('session').doc(`${req.params.sessionid}`).get().then(ref => {
        if (ref.exists) {
            if (ref.data().fillingstatus && ref.data().fillingstatus === true && fillingcompletionstatus === false) {
                db.collection('userdata' + config.environment).doc(req.params.userid).collection('session').doc(`${req.params.sessionid}`).update({
                    fillingstatus: true,
                    fillingcompletiondate: admin.firestore.FieldValue.serverTimestamp(),
                    sessionclosedby: req.user.userkey
                })
                return responseMessage(res, 200, "Session ended successfully", response)
            } else {
                return responseMessage(res, 200, "Session filling is in progress", response)
            }
        } else {
            return responseMessage(res, 403, "Session does not exist", null)
        }
    })
}

module.exports = {
    EmployeeLimiter,
    getAllUsers,
    getAllSessions,
    getCompletedSessions,
    startFillingSession,
    endFillingSession,
    getEmployeeStartedSessions
}
