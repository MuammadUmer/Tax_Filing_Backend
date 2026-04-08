var admin = require("firebase-admin");
var db = admin.firestore();
const config = require('../configs/config');
const { responseMessage } = require("../model/responsemessage");


exports.getAllIncomesForOutput = async (req, res) => {
    const ref = await db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).get()
    if (ref.exists) {
        if (ref.data().incomesselected === undefined)
            responseMessage(res, 403, "Incomes data does not exist", null)
        else {
            const incomesselected = ref.data().incomesselected
            const queries = []
            let count = 0
            let IncomesMapping = {

            }
            IncomesMapping.personalinformation = count
            queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid + '').collection('personalinformation').doc('personalinformation').get())
            count++
            incomesselected.forEach(doc => {
                if (doc === 'agriculture') {
                    IncomesMapping.agriculture = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('agriculture').doc('agriculture').get())
                }
                if (doc === 'businessincomes') {
                    IncomesMapping.businessincomes = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('BusinessOrServices').get())
                }
                if (doc === 'commission') {
                    IncomesMapping.commission = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('commission').doc('commission').get())
                }
                if (doc === 'dividendandcapitalgain') {
                    IncomesMapping.dividendandcapitalgain = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('dividendandcapitalgain').get())
                }
                if (doc === 'freelanceservices') {
                    IncomesMapping.freelanceservices = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('FreelanceService').doc('FreelanceService').get())
                }
                if (doc === 'otherincomes') {
                    IncomesMapping.otherincome = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('otherincome').doc('otherincome').get())
                }
                if (doc === 'pension') {
                    IncomesMapping.pension = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('pension').doc('pension').get())
                }
                if (doc === 'professionalservices') {
                    IncomesMapping.professionalservices = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('ProfessionalService').doc('ProfessionalService').get())
                }
                if (doc === 'profitonsaving') {
                    IncomesMapping.profitonsaving = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('profitonsaving').get())
                }
                if (doc === 'property') {
                    IncomesMapping.property = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('property').get())
                }
                if (doc === 'sharesofpartnership') {
                    IncomesMapping.sharesofpartnership = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('aop').doc('aop').get())
                }
                if (doc === 'salary') {
                    IncomesMapping.salary = count
                    queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('salary').doc('salary').get())
                }
                count++;
            })
            IncomesMapping.wealthstatement = count
            queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('wealthstatement').get())
            count++;
            IncomesMapping.taxcredit = count
            queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxcredit').doc('taxcredit').get())
            count++;
            IncomesMapping.expenses = count
            queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('expenses').doc('expenses').get())
            count++;
            IncomesMapping.taxdeducted = count
            queries.push(db.collection('userdata' + config.environment).doc(req.user.userkey).collection("session").doc(req.params.sessionid).collection('taxdeducted').get())


            console.log(IncomesMapping)
            Promise.all(queries).then(values => {
                let finalData = {}
                if (values[IncomesMapping.salary].exists) {
                    if (values[IncomesMapping.salary].data().vehicleProvidedDate === undefined) {
                        finalData['salary'] = values[IncomesMapping.salary].data()
                    } else {
                        finalData['salary'] = { ...values[IncomesMapping.salary].data(), vehicleProvidedDate: new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString() }
                    }
                }

                if (values[IncomesMapping.agriculture].exists) {
                    finalData['agriculture'] = values[IncomesMapping.agriculture].data()
                }

                if (values[IncomesMapping.pension].exists) {
                    finalData['pension'] = values[IncomesMapping.pension].data()
                }

                if (!values[IncomesMapping.property].empty) {
                    let data = {}
                    values[IncomesMapping.property].forEach(doc => {
                        if (doc.id === "gainonsales") {
                            data = { ...data, ...doc.data() }
                        }
                        if (doc.id === "rentreceived") {
                            data = { ...data, ...doc.data() }
                        }
                    })
                    finalData['property'] = data
                }

                if (!values[IncomesMapping.profitonsaving].empty) {
                    let data = {}
                    values[IncomesMapping.profitonsaving].forEach(doc => {
                        if (doc.id === "bankdeposite") {
                            data.bankDepositData = doc.data().bankDepositData
                        }
                        if (doc.id === "govtscheme") {
                            data.govtscheme = doc.data().govtSchemeData
                        }
                        if (doc.id === "behbood") {
                            data.behbood = doc.data().behboodincome
                        }
                        if (doc.id === "pensionbenefit") {
                            data.pensionbenefit = doc.data().pensionerincome
                        }
                    })
                    console.log(data)
                    finalData['profitonsaving'] = data
                }

                if (values[IncomesMapping.otherincome].exists) {
                    finalData['otherincome'] = values[IncomesMapping.otherincome].data().otherincomes
                }

                if (values[IncomesMapping.commission].exists) {
                    finalData['commission'] = values[IncomesMapping.commission].data()
                }

                if (values[IncomesMapping.sharesofpartnership].exists) {
                    finalData['sharesofpartnership'] = values[IncomesMapping.sharesofpartnership].data().aop
                }

                if (!values[IncomesMapping.dividendandcapitalgain].empty) {
                    let data = {}
                    values[IncomesMapping.dividendandcapitalgain].forEach(doc => {
                        console.log("doc.id", doc.id)
                        if (doc.id === "capitalgain") {
                            data.capitalgain = doc.data()
                        }
                        if (doc.id === "dividend") {
                            data.dividend = doc.data()
                        }
                        data.session = doc.data().sessionid
                    })
                    finalData['dividendandcapitalgain'] = data
                }

                if (!values[IncomesMapping.businessincomes].empty) {
                    let busdata = []
                    values[IncomesMapping.businessincomes].forEach(doc => {
                        let data = doc.data()
                        data.documentId = doc.id
                        busdata.push(data)
                    })
                    finalData['businessincomes'] = busdata
                }

                if (values[IncomesMapping.freelanceservices].exists) {
                    finalData['freelanceservices'] = values[IncomesMapping.freelanceservices].data()
                }

                if (values[IncomesMapping.professionalservices].exists) {
                    finalData['professionalservices'] = values[IncomesMapping.professionalservices].data()
                }
                if (values[IncomesMapping.taxcredit].exists) {
                    finalData['taxcredit'] = values[IncomesMapping.taxcredit].data()
                }
                if (values[IncomesMapping.expenses].exists) {
                    finalData['expenses'] = values[IncomesMapping.expenses].data()
                }
                if (!values[IncomesMapping.wealthstatement].empty) {
                    let data = {}
                    values[IncomesMapping.wealthstatement].forEach(doc => {
                        data[doc.id] = doc.data()
                    })
                    finalData['wealthstatement'] = data
                }
                if (!values[IncomesMapping.taxdeducted].empty) {
                    let data = {}
                    values[IncomesMapping.taxdeducted].forEach(doc => {
                        data[doc.id] = doc.data()
                    })
                    finalData['taxdeducted'] = data
                }
                if (values[IncomesMapping.personalinformation].exists) {
                    finalData['personalinformation'] = { ...values[IncomesMapping.personalinformation].data(), dateofbirth: values[IncomesMapping.personalinformation].data().dateofbirth.toDate() }
                }
                responseMessage(res, 200, "Incomes Data Returned Successfully", finalData)
            })
        }
    }

}