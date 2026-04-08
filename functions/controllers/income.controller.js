const functions = require("firebase-functions");
var admin = require("firebase-admin");
var db = admin.firestore();
const responseMessage = require("../model/responsemessage").responseMessage
const rateLimit = require("express-rate-limit");
const config = require('../configs/config')


const saveIncomeInformationLimiter = rateLimit({
    windowMs: 60 * 60 * 500, // 1 hour window
    max: 600, // start blocking after 5 requests
    message:
        "Too many login attempts from this IP, please try again after half an hour"
});

const checkSession = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").where("active", "==", true).get()
        if (ref.empty) {
            let sessiondata = { "active": true, "paidstatus": false, "completed": false, createdAt: new Date().toISOString(), year: new Date().getFullYear() }

            db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").add(sessiondata).then(result => {
                responseMessage(res, 201, "Session created sucessfully", { sessionid: result.id, ...sessiondata })
            }).catch(error => {
                console.log("saveIncomeInformation saving data", error)
            })
        } else {
            responseMessage(res, 200, "Session already exist", { sessionid: ref.docs[0].id, ...ref.docs[0].data() })
        }
    } catch (error) {
        console.log("error inside login function ", error)
    }
}

const saveSalary = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('salary').doc('salary').set(req.body)
        responseMessage(res, 201, "Salary has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save salary function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getSalary = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('salary').doc('salary').get()
        if (ref.exists) {
            if (ref.data().vehicleProvidedDate === undefined) {
                responseMessage(res, 200, "Salary fetch successfully", ref.data())
            } else
                responseMessage(res, 200, "Salary fetch successfully", { ...ref.data(), vehicleProvidedDate: ref.data().vehicleProvidedDate.toDate() })
        } else {
            responseMessage(res, 403, "Salary data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get salary function", error)
    }
}

