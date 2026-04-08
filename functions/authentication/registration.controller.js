const functions = require("firebase-functions");
var admin = require("firebase-admin");
var db = admin.firestore();
const responseMessage = require("../model/responsemessage").responseMessage
const rateLimit = require("express-rate-limit");
const bcrypt = require('bcrypt');
const saltRounds = 10;
const config = require('../configs/config')

const createAccountLimiter = rateLimit({
    windowMs: 60 * 60 * 500, // 1 hour window = 1000
    max: 5, // start blocking after 5 requests
    message:
        "Too many accounts created from this IP, please try again after half an hour"
});

const registration = async (req, res) => {
    try {
        req.body.phone = req.body.phone.toLowerCase()
        const ref = await db.collection('privateCredential'+ config.environment).where('phone', '==', req.body.phone).get();
        if (ref.empty) {
            bcrypt.hash(req.body.password, saltRounds, function (err, hash) {
                req.body.password = hash
                req.body.role = 6
                db.collection('privateCredential'+ config.environment).add({ ...req.body, createdTime: admin.firestore.FieldValue.serverTimestamp() })
            });
            return responseMessage(res, 201, "Registration successfull", null)
        } else {
            return responseMessage(res, 400, "Please use another phone!", null)
        }
    } catch (error) {
        console.log("error inside registration", error)
        return responseMessage(res, 402, "Invalid Request!", null)
    }
}
module.exports = {
    registration,
    createAccountLimiter,
}