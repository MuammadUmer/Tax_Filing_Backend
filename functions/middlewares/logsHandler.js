// Type 1 for roles
var admin = require("firebase-admin");
var db = admin.firestore();
const config = require('../configs/config')

exports.createLogs = async (data) => {
    db.collection('logs' + config.environment).add({ ...data, time: admin.firestore.FieldValue.serverTimestamp() })
}