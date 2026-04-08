const functions = require("firebase-functions");
var admin = require("firebase-admin");
var db = admin.firestore();
const responseMessage = require("../model/responsemessage").responseMessage
const rateLimit = require("express-rate-limit");
const config = require('../configs/config')


const ProfileLimiter = rateLimit({
    windowMs: 60 * 60 * 1, // 1 hour window
    max: 5, // start blocking after 5 requests
    message:
        "Too many login attempts from this IP, please try again after half an hour"
});

const updateIrisProfile = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("irisprofile").doc('irisprofile').set(req.body)
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("irisprofile").doc('latesttransaction').get().then(ref => {
            if (!ref.exists) {
                db.collection('userdata' + config.environment).doc(req.user.userkey).collection("irisprofile").doc('latesttransaction').set({
                    paymentstatus: false,
                    status: false,
                    transactionid: db.collection('some').doc().id,
                    requestedAt: new Date().toISOString(),
                    createdAt: admin.firestore.FieldValue.serverTimestamp(),
                })
                db.collection('userdata' + config.environment).doc(req.user.userkey).collection("notifications").add({
                    paymentstatus: false,
                    status: false,
                    opened: false,
                    dateandtime: new Date().toISOString(),
                    createdAt: admin.firestore.FieldValue.serverTimestamp(),
                    notificationtype: 1
                })
            }
        })
        responseMessage(res, 201, "Iris Profile Data Submitted Successfully", null)
    } catch (error) {
        console.log("error inside upload cnic function ", error)
    }
}
const getIrisProfile = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("irisprofile").doc('irisprofile').get()
        if (ref.exists) {
            responseMessage(res, 200, "Iris Profile Data Submitted Successfully", ref.data())
        } else {
            responseMessage(res, 403, "Iris Profile Data Submitted Successfully", null)
        }
    } catch (error) {
        console.log("error inside upload cnic function ", error)
    }
}

const getIrisProfilePaymentStatus = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("irisprofile").doc('latesttransaction').get()
        if (ref.exists) {
            responseMessage(res, 200, "Iris Profile Payment Data Fetch Successfully", ref.data())
        } else {
            responseMessage(res, 403, "Iris Profile Payment Data does not exist", null)
        }
    } catch (error) {
        console.log("error inside upload cnic function ", error)
    }
}

module.exports = {
    ProfileLimiter,
    updateIrisProfile,
    getIrisProfile,
    getIrisProfilePaymentStatus
}