const savePension = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('pension').doc('pension').set(req.body)
        responseMessage(res, 201, "Pension has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save pension function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getPension = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('pension').doc('pension').get()
        if (ref.exists) {
            responseMessage(res, 200, "Pension fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "Pension data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get pension function", error)
    }
}

const saveAgriculture = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('agriculture').doc('agriculture').set(req.body)
        responseMessage(res, 201, "agriculture has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save agriculture function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getAgriculture = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('agriculture').doc('agriculture').get()
        if (ref.exists) {
            responseMessage(res, 200, "agriculture fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "agriculture data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get agriculture function", error)
    }
}

const savePropertyRentReceived = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('property').doc('rentreceived').set(req.body)
        responseMessage(res, 201, "Property Rent Received has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save Property Rent Received function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getPropertyRentReceived = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('property').doc('rentreceived').get()
        if (ref.exists) {
            responseMessage(res, 200, "Property Rent Received fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "Property Rent Received data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get Property Rent Received function", error)
    }
}

const saveGainOnSaleOfProperty = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('property').doc('gainonsales').set(req.body)
        responseMessage(res, 201, "Gain On Sale Of Property has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save Gain On Sale Of Property function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getGainOnSaleOfProperty = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('property').doc('gainonsales').get()
        if (ref.exists) {
            responseMessage(res, 200, "Gain On Sale Of Property fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "Gain On Sale Of Property data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get Gain On Sale Of Property function", error)
    }
}

const saveProfitOnSaving_BankDeposit = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('bankdeposite').set(req.body)
        responseMessage(res, 201, "ProfitOnSaving_BankDeposit has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save ProfitOnSaving_BankDeposit function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
// const updateProfitOnSaving_BankDeposit = async (req, res) => {
//     try {
//         db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('bankdeposite').collection('bankdeposite').doc(req.body.recordid).update(req.body)
//         responseMessage(res, 201, "ProfitOnSaving_BankDeposit has been updated sucessfully", null)
//     } catch (error) {
//         console.log("error inside updated ProfitOnSaving_BankDeposit function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
//     }
// }
const removeProfitOnSaving_BankDeposit = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('bankdeposite').delete()
        responseMessage(res, 201, "ProfitOnSaving_BankDeposit has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted ProfitOnSaving_BankDeposit function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getProfitOnSaving_BankDeposit = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('profitonsaving').doc('bankdeposite').get()
        if (ref.exists) {
            responseMessage(res, 200, "ProfitOnSaving_BankDeposit fetch successfully", ref.data().bankDepositData)
        } else {
            responseMessage(res, 403, "ProfitOnSaving_BankDeposit data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get ProfitOnSaving_BankDeposit function", error)
    }
}

const saveProfitOnSaving_GovtScheme = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('govtscheme').set(req.body)
        responseMessage(res, 201, "ProfitOnSaving_GovtScheme has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save ProfitOnSaving_GovtScheme function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
// const updateProfitOnSaving_GovtScheme = async (req, res) => {
//     try {
//         db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('govtscheme').collection('govtscheme').doc(req.body.recordid).update(req.body)
//         responseMessage(res, 201, "ProfitOnSaving_GovtScheme has been updated sucessfully", null)
//     } catch (error) {
//         console.log("error inside updated ProfitOnSaving_GovtScheme function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
//     }
// }
const removeProfitOnSaving_GovtScheme = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('govtscheme').delete()
        responseMessage(res, 201, "ProfitOnSaving_GovtScheme has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted ProfitOnSaving_GovtScheme function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getProfitOnSaving_GovtScheme = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('profitonsaving').doc('govtscheme').get()
        if (ref.exists) {
            responseMessage(res, 200, "ProfitOnSaving_GovtScheme fetch successfully", ref.data().govtSchemeData)
        } else {
            responseMessage(res, 403, "ProfitOnSaving_GovtScheme data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get ProfitOnSaving_GovtScheme function", error)
    }
}

const saveProfitOnSaving_behbood = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('behbood').set(req.body)
        responseMessage(res, 201, "ProfitOnSaving_behbood has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save ProfitOnSaving_behbood function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getProfitOnSaving_behbood = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('profitonsaving').doc('behbood').get()
        if (ref.exists) {
            responseMessage(res, 200, "ProfitOnSaving_behbood fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "ProfitOnSaving_behbood data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get ProfitOnSaving_behbood function", error)
    }
}

const saveProfitOnSaving_PensionBenefit = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('profitonsaving').doc('pensionbenefit').set(req.body)
        responseMessage(res, 201, "ProfitOnSaving_PensionBenefit has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save ProfitOnSaving_PensionBenefit function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getProfitOnSaving_PensionBenefit = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('profitonsaving').doc('pensionbenefit').get()
        if (ref.exists) {
            responseMessage(res, 200, "ProfitOnSaving_PensionBenefit fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "ProfitOnSaving_PensionBenefit data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get ProfitOnSaving_PensionBenefit function", error)
    }
}

const saveOtherIncome = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('otherincome').doc('otherincome').set(req.body)
        responseMessage(res, 201, "OtherIncome has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save OtherIncome function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
// const updateOtherIncome = async (req, res) => {
//     try {
//         db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('otherincome').doc(req.body.recordid).update(req.body)
//         responseMessage(res, 201, "OtherIncome has been updated sucessfully", null)
//     } catch (error) {
//         console.log("error inside updated OtherIncome function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
//     }
// }
const removeOtherIncome = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('otherincome').doc('otherincome').delete()
        responseMessage(res, 201, "OtherIncome has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted OtherIncome function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getOtherIncome = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('otherincome').doc('otherincome').get()
        if (ref.exists) {
            responseMessage(res, 200, "OtherIncome fetch successfully", ref.data().otherincomes)
        } else {
            responseMessage(res, 403, "OtherIncome data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get OtherIncome function", error)
    }
}

const saveCommission = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('commission').doc('commission').set(req.body)
        responseMessage(res, 201, "Commission has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save Commission function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getCommission = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('commission').doc('commission').get()
        if (ref.exists) {
            responseMessage(res, 200, "Commission fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "Commission data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get Commission function", error)
    }
}

const saveAOP = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('aop').doc('aop').set(req.body)
        responseMessage(res, 201, "AOP has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save AOP function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
// const updateAOP = async (req, res) => {
//     try {
//         db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('aop').doc(req.body.recordid).update(req.body)
//         responseMessage(res, 201, "AOP has been updated sucessfully", null)
//     } catch (error) {
//         console.log("error inside updated AOP function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
//     }
// }
const removeAOP = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('aop').doc('aop').delete()
        responseMessage(res, 201, "AOP has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted AOP function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getAOP = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('aop').doc('aop').get()
        if (ref.exists) {
            responseMessage(res, 200, "AOP fetch successfully", ref.data().aop)
        } else {
            responseMessage(res, 403, "AOP data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get AOP function", error)
    }
}

const saveDividend = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('dividendandcapitalgain').doc('dividend').set(req.body)
        responseMessage(res, 201, "Dividend has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save Dividend function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getDividend = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('dividendandcapitalgain').doc('dividend').get()
        if (ref.exists) {
            responseMessage(res, 200, "Dividend fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "Dividend data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get Dividend function", error)
    }
}

const saveCapitalGain = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('dividendandcapitalgain').doc('capitalgain').set(req.body)
        responseMessage(res, 201, "CapitalGain has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save CapitalGain function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getCapitalGain = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('dividendandcapitalgain').doc('capitalgain').get()
        if (ref.exists) {
            responseMessage(res, 200, "CapitalGain fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "CapitalGain data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get CapitalGain function", error)
    }
}

const saveBusinessOrServices = async (req, res) => {
    try {
        let docpath;
        if (req.body.type === 'Trader/Shop') {
            docpath = 'TraderOrShop'
        } else if (req.body.type === 'Wholesalers/Supplier') {
            docpath = 'WholesalersOrSupplier'
        } else if (req.body.type === 'Engineer/Architect') {
            docpath = 'EngineerOrArchitect'
        } else if (req.body.type === 'Tutor/Trainee/Coach') {
            docpath = 'TutorOrTraineeOrCoach'
        } else if (req.body.type === 'Freelance Service') {
            docpath = 'FreelanceService'
        } else if (req.body.type === 'Management Consultant') {
            docpath = 'ManagementConsultant'
        } else if (req.body.type === 'Other Professionals') {
            docpath = 'OtherProfessionals'
        } else {
            docpath = req.body.type
        }
        console.log(`${req.body.sessionid}`)
        console.log(docpath)
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('BusinessOrServices').doc(docpath).set(req.body)
        responseMessage(res, 201, "BusinessOrServices has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save BusinessOrServices function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeBusinessOrServices = async (req, res) => {
    try {
        let docpath;
        if (req.body.type === 'Trader/Shop') {
            docpath = 'TraderOrShop'
        } else if (req.body.type === 'Wholesalers/Supplier') {
            docpath = 'WholesalersOrSupplier'
        } else if (req.body.type === 'Engineer/Architect') {
            docpath = 'EngineerOrArchitect'
        } else if (req.body.type === 'Tutor/Trainee/Coach') {
            docpath = 'TutorOrTraineeOrCoach'
        } else if (req.body.type === 'Freelance Service') {
            docpath = 'FreelanceService'
        } else if (req.body.type === 'Management Consultant') {
            docpath = 'ManagementConsultant'
        } else if (req.body.type === 'Other Professionals') {
            docpath = 'OtherProfessionals'
        } else {
            docpath = req.body.type
        }
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('BusinessOrServices').doc(docpath).delete()
        responseMessage(res, 200, "BusinessOrServices deleted successfully", null)
    } catch (error) {
        console.log("error inside get BusinessOrServices function", error)
    }
}
const getBusinessOrServices = async (req, res) => {
    try {
        let docpath;
        if (req.params.type === 'Trader/Shop') {
            docpath = 'TraderOrShop'
        } else if (req.params.type === 'Wholesalers/Supplier') {
            docpath = 'WholesalersOrSupplier'
        } else if (req.params.type === 'Engineer/Architect') {
            docpath = 'EngineerOrArchitect'
        } else if (req.params.type === 'Tutor/Trainee/Coach') {
            docpath = 'TutorOrTraineeOrCoach'
        } else if (req.params.type === 'Freelance Service') {
            docpath = 'FreelanceService'
        } else if (req.params.type === 'Management Consultant') {
            docpath = 'ManagementConsultant'
        } else if (req.params.type === 'Other Professionals') {
            docpath = 'OtherProfessionals'
        } else {
            docpath = req.params.type
        }
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('BusinessOrServices').doc(docpath).get()
        if (ref.exists) {
            responseMessage(res, 200, "BusinessOrServices fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "BusinessOrServices data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get BusinessOrServices function", error)
    }
}

const saveFreelanceServices = async (req, res) => {
    try {
        let docpath;
        if (req.body.type === 'Freelance Service') {
            docpath = 'FreelanceService'
            db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('FreelanceService').doc(docpath).set(req.body)
            responseMessage(res, 201, "FreelanceServices has been saved sucessfully", null)
        } else {
            return responseMessage(res, 400, "Bad Request", null)
        }

    } catch (error) {
        console.log("error inside save FreelanceServices function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeFreelanceServices = async (req, res) => {
    try {
        let docpath;
        if (req.body.type === 'Freelance Service') {
            docpath = 'FreelanceService'
            db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('FreelanceService').doc(docpath).delete()
            responseMessage(res, 200, "FreelanceServices deleted successfully", null)
        } else {
            return responseMessage(res, 400, "Bad Request", null)
        }
    } catch (error) {
        console.log("error inside get FreelanceServices function", error)
    }
}
const getFreelanceServices = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('FreelanceService').doc('FreelanceService').get()
        if (ref.exists) {
            responseMessage(res, 200, "FreelanceServices fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "FreelanceServices data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get FreelanceServices function", error)
    }
}
const saveProfessionalServices = async (req, res) => {
    try {
        let docpath;
        if (req.body.type === 'Trader/Shop') {
            docpath = 'TraderOrShop'
        } else if (req.body.type === 'Wholesalers/Supplier') {
            docpath = 'WholesalersOrSupplier'
        } else if (req.body.type === 'Engineer/Architect') {
            docpath = 'EngineerOrArchitect'
        } else if (req.body.type === 'Tutor/Trainee/Coach') {
            docpath = 'TutorOrTraineeOrCoach'
        } else if (req.body.type === 'Freelance Service') {
            docpath = 'FreelanceService'
        } else if (req.body.type === 'Management Consultant') {
            docpath = 'ManagementConsultant'
        } else if (req.body.type === 'Other Professionals') {
            docpath = 'OtherProfessionals'
        } else {
            docpath = req.body.type
        }

        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('ProfessionalService').doc('ProfessionalService').set(req.body)
        responseMessage(res, 201, "ProfessionalServices has been saved sucessfully", null)


    } catch (error) {
        console.log("error inside save ProfessionalServices function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeProfessionalServices = async (req, res) => {
    try {
        let docpath;
        if (req.body.type === 'Trader/Shop') {
            docpath = 'TraderOrShop'
        } else if (req.body.type === 'Wholesalers/Supplier') {
            docpath = 'WholesalersOrSupplier'
        } else if (req.body.type === 'Engineer/Architect') {
            docpath = 'EngineerOrArchitect'
        } else if (req.body.type === 'Tutor/Trainee/Coach') {
            docpath = 'TutorOrTraineeOrCoach'
        } else if (req.body.type === 'Freelance Service') {
            docpath = 'FreelanceService'
        } else if (req.body.type === 'Management Consultant') {
            docpath = 'ManagementConsultant'
        } else if (req.body.type === 'Other Professionals') {
            docpath = 'OtherProfessionals'
        } else {
            docpath = req.body.type
        }

        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('ProfessionalService').doc('ProfessionalService').delete()
        responseMessage(res, 200, "ProfessionalServices deleted successfully", null)

    } catch (error) {
        console.log("error inside get ProfessionalServices function", error)
    }
}
const getProfessionalServices = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('ProfessionalService').doc('ProfessionalService').get()
        if (ref.exists) {
            responseMessage(res, 200, "ProfessionalServices fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "ProfessionalServices data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get ProfessionalServices function", error)
    }
}
// const getBusinessOrServices = async (req, res) => {
//     try {
//         if (req.body.type === 'Trader/Shop') {
//             req.body.type = 'TraderOrShop'
//         } else if (req.body.type === 'Wholesalers/Supplier') {
//             req.body.type = 'WholesalersOrSupplier'
//         } else if (req.body.type === 'Engineer/Architect') {
//             req.body.type = 'EngineerOrArchitect'
//         } else if (req.body.type === 'Tutor/Trainee/Coach') {
//             req.body.type = 'TutorOrTraineeOrCoach'
//         }else if (req.body.type === 'Freelance Service') {
//             req.body.type = 'FreelanceService'
//         }else if (req.body.type === 'Management Consultant') {
//             req.body.type = 'ManagementConsultant'
//         }else if (req.body.type === 'Other Professionals') {
//             req.body.type = 'OtherProfessionals'
//         }
//         const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('BusinessOrServices').doc(req.body.type).get()
//         if (ref.exists) {
//             responseMessage(res, 200, "BusinessOrServices fetch successfully", ref.data())
//         } else {
//             responseMessage(res, 200, "BusinessOrServices data does not exist", null)
//         }
//     } catch (error) {
//         console.log("error inside get BusinessOrServices function", error)
//     }
// }

const saveTaxCredit = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxcredit').doc('taxcredit').set(req.body)
        responseMessage(res, 201, "TaxCredit has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save TaxCredit function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getTaxCredit = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxcredit').doc('taxcredit').get()
        if (ref.exists) {
            responseMessage(res, 200, "TaxCredit fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "TaxCredit data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get TaxCredit function", error)
    }
}

const saveTaxDeducted_BankTransaction = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxdeducted').doc('banktransaction').set(req.body)
        responseMessage(res, 201, "TaxDeducted_BankTransaction has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save TaxDeducted_BankTransaction function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeTaxDeducted_BankTransaction = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxdeducted').doc('banktransactions').delete()
        responseMessage(res, 201, "TaxDeducted_BankTransaction has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted TaxDeducted_BankTransaction function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getTaxDeducted_BankTransaction = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxdeducted').doc('banktransactions').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "TaxDeducted_BankTransaction fetch successfully", response)
        } else {
            responseMessage(res, 200, "TaxDeducted_BankTransaction data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get TaxDeducted_BankTransaction function", error)
    }
}

const saveTaxDeducted_Vehicle = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxdeducted').doc('vehicle').set(req.body)
        responseMessage(res, 201, "TaxDeducted_Vehicle has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save TaxDeducted_Vehicle function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeTaxDeducted_Vehicle = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxdeducted').doc('vehicle').delete()
        responseMessage(res, 201, "TaxDeducted_Vehicle has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted TaxDeducted_Vehicle function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getTaxDeducted_Vehicle = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxdeducted').doc('vehicle').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "TaxDeducted_Vehicle fetch successfully", response)
        } else {
            responseMessage(res, 200, "TaxDeducted_Vehicle data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get TaxDeducted_Vehicle function", error)
    }
}

const saveTaxDeducted_Utilities = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxdeducted').doc('utilities').set(req.body)
        responseMessage(res, 201, "TaxDeducted_Utilities has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save TaxDeducted_Utilities function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeTaxDeducted_Utilities = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxdeducted').doc('utilities').delete()
        responseMessage(res, 201, "TaxDeducted_Utilities has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted TaxDeducted_Utilities function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getTaxDeducted_Utilities = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxdeducted').doc('utilities').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "TaxDeducted_Utilities fetch successfully", response)
        } else {
            responseMessage(res, 200, "TaxDeducted_Utilities data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get TaxDeducted_Utilities function", error)
    }
}

const saveTaxDeducted_Others = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('taxdeducted').doc('others').set(req.body)
        responseMessage(res, 201, "TaxDeducted_Others has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save TaxDeducted_Others function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getTaxDeducted_Others = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxdeducted').doc('others').get()
        if (ref.exists) {
            responseMessage(res, 200, "TaxDeducted_Others fetch successfully", ref.data())
        } else {
            responseMessage(res, 200, "TaxDeducted_Others data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get TaxDeducted_Others function", error)
    }
}
const getAllTaxDeducted = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxdeducted').get()
        if (ref.empty) {
            responseMessage(res, 403, "TaxDeducted data does not exist", null)
        }else{
            let response = []
            ref.forEach(doc=>{
                response.push({
                    "identifier": doc.id,
                    "data": doc.data()
                })
            })
            responseMessage(res, 200, "WealthStatement_Property fetch successfully", response)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_Property function", error)
    }
}
const getAllWealthStatement = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').get()
        if (ref.empty) {
            responseMessage(res, 403, "WealthStatement data does not exist", null)
        }else{
            let response = []
            ref.forEach(doc=>{
                response.push({
                    "identifier": doc.id,
                    "data": doc.data()
                })
            })
            responseMessage(res, 200, "WealthStatement fetch successfully", response)
        }
    } catch (error) {
        console.log("error inside get WealthStatement function", error)
    }
}

const saveWealthStatement_Property = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('property').set(req.body)
        responseMessage(res, 201, "WealthStatement_Property has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_Property function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_Property = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('property').collection('property').doc(req.body.recordid).delete()
        responseMessage(res, 201, "WealthStatement_Property has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_Property function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_Property = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('property').get()
        if (ref.exist) {
            // responseMessage(res, 200, "WealthStatement_Property fetch successfully", ref.data().data)
            responseMessage(res, 403, "WealthStatement_Property data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_Property function", error)
    }
}

const saveWealthStatement_Vehicle = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('vehicle').set(req.body)
        responseMessage(res, 201, "WealthStatement_Vehicle has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_Vehicle function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_Vehicle = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('vehicle').delete()
        responseMessage(res, 201, "WealthStatement_Vehicle has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_Vehicle function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_Vehicle = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('vehicle').collection('vehicle').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_Vehicle fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_Vehicle data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_Vehicle function", error)
    }
}

const saveWealthStatement_BankAccount = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('bankaccount').set(req.body)
        responseMessage(res, 201, "WealthStatement_BankAccount has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_BankAccount function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_BankAccount = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('bankaccount').delete()
        responseMessage(res, 201, "WealthStatement_BankAccount has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_BankAccount function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_BankAccount = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('bankaccount').collection('bankaccount').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_BankAccount fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_BankAccount data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_BankAccount function", error)
    }
}

const saveWealthStatement_Insurance = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('insurance').set(req.body)
        responseMessage(res, 201, "WealthStatement_Insurance has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_Insurance function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_Insurance = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('insurance').delete()
        responseMessage(res, 201, "WealthStatement_Insurance has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_Insurance function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_Insurance = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('insurance').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_Insurance fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_Insurance data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_Insurance function", error)
    }
}

const saveWealthStatement_Possession = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('possession').set(req.body)
        responseMessage(res, 201, "WealthStatement_Possession has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_Possession function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_Possession = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('possession').delete()
        responseMessage(res, 201, "WealthStatement_Possession has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_Possession function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_Possession = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('possession').collection('possession').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_Possession fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_Possession data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_Possession function", error)
    }
}

const saveWealthStatement_ForiegnAsset = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('foreignasset').set(req.body)
        responseMessage(res, 201, "WealthStatement_ForiegnAsset has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_ForiegnAsset function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_ForiegnAsset = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('foreignasset').doc(req.body.recordid).delete()
        responseMessage(res, 201, "WealthStatement_ForiegnAsset has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_ForiegnAsset function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_ForiegnAsset = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('foreignasset').collection('foreignasset').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_ForiegnAsset fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_ForiegnAsset data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_ForiegnAsset function", error)
    }
}

const saveWealthStatement_OtherAssets = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('otherasset').set(req.body)
        responseMessage(res, 201, "WealthStatement_OtherAssets has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_OtherAssets function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_OtherAssets = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('otherasset').delete()
        responseMessage(res, 201, "WealthStatement_OtherAssets has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_OtherAssets function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_OtherAssets = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('otherasset').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_OtherAssets fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_OtherAssets data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_OtherAssets function", error)
    }
}

const saveWealthStatement_Cash = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('cash').set(req.body)
        responseMessage(res, 201, "WealthStatement_Cash has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_Cash function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_Cash = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('cash').get()
        if (ref.exists) {
            responseMessage(res, 200, "WealthStatement_Cash fetch successfully", ref.data())
        } else {
            responseMessage(res, 200, "WealthStatement_Cash data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_Cash function", error)
    }
}

const saveWealthStatement_BankLoan = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('bankloan').set(req.body)
        responseMessage(res, 201, "WealthStatement_BankLoan has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_BankLoan function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_BankLoan = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('bankloan').delete()
        responseMessage(res, 201, "WealthStatement_BankLoan has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_BankLoan function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_BankLoan = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('bankloan').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_BankLoan fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_BankLoan data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_BankLoan function", error)
    }
}

const saveWealthStatement_OtherLiabilities = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('otherliabilities').set(req.body)
        responseMessage(res, 201, "WealthStatement_OtherLiabilities has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save WealthStatement_OtherLiabilities function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const removeWealthStatement_OtherLiabilities = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('wealthstatement').doc('otherliabilities').delete()
        responseMessage(res, 201, "WealthStatement_OtherLiabilities has been deleted sucessfully", null)
    } catch (error) {
        console.log("error inside deleted WealthStatement_OtherLiabilities function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getWealthStatement_OtherLiabilities = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').doc('otherliabilities').get()
        if (!ref.empty) {
            let response = [];
            ref.forEach(doc => {
                response.push(doc.data())
            })
            responseMessage(res, 200, "WealthStatement_OtherLiabilities fetch successfully", response)
        } else {
            responseMessage(res, 200, "WealthStatement_OtherLiabilities data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get WealthStatement_OtherLiabilities function", error)
    }
}

const saveExpenses = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('expenses').doc('expenses').set(req.body)
        responseMessage(res, 201, "Expenses has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save Expenses function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getExpenses = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('expenses').doc('expenses').get()
        if (ref.exists) {
            responseMessage(res, 200, "Expenses fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "Expenses data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get Expenses function", error)
    }
}
const saveIncomeSelected = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).set(req.body, { merge: true })
        responseMessage(res, 201, "Incomes has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save Incomes function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getIncomeSelected = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid + '').get()
        if (ref.exists) {
            if(ref.data().incomesselected === undefined)
            responseMessage(res, 403, "Incomes data does not exist", null)
            else
            responseMessage(res, 200, "Incomes fetch successfully", ref.data())
        } else {
            responseMessage(res, 403, "Incomes data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get Incomes function", error)
    }
}
const saveBusinessIncomeSelected = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).set(req.body, { merge: true })
        responseMessage(res, 201, "Business Incomes has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save Business Incomes function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getBusinessIncomeSelected = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid + '').get()
        if (ref.exists) {
            if(ref.data().businessincomesselected === undefined)
            responseMessage(res, 403, "Business Incomes data does not exist", null)
            else
            responseMessage(res, 200, "Business Incomes fetch successfully", ref.data().businessincomesselected)
        } else {
            responseMessage(res, 403, "Business Incomes data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get Business Incomes function", error)
    }
}
const savePersonalInformationYear = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).collection('personalinformation').doc('personalinformation').set(req.body)
        responseMessage(res, 201, "PersonalInformationYear has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save PersonalInformationYear function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getPersonalInformationYear = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid + '').collection('personalinformation').doc('personalinformation').get()
        if (ref.exists) {
            responseMessage(res, 200, "PersonalInformationYear fetch successfully", { ...ref.data(), dateofbirth: ref.data().dateofbirth.toDate() })
        } else {
            responseMessage(res, 403, "PersonalInformationYear data does not exist", null)
        }
    } catch (error) {
        console.log("error inside get PersonalInformationYear function", error)
    }
}
const saveLastWorkingPoint = async (req, res) => {
    try {
        db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(`${req.body.sessionid}`).set(req.body, { merge: true })
        responseMessage(res, 201, "LastWorkingPoint has been saved sucessfully", null)
    } catch (error) {
        console.log("error inside save LastWorkingPoint function for userid " + req.user.userkey + " and data -> " + JSON.stringify(req.body), error)
    }
}
const getLastWorkingPoint = async (req, res) => {
    try {
        const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").get()
        if (ref.empty) {
            responseMessage(res, 403, "LastWorkingPoints data does not exist", null)
        } else {
            let response=[]
            ref.forEach(doc=>{
                response.push({
                    sessionid: doc.data().sessionid.toString(),
                    lastworkingpoint:  doc.data().lastworkingpoint,
                    lastpointname: doc.data().lastpointname
                })
            })
            responseMessage(res, 200, "LastWorkingPoints fetch successfully", response)
        }
    } catch (error) {
        console.log("error inside get LastWorkingPoints function", error)
    }
}

module.exports = {
    checkSession,
    saveIncomeInformationLimiter,
    saveSalary,
    getSalary,
    savePension,
    getPension,
    saveAgriculture,
    getAgriculture,
    savePropertyRentReceived,
    getPropertyRentReceived,
    saveGainOnSaleOfProperty,
    getGainOnSaleOfProperty,
    saveProfitOnSaving_BankDeposit,
    // updateProfitOnSaving_BankDeposit,
    removeProfitOnSaving_BankDeposit,
    getProfitOnSaving_BankDeposit,
    saveProfitOnSaving_GovtScheme,
    // updateProfitOnSaving_GovtScheme,
    removeProfitOnSaving_GovtScheme,
    getProfitOnSaving_GovtScheme,
    saveProfitOnSaving_behbood,
    getProfitOnSaving_behbood,
    saveProfitOnSaving_PensionBenefit,
    getProfitOnSaving_PensionBenefit,
    saveOtherIncome,
    // updateOtherIncome,
    removeOtherIncome,
    getOtherIncome,
    saveCommission,
    getCommission,
    saveAOP,
    // updateAOP
    removeAOP,
    getAOP,
    saveDividend,
    getDividend,
    saveCapitalGain,
    getCapitalGain,
    saveBusinessOrServices,
    removeBusinessOrServices,
    getBusinessOrServices,
    saveFreelanceServices,
    removeFreelanceServices,
    getFreelanceServices,
    saveProfessionalServices,
    removeProfessionalServices,
    getProfessionalServices,
    saveTaxCredit,
    getTaxCredit,
    saveTaxDeducted_BankTransaction,
    removeTaxDeducted_BankTransaction,
    getTaxDeducted_BankTransaction,
    saveTaxDeducted_Vehicle,
    removeTaxDeducted_Vehicle,
    getTaxDeducted_Vehicle,
    saveTaxDeducted_Utilities,
    removeTaxDeducted_Utilities,
    getTaxDeducted_Utilities,
    saveTaxDeducted_Others,
    getTaxDeducted_Others,
    getAllWealthStatement,
    saveWealthStatement_Property,
    removeWealthStatement_Property,
    getWealthStatement_Property,
    saveWealthStatement_Vehicle,
    removeWealthStatement_Vehicle,
    getWealthStatement_Vehicle,
    saveWealthStatement_BankAccount,
    removeWealthStatement_BankAccount,
    getWealthStatement_BankAccount,
    saveWealthStatement_Insurance,
    removeWealthStatement_Insurance,
    getWealthStatement_Insurance,
    saveWealthStatement_Possession,
    removeWealthStatement_Possession,
    getWealthStatement_Possession,
    saveWealthStatement_ForiegnAsset,
    removeWealthStatement_ForiegnAsset,
    getWealthStatement_ForiegnAsset,
    saveWealthStatement_OtherAssets,
    removeWealthStatement_OtherAssets,
    getWealthStatement_OtherAssets,
    saveWealthStatement_Cash,
    getWealthStatement_Cash,
    saveWealthStatement_BankLoan,
    removeWealthStatement_BankLoan,
    getWealthStatement_BankLoan,
    saveWealthStatement_OtherLiabilities,
    removeWealthStatement_OtherLiabilities,
    getWealthStatement_OtherLiabilities,
    saveExpenses,
    getExpenses,
    saveIncomeSelected,
    getIncomeSelected,
    saveBusinessIncomeSelected,
    getBusinessIncomeSelected,
    savePersonalInformationYear,
    getPersonalInformationYear,
    saveLastWorkingPoint,
    getLastWorkingPoint,
    getAllTaxDeducted


}