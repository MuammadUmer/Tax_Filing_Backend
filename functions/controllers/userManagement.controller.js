const functions = require("firebase-functions");
var admin = require("firebase-admin");
var db = admin.firestore();
const responseMessage = require("../model/responsemessage").responseMessage
const rateLimit = require("express-rate-limit");
const config = require('../configs/config')
const logCreater = require('../middlewares/logsHandler')

const UserManagementLimiter = rateLimit({
    windowMs: 60 * 60 * 1,
    max: 3,
    message:
        "Too many login attempts from this IP, please try again after half an hour"
});

const assignRole = async (req, res) => {
    if (req.body.userid === req.user.userkey) {
        return responseMessage(res, 403, "Forbidden", null)
    }
    const ref = await db.collection('privateCredential' + config.environment).doc(req.body.userid).get()
    if (ref.exists) {
        if (ref.data()?.role === 1) {
            return responseMessage(res, 403, "Forbidden", null)
        } else if (req.user.role === 1) {
            setRole(req.body.roleid, req.body.userid)
            logCreater.createLogs({ type: 1, actionBy: req.user.userkey, actionFor: req.body.userid, roleAssinged: req.body.roleid })
            return responseMessage(res, 200, "Role has been assinged successfully", null)
        } else if (req.user.role === 2 && req.body.roleid !== 1 && req.body.roleid !== 2) {
            logCreater.createLogs({ type: 1, actionBy: req.user.userkey, actionFor: req.body.userid, roleAssinged: req.body.roleid })
            setRole(req.body.roleid, req.body.userid)
            return responseMessage(res, 200, "Role has been assinged successfully", null)
        } else {
            return responseMessage(res, 403, "Forbidden", null)
        }
    } else {
        return responseMessage(res, 200, "Incomes Data Returned Successfully", null)
    }
}
const setRole = async (role, userid) => {
    db.collection('privateCredential' + config.environment).doc(userid).update({
        role
    })
}

const getAllUsers = async (req, res) => {
    const ref = await db.collection('privateCredential' + config.environment).get()
    if (ref.empty) {
        return responseMessage(res, 200, "Users do not exists", null)
    } else {
        let response = []
        ref.forEach(doc => {
            let data = doc.data()
            delete data['password']
            data['userid'] = doc.id
            if (!data?.providerId) {
                data['providerId'] = `Become Filer`
            }
            if (data?.phone) {
                data['email'] = `Not Available`
            } else {
                data['phone'] = `Not Available`
            }
            if (data?.firstname) {
                data['name'] = `${data.firstname} ${data.lastname}`
            } else {
                data['name'] = `${data.displayName}`
            }
            if (data?.role) {
                // 1 For Super Admin
                // 2 For Administrator
                // 3 For Employee (Ours Employee)
                // 4 For Organizations
                // 5 For Organizations Eployee
                // 6 For Normal Users
                switch (data.role) {
                    case 1:
                        data['rolename'] = 'Super Admin'
                        break;
                    case 2:
                        data['rolename'] = 'Administrator'
                        break;
                    case 3:
                        data['rolename'] = 'Employee'
                        break;
                    case 4:
                        data['rolename'] = 'Organizations'
                        break;
                    case 5:
                        data['rolename'] = 'Organizations Employee'
                        break;
                    case 6:
                        data['rolename'] = 'Client'
                        break;

                    default:
                        break;
                }
            } else {
                data['role'] = 6;
                data['rolename'] = 'Client'
            }
            response.push(data)
        })
        return responseMessage(res, 200, "Users retruned successfully", response)
    }
}

module.exports = {
    assignRole,
    getAllUsers,
    UserManagementLimiter
}