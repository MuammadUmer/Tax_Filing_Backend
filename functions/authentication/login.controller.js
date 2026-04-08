const functions = require("firebase-functions");
var admin = require("firebase-admin");
var db = admin.firestore();
const responseMessage = require("../model/responsemessage").responseMessage
const tokenhandler = require("../middlewares/tokenHandler")
const rateLimit = require("express-rate-limit");
const bcrypt = require('bcrypt');
const config = require("../configs/config");


const loginLimiter = rateLimit({
    windowMs: 60 * 60 * 500, // 1 hour window
    max: 10, // start blocking after 5 requests
    message:
        "Too many login attempts from this IP, please try again after half an hour"
});

const login = async (req, res) => {
    try {
        req.body.phone = req.body.phone.toLowerCase()
        console.log(req.body.phone)
        const ref = await db.collection('privateCredential' + config.environment).where('phone', '==', req.body.phone).get()
        if (!ref.empty) {
            let userdata = ref.docs[0].data()
            userdata.userkey = ref.docs[0].id
            bcrypt.compare(req.body.password, userdata.password).then(function (result) {
                if (result)
                    responseMessage(res, 200, "Login Sucessfull", tokenhandler.generateToken(userdata))
                else
                    responseMessage(res, 401, "phone number or password is incorrect", null)
            });
        } else {
            responseMessage(res, 401, "email or password is incorrect", null)
        }
    } catch (error) {
        console.log("error inside login function ", error)
    }
}

const loginWithServiceProvider = async (req, res) => {
    try {

        console.log("bosy",req.body)
        console.log("photourl",req.body.photoURL)
        const userData = {
            photoURL: req.body.photoURL,
            emailVerified: req.body.emailVerified,
            displayName: req.body.displayName,
            email: req.body.email,
            providerId: req.body.providerData[0].providerId,
            uid: req.body.providerData[0].uid,

        }
        const ref = await db.collection('privateCredential' + config.environment).doc(req.body.uid).get()
        if (ref.exists) {
            responseMessage(res, 200, "Login Sucessfull", tokenhandler.generateTokenForGoogle({ ...userData, userkey: req.body.uid }))
            // db.collection('privateCredential' + config.environment).doc(req.body.uid).update({
            //     photoUrl: req.body.photoUrl,
            //     displayName: req.body.displayName,
            // })
        } else {
            responseMessage(res, 200, "Login Sucessfull", tokenhandler.generateTokenForGoogle({ ...userData, userkey: req.body.uid }))
            db.collection('privateCredential' + config.environment).doc(req.body.uid).set({ ...userData, createdTime: admin.firestore.FieldValue.serverTimestamp() }, { merge: true })
        }
        console.log("working")
    } catch (error) {
        console.log("error inside login function ", error)
    }
}

module.exports = {
    login,
    loginLimiter,
    loginWithServiceProvider
}