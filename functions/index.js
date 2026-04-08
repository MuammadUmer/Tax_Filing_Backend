// require("dotenv").config()
const functions = require("firebase-functions");

var admin = require("firebase-admin");

// var opra = require("./private/firebaseconfiguration.json");

admin.initializeApp({
    credential: admin.credential.cert()
});

const express = require("express");


const taxcollectorapp = new express();

const cors = require("cors")

taxcollectorapp.use(cors())

require("./routes/authentication.routes")(taxcollectorapp)
require("./routes/income.routes")(taxcollectorapp)
require("./routes/images.routes")(taxcollectorapp)
require("./routes/fbrProfile.routes")(taxcollectorapp)
require("./routes/output.routes")(taxcollectorapp)
require("./routes/wrapup.routes")(taxcollectorapp)
require("./routes/userManagement.routes")(taxcollectorapp)
require("./routes/employee.routes")(taxcollectorapp)

require("./routes/JsonConverter.routes")(taxcollectorapp)

// exports.taxcollectorapp = functions.region("europe-west2").https.onRequest(taxcollectorapp);
exports.taxcollectorapp = functions.region("asia-east2").https.onRequest(taxcollectorapp);
