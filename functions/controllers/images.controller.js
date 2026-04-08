const functions = require("firebase-functions");
var admin = require("firebase-admin");
var db = admin.firestore();
const responseMessage = require("../model/responsemessage").responseMessage
const rateLimit = require("express-rate-limit");
const config = require('../configs/config')


const ImagesLimiter = rateLimit({
    windowMs: 60 * 60 * 1, // 1 hour window
    max: 2, // start blocking after 5 requests
    message:
        "Too many login attempts from this IP, please try again after half an hour"
});

const upload_CNIC_Images = async (req, res) => {
    try {
        var length = req.body.cnic.length;
        var size = ((length * 2) / 1024) / 1024
        console.log(size)
        if (size > 6) {
            return responseMessage(res, 403, "File size must be less than 5mb", null)
        }
        if (req.body.index === 1) {
            req.body = {
                cnicone: req.body.cnic
            }
        } else {
            req.body = {
                cnictwo: req.body.cnic
            }
        }
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("images").doc('cinc').set(req.body, { merge: true })
        responseMessage(res, 201, "Images Uploaded Successfully", null)
    } catch (error) {
        console.log("error inside upload cnic function ", error)
    }
}

module.exports = {
    ImagesLimiter,
    upload_CNIC_Images
}