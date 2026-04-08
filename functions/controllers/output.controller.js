var admin = require("firebase-admin");
var db = admin.firestore();
const readXlsxFile = require('read-excel-file/node')
const reader = require('xlsx')
const responseMessage = require("../model/responsemessage").responseMessage
const fs = require('fs')
const config = require('../configs/config')
const outputModels = require('../model/OutputModel')
const ExcelJS = require('exceljs');

exports.generateExcel = async (req, res) => {
    // readXlsxFile(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/ReturnData.xlsx`).then((rows) => {
    // const workbook = new ExcelJS.Workbook();
    // await workbook.xlsx.readFile(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/ReturnData.xlsx`);
    // // workbook.
    // const ref = []
    // // let theme = workbook.
    // // console.log(workbook.xlsx.)
    // // console.log(workbook)
    // workbook.eachSheet(file => {
    //     console.log(file.id)
    //     file.eachRow(doc2 => {
    //         // console.log(doc2)
    //         ref.push(doc2.values)
    //     })
    //     // workbook.removeWorksheet(file.id)
    // })
    // // workbook.getWorksheet("").

    // workbook.addWorksheet("New WorkSheet").addRows(ref)

    // workbook.xlsx.writeFile(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/Test.xlsx`)

    // responseMessage(res, 200, "Data", ref)
    readXlsxFile(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/Summary.xlsx`).then((rows) => {
        // `rows` is an array of rows
        // each row being an array of cells.
        console.log(rows)
        const response = []
        for (let i = 0; i < rows.length; i++) {
            response.push(rows[i])
        }
        responseMessage(res, 403, "Business Excel Sheet", response)
    })
}
// exports.generateExcel = async (req, res) => {
//     // readXlsxFile(fs.createReadStream(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/ReturnData.xlsx`)).then((rows) => {
//     //     // `rows` is an array of rows
//     //     // each row being an array of cells.
//     //     console.log(rows)
//     // })
//     // responseMessage(res, 403, "Business Incomes data does not exist", null)
// }
// exports.generateExcel = async (req, res) => {

//     const file = reader.readFile(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/ReturnData.xlsx`, { cellStyles: true })

//     let data = []

//     const sheets = file.SheetNames

//     for (let i = 0; i < sheets.length; i++) {
//         const temp = reader.utils.sheet_to_json(
//             file.Sheets[file.SheetNames[i]])
//         temp.forEach((res) => {
//             data.push(res)
//         })
//     }
//     // reader.utils.aoa_to_sheet
//     // Printing data
//     responseMessage(res, 200, "Business Incomes data does not exist", data)
// }

exports.generateNewExcel = async (req, res) => {

    const file = reader.utils.book_new()

    let data = req.body.data

    const ws = reader.utils.aoa_to_sheet(data)

    reader.utils.book_append_sheet(file, ws, "Sheet1")

    // Writing to our file
    reader.writeFile(file, 'C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/ReturnDataNew.xlsx')
    // Printing data
    responseMessage(res, 200, "Business Incomes data does not exist", data)
}

exports.getAllIncomesForOutput = async (req, res) => {
    const ref = await db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid + '').get()
    if (ref.exists) {
        if (ref.data().incomesselected === undefined)
            responseMessage(res, 403, "Incomes data does not exist", null)
        else {
            const incomesselected = ref.data().incomesselected
            // const businessincomes = ref.data().businessincomesselected
            const queries = []
            let count = 0
            let IncomesMapping = {}
            incomesselected.forEach(doc => {
                if (doc === 'agriculture') {
                    IncomesMapping.agriculture = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('agriculture').doc('agriculture').get())
                }
                if (doc === 'businessincomes') {
                    IncomesMapping.businessincomes = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('BusinessOrServices').get())
                }
                if (doc === 'commission') {
                    IncomesMapping.commission = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('commission').doc('commission').get())
                }
                if (doc === 'dividendandcapitalgain') {
                    IncomesMapping.dividendandcapitalgain = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('dividendandcapitalgain').get())
                }
                if (doc === 'freelanceservices') {
                    IncomesMapping.freelanceservices = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('FreelanceService').doc('FreelanceService').get())
                }
                if (doc === 'otherincomes') {
                    IncomesMapping.otherincome = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('otherincome').doc('otherincome').get())
                }
                if (doc === 'pension') {
                    IncomesMapping.pension = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('pension').doc('pension').get())
                }
                if (doc === 'professionalservices') {
                    IncomesMapping.professionalservices = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('ProfessionalService').doc('ProfessionalService').get())
                }
                if (doc === 'profitonsaving') {
                    IncomesMapping.profitonsaving = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('profitonsaving').get())
                }
                if (doc === 'property') {
                    IncomesMapping.property = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('property').get())
                }
                if (doc === 'sharesofpartnership') {
                    IncomesMapping.sharesofpartnership = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('aop').doc('aop').get())
                }
                if (doc === 'salary') {
                    IncomesMapping.salary = count
                    queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('salary').doc('salary').get())
                }
                count++;
            })
            IncomesMapping.wealthstatement = count
            queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('wealthstatement').get())
            count++;
            IncomesMapping.taxcredit = count
            queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('taxcredit').doc('taxcredit').get())
            count++;
            IncomesMapping.expenses = count
            queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('expenses').doc('expenses').get())
            count++;
            IncomesMapping.taxdeducted = count
            queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('taxdeducted').get())
            console.log(IncomesMapping)

            Promise.all(queries).then(values => {
                const workbook = new ExcelJS.Workbook();
                const allincomesworksheet = workbook.addWorksheet("All Incomes");
                let row = allincomesworksheet.addRow([
                    "All Incomes",
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null
                ])
                addStyleToRow(row, 1, 8, '00B050', 15)
                allincomesworksheet.getColumn('A').width = 22
                allincomesworksheet.getColumn('B').width = 28
                allincomesworksheet.getColumn('C').width = 1.22
                allincomesworksheet.getColumn('D').width = 1.22
                allincomesworksheet.getColumn('E').width = 83
                allincomesworksheet.getColumn('F').width = 17
                allincomesworksheet.getColumn('G').width = 20
                allincomesworksheet.getColumn('H').width = 20
                allincomesworksheet.getColumn('E').alignment = { vertical: 'middle', horizontal: 'left' };
                let finalDataUnsorted = []
                let finalData = []
                if (values[IncomesMapping.salary].exists) {
                    if (values[IncomesMapping.salary].data().vehicleProvidedDate === undefined) {
                        outputModels.getSalaryOutput(allincomesworksheet, values[IncomesMapping.salary].data())
                    } else {
                        outputModels.getSalaryOutput(allincomesworksheet, { ...values[IncomesMapping.salary].data(), vehicleProvidedDate: new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString() })
                    }
                }

                if (!values[IncomesMapping.businessincomes].empty) {
                    let numbering = 1
                    values[IncomesMapping.businessincomes].forEach(doc => {
                        outputModels.getBusinessOrProfessionalServicesOutput(allincomesworksheet, doc.data(), "Business,Self Employed", numbering)
                        numbering++;
                    })
                }

                if (values[IncomesMapping.freelanceservices].exists) {
                    outputModels.getBusinessOrProfessionalServicesOutput(allincomesworksheet, values[IncomesMapping.freelanceservices].data(), "Freelance Service", 0)
                }

                if (values[IncomesMapping.professionalservices].exists) {
                    outputModels.getBusinessOrProfessionalServicesOutput(allincomesworksheet, values[IncomesMapping.professionalservices].data(), "Professional Services", 0)
                }

                if (values[IncomesMapping.pension].exists) {
                    outputModels.getPensionOutput(allincomesworksheet, values[IncomesMapping.pension].data())
                }

                if (values[IncomesMapping.agriculture].exists) {
                    outputModels.getAgricultureOutput(allincomesworksheet, values[IncomesMapping.agriculture].data())
                }

                if (values[IncomesMapping.commission].exists) {
                    outputModels.getCommissionOutput(allincomesworksheet, values[IncomesMapping.commission].data())
                }

                if (values[IncomesMapping.sharesofpartnership].exists) {
                    outputModels.getAOPOutput(allincomesworksheet, values[IncomesMapping.sharesofpartnership].data().aop)
                }

                if (!values[IncomesMapping.property].empty) {
                    let data = {}
                    values[IncomesMapping.property].forEach(doc => {
                        data = { ...data, ...doc.data() }
                    })
                    outputModels.getPropertyOutput(allincomesworksheet, data)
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
                    outputModels.getProfitOnSavingOutput(allincomesworksheet, data)
                }

                if (!values[IncomesMapping.dividendandcapitalgain].empty) {
                    let data = {}
                    values[IncomesMapping.dividendandcapitalgain].forEach(doc => {
                        data[doc.id] = doc.data()
                        data.session = doc.data().sessionid
                    })
                    outputModels.getDividendOrCapitalGainOutput(allincomesworksheet, data)
                }

                if (values[IncomesMapping.otherincome].exists) {
                    outputModels.getOtherIncomeOutput(allincomesworksheet, values[IncomesMapping.otherincome].data().otherincomes)
                }

                finalDataUnsorted.forEach(doc => {
                    finalData.push(...doc)
                })
                allincomesworksheet.addRows(finalData)

                if (values[IncomesMapping.taxcredit].exists) {
                    outputModels.getTaxCreditOutput(workbook, values[IncomesMapping.taxcredit].data())
                }

                if (!values[IncomesMapping.taxdeducted].empty) {
                    let data = {}
                    values[IncomesMapping.taxdeducted].forEach(doc => {
                        data[doc.id] = doc.data()
                    })
                    outputModels.getTaxDeductedOutput(workbook, data)
                }

                if (!values[IncomesMapping.wealthstatement].empty) {
                    let data = {}
                    values[IncomesMapping.wealthstatement].forEach(doc => {
                        data[doc.id] = doc.data()
                    })
                    outputModels.getWealthStatementOutput(workbook, data)
                }

                if (values[IncomesMapping.expenses].exists) {
                    outputModels.getExpenseOutput(workbook, values[IncomesMapping.expenses].data())
                }


                // workbook.xlsx.writeFile(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/FinalTest.xlsx`)

                // responseMessage(res, 200, "File Generated Successfully", workbook)
                res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
                res.setHeader("Content-Disposition", "attachment; filename=" + `MuhammadUmerReport${req.params.sessionid}.xlsx`);
                workbook.xlsx.write(res)
                    .then(function () {
                        res.end();
                    });


            })
        }
    }

}
const addStyleToRow = (row, start, end, bgcolor, size) => {
    for (start; start <= end; start++) {
        row.getCell(start).style = { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: bgcolor }, fgColor: { argb: bgcolor } }, font: { name: 'Calibri', color: { argb: '000000' }, bold: true, size } }
    }
}
// exports.getAllIncomesForOutput = async (req, res) => {
//     const ref = await db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid + '').get()
//     if (ref.exists) {
//         if (ref.data().incomesselected === undefined)
//             responseMessage(res, 403, "Incomes data does not exist", null)
//         else {
//             const incomesselected = ref.data().incomesselected
//             const businessincomes = ref.data().businessincomesselected
//             const queries = []
//             let count = 0
//             let IncomesMapping = {

//             }
//             // "agriculture"
//             // "businessincomes"
//             // "commission"
//             // "dividendandcapitalgain"
//             // "freelanceservices"
//             // "otherincomes"
//             // "pension"
//             // "professionalservices"
//             // "profitonsaving"
//             // "property"
//             // "salary"
//             // "sharesofpartnership"
//             incomesselected.forEach(doc => {
//                 if (doc === 'agriculture') {
//                     IncomesMapping.agriculture = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('agriculture').doc('agriculture').get())
//                 }
//                 if (doc === 'businessincomes') {
//                     IncomesMapping.businessincomes = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('BusinessOrServices').get())
//                 }
//                 if (doc === 'commission') {
//                     IncomesMapping.commission = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('commission').doc('commission').get())
//                 }
//                 if (doc === 'dividendandcapitalgain') {
//                     IncomesMapping.dividendandcapitalgain = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('dividendandcapitalgain').get())
//                 }
//                 if (doc === 'freelanceservices') {
//                     IncomesMapping.freelanceservices = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('FreelanceService').doc('FreelanceService').get())
//                 }
//                 if (doc === 'otherincomes') {
//                     IncomesMapping.otherincome = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('otherincome').doc('otherincome').get())
//                 }
//                 if (doc === 'pension') {
//                     IncomesMapping.pension = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('pension').doc('pension').get())
//                 }
//                 if (doc === 'professionalservices') {
//                     IncomesMapping.professionalservices = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('ProfessionalService').doc('ProfessionalService').get())
//                 }
//                 if (doc === 'profitonsaving') {
//                     IncomesMapping.profitonsaving = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('profitonsaving').get())
//                 }
//                 if (doc === 'property') {
//                     IncomesMapping.property = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('property').get())
//                 }
//                 if (doc === 'sharesofpartnership') {
//                     IncomesMapping.sharesofpartnership = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('aop').doc('aop').get())
//                 }
//                 if (doc === 'salary') {
//                     IncomesMapping.salary = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('salary').doc('salary').get())
//                 }
//                 count++;
//             })
//             console.log(IncomesMapping)
//             Promise.all(queries).then(values => {
//                 let finalDataUnsorted = [[[
//                     null,
//                     null,
//                     "All Incomes",
//                     null,
//                     null,
//                     null,
//                     null
//                 ]],]
//                 let finalData = []
//                 if (values[IncomesMapping.salary].exists) {
//                     if (values[IncomesMapping.salary].data().vehicleProvidedDate === undefined) {
//                         console.log("date", new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString())
//                         let data = outputModels.getSalaryOutput(values[IncomesMapping.salary].data())
//                         finalDataUnsorted = [...finalDataUnsorted, data]
//                     } else {
//                         console.log("date 11", new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString())
//                         let data = outputModels.getSalaryOutput({ ...values[IncomesMapping.salary].data(), vehicleProvidedDate: new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString() })
//                         finalDataUnsorted = [...finalDataUnsorted, data]
//                     }
//                 }

//                 if (values[IncomesMapping.agriculture].exists) {
//                     let data = outputModels.getAgricultureOutput(values[IncomesMapping.agriculture].data())
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, data]
//                 }

//                 if (values[IncomesMapping.pension].exists) {
//                     let data = outputModels.getPensionOutput(values[IncomesMapping.pension].data())
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, data]
//                 }

//                 if (!values[IncomesMapping.property].empty) {
//                     let data = {}
//                     values[IncomesMapping.property].forEach(doc => {
//                         if (doc.id === "gainonsales") {
//                             data = { ...data, ...doc.data() }
//                         }
//                         if (doc.id === "rentreceived") {
//                             data = { ...data, ...doc.data() }
//                         }
//                     })
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getPropertyOutput(data)]
//                 }

//                 if (!values[IncomesMapping.profitonsaving].empty) {
//                     let data = {}
//                     values[IncomesMapping.profitonsaving].forEach(doc => {
//                         if (doc.id === "bankdeposite") {
//                             data.bankDepositData = doc.data().bankDepositData
//                         }
//                         if (doc.id === "govtscheme") {
//                             data.govtscheme = doc.data().govtSchemeData
//                         }
//                         if (doc.id === "behbood") {
//                             data.behbood = doc.data().behboodincome
//                         }
//                         if (doc.id === "pensionbenefit") {
//                             data.pensionbenefit = doc.data().pensionerincome
//                         }
//                     })
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getProfitOnSavingOutput(data)]
//                 }

//                 if (values[IncomesMapping.otherincome].exists) {
//                     let data = values[IncomesMapping.otherincome].data().otherincomes
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getOtherIncomeOutput(data)]
//                 }

//                 if (values[IncomesMapping.commission].exists) {
//                     let data = values[IncomesMapping.commission].data()
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getCommissionOutput(data)]
//                 }

//                 if (values[IncomesMapping.sharesofpartnership].exists) {
//                     let data = values[IncomesMapping.sharesofpartnership].data().aop
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getAOPOutput(data)]
//                 }

//                 if (!values[IncomesMapping.dividendandcapitalgain].empty) {
//                     let data = {}
//                     values[IncomesMapping.dividendandcapitalgain].forEach(doc => {
//                         console.log("doc.id", doc.id)
//                         if (doc.id === "capitalgain") {
//                             data.capitalgain = doc.data()
//                         }
//                         if (doc.id === "dividend") {
//                             data.dividend = doc.data()
//                         }
//                         data.session = doc.data().sessionid
//                     })
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getDividendOrCapitalGainOutput(data)]
//                 }

//                 if (!values[IncomesMapping.businessincomes].empty) {
//                     let numbering = 1
//                     values[IncomesMapping.businessincomes].forEach(doc => {
//                         let data = doc.data()
//                         data.documentId = doc.id
//                         console.log(data)
//                         finalDataUnsorted = [...finalDataUnsorted, outputModels.getBusinessOrProfessionalServicesOutput(data, "Business,Self Employed", numbering)]
//                         numbering++;
//                     })
//                 }

//                 if (values[IncomesMapping.freelanceservices].exists) {
//                     let data = {}
//                     data = values[IncomesMapping.freelanceservices].data()
//                     data.documentId = values[IncomesMapping.freelanceservices].id
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getBusinessOrProfessionalServicesOutput(data, "Freelance Service")]
//                 }

//                 if (values[IncomesMapping.professionalservices].exists) {
//                     let data = values[IncomesMapping.professionalservices].data()
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getBusinessOrProfessionalServicesOutput(data, "Professional Services", 3)]
//                 }


//                 // console.log(finalData)
//                 // console.log(finalDataUnsorted)
//                 finalDataUnsorted.forEach(doc => {
//                     finalData.push(...doc)
//                 })
//                 const workbook = new ExcelJS.Workbook();
//                 const allincomesworksheet = workbook.addWorksheet("All Incomes");
//                 // allincomesworksheet.addConditionalFormatting({
//                 //     ref: 'A1:E7',
//                 //     rules: [
//                 //       {
//                 //         type: 'expression',
//                 //         formulae: ['MOD(ROW()+COLUMN(),2)=0'],
//                 //         style: {fill: {type: 'pattern', pattern: 'solid', bgColor: {argb: 'FF00FF00'}}},
//                 //       }
//                 //     ]
//                 //   })
//                 allincomesworksheet.getColumn('A').width = 5
//                 allincomesworksheet.getColumn('B').width = 20
//                 allincomesworksheet.getColumn('C').width = 85
//                 allincomesworksheet.getColumn('D').width = 25
//                 allincomesworksheet.getColumn('E').width = 15
//                 allincomesworksheet.getColumn('F').width = 12

//                 allincomesworksheet.getColumn('C').alignment = { vertical: 'middle', horizontal: 'right' };

//                 addConditionalStatementsToExcel(allincomesworksheet)


//                 // allincomesworksheet.addConditionalFormatting({
//                 //     ref: 'A:G',
//                 //     rules: [
//                 //         {
//                 //             type: 'containsText',
//                 //             operator: 'containsText',
//                 //             text: "All Incomes",
//                 //             style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'A9A9A9' } }, font: {size: 15} },
//                 //         }
//                 //     ]
//                 // })
//                 allincomesworksheet.addRows(finalData)

//                 // Writing to our file
//                 workbook.xlsx.writeFile(`C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/FinalTest.xlsx`)
//                 // Printing data
//                 responseMessage(res, 200, "File Generated Successfully", null)

//             })
//         }
//     }

// }

function addConditionalStatementsToExcel(workbook) {
    workbook.addConditionalFormatting({
        ref: 'A:G',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "All Incomes",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: '000000' }, fgColor: { argb: 'FFFFFF' } }, font: { name: 'Arial Black', color: { argb: 'FFFFFF' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'centerContinuous' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:G',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Revenue",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'A9A9A9' }, fgColor: { argb: 'FFFFFF' } }, font: { name: 'Arial Black', color: { argb: '000000' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'right' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'C:G',
        rules: [{
            type: 'cellIs',
            operator: 'between',
            formulae: [0, 9999999999999999999999999999999999999],
            style: { alignment: { vertical: 'middle', horizontal: 'center' } },
            priority: 1,
        }],
    });
    workbook.addConditionalFormatting({
        ref: 'A:G',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Tax Deducted",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'A9A9A9' }, fgColor: { argb: 'FFFFFF' } }, font: { name: 'Arial Black', color: { argb: '000000' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'right' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:G',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Tax Rate",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'A9A9A9' }, fgColor: { argb: 'FFFFFF' } }, font: { name: 'Arial Black', color: { argb: '000000' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'right' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:G',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Expense",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'A9A9A9' }, fgColor: { argb: 'FFFFFF' } }, font: { name: 'Arial Black', color: { argb: '000000' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'right' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:G',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Other adjustable taxes",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'A9A9A9' }, fgColor: { argb: 'FFFFFF' } }, font: { name: 'Arial Black', color: { argb: '000000' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'right' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:G',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Balance Sheet",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'A9A9A9' }, fgColor: { argb: 'FFFFFF' } }, font: { name: 'Arial Black', color: { argb: '000000' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'right' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:C',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Manufacturers",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: '4E4E4E' } }, font: { name: 'Arial Black', color: { argb: 'FFFFFF' }, bold: true, size: 13 }, alignment: { vertical: 'middle', horizontal: 'centerContinuous' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:C',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Dealers",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: '4E4E4E' } }, font: { name: 'Arial Black', color: { argb: 'FFFFFF' }, bold: true, size: 13 }, alignment: { vertical: 'middle', horizontal: 'centerContinuous' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:C',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Business,Self Employed",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: '00000' } }, font: { name: 'Arial Black', color: { argb: 'FFFFFF' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'centerContinuous' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:C',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Professional Services",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: '00000' } }, font: { name: 'Arial Black', color: { argb: 'FFFFFF' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'centerContinuous' } },
            }
        ]
    })
    workbook.addConditionalFormatting({
        ref: 'A:C',
        rules: [
            {
                type: 'containsText',
                operator: 'containsText',
                text: "Trader/Shop, Dealers, Wholesalers/Supplier, Manufacturers, Imports, Exports",
                style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: '00000' } }, font: { name: 'Arial Black', color: { argb: 'FFFFFF' }, bold: true }, alignment: { vertical: 'middle', horizontal: 'centerContinuous' } },
            }
        ]
    })
}

// exports.getAllIncomesForOutput = async (req, res) => {
//     const ref = await db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid + '').get()
//     if (ref.exists) {
//         if (ref.data().incomesselected === undefined)
//             responseMessage(res, 403, "Incomes data does not exist", null)
//         else {
//             const incomesselected = ref.data().incomesselected
//             const businessincomes = ref.data().businessincomesselected
//             const queries = []
//             let count = 0
//             let IncomesMapping = {

//             }
//             // "agriculture"
//             // "businessincomes"
//             // "commission"
//             // "dividendandcapitalgain"
//             // "freelanceservices"
//             // "otherincomes"
//             // "pension"
//             // "professionalservices"
//             // "profitonsaving"
//             // "property"
//             // "salary"
//             // "sharesofpartnership"
//             incomesselected.forEach(doc => {
//                 // if (doc === 'agriculture') {
//                 //     IncomesMapping.agriculture = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('agriculture').doc('agriculture').get())
//                 // }
//                 // if (doc === 'businessincomes') {
//                 //     IncomesMapping.businessincomes = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('BusinessOrServices').get())
//                 // }
//                 // if (doc === 'commission') {
//                 //     IncomesMapping.commission = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('commission').doc('commission').get())
//                 // }
//                 // if (doc === 'dividendandcapitalgain') {
//                 //     IncomesMapping.dividendandcapitalgain = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('dividendandcapitalgain').get())
//                 // }
//                 if (doc === 'freelanceservices') {
//                     IncomesMapping.freelanceservices = count
//                     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('FreelanceService').doc('FreelanceService').get())
//                 }
//                 // if (doc === 'otherincomes') {
//                 //     IncomesMapping.otherincome = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('otherincome').doc('otherincome').get())
//                 // }
//                 // if (doc === 'pension') {
//                 //     IncomesMapping.pension = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('pension').doc('pension').get())
//                 // }
//                 // if (doc === 'professionalservices') {
//                 //     IncomesMapping.professionalservices = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('ProfessionalService').doc('ProfessionalService').get())
//                 // }
//                 // if (doc === 'profitonsaving') {
//                 //     IncomesMapping.profitonsaving = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('profitonsaving').get())
//                 // }
//                 // if (doc === 'property') {
//                 //     IncomesMapping.property = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('property').get())
//                 // }
//                 // if (doc === 'sharesofpartnership') {
//                 //     IncomesMapping.sharesofpartnership = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('aop').doc('aop').get())
//                 // }
//                 // if (doc === 'salary') {
//                 //     IncomesMapping.salary = count
//                 //     queries.push(db.collection('userdata' + config.environment).doc("aN1PKFdhF6Oobx2slrjWJ67BRiv2").collection("session").doc(req.params.sessionid).collection('salary').doc('salary').get())
//                 // }
//                 // count++;
//             })
//             console.log(IncomesMapping)
//             Promise.all(queries).then(values => {
//                 let finalDataUnsorted = [[[
//                     null,
//                     null,
//                     "All Incomes",
//                     null,
//                     null,
//                     null,
//                     null
//                 ]],]
//                 let finalData = []
//                 // if (values[IncomesMapping.salary].exists) {
//                 //     if (values[IncomesMapping.salary].data().vehicleProvidedDate === undefined) {
//                 //         console.log("date", new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString())
//                 //         let data = outputModels.getSalaryOutput(values[IncomesMapping.salary].data())
//                 //         finalDataUnsorted = [...finalDataUnsorted, data]
//                 //     } else {
//                 //         console.log("date 11", new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString())
//                 //         let data = outputModels.getSalaryOutput({ ...values[IncomesMapping.salary].data(), vehicleProvidedDate: new Date(values[IncomesMapping.salary].data().vehicleProvidedDate.toDate()).toDateString() })
//                 //         finalDataUnsorted = [...finalDataUnsorted, data]
//                 //     }
//                 // }
//                 // if (values[IncomesMapping.agriculture].exists) {
//                 //     let data = outputModels.getAgricultureOutput(values[IncomesMapping.agriculture].data())
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, data]
//                 // }
//                 // if (values[IncomesMapping.pension].exists) {
//                 //     let data = outputModels.getPensionOutput(values[IncomesMapping.pension].data())
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, data]
//                 // }
//                 // if (!values[IncomesMapping.property].empty) {
//                 //     let data = {}
//                 //     values[IncomesMapping.property].forEach(doc=>{
//                 //         if(doc.id === "gainonsales"){
//                 //             data = {...data, ...doc.data()}
//                 //         }
//                 //         if(doc.id === "rentreceived"){
//                 //             data = {...data, ...doc.data()}
//                 //         }
//                 //     })
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, outputModels.getPropertyOutput(data)]
//                 // }
//                 // if (!values[IncomesMapping.profitonsaving].empty) {
//                 //     let data = {}
//                 //     values[IncomesMapping.profitonsaving].forEach(doc=>{
//                 //         if(doc.id === "bankdeposite"){
//                 //             data.bankDepositData = doc.data().bankDepositData
//                 //         }
//                 //         if(doc.id === "govtscheme"){
//                 //             data.govtscheme = doc.data().govtSchemeData
//                 //         }
//                 //         if(doc.id === "behbood"){
//                 //             data.behbood = doc.data().behboodincome
//                 //         }
//                 //         if(doc.id === "pensionbenefit"){
//                 //             data.pensionbenefit = doc.data().pensionerincome
//                 //         }
//                 //     })
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, outputModels.getProfitOnSavingOutput(data)]
//                 // }
//                 // if (values[IncomesMapping.otherincome].exists) {
//                 //     let data =  values[IncomesMapping.otherincome].data().otherincomes
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, outputModels.getOtherIncomeOutput(data)]
//                 // }
//                 // if (values[IncomesMapping.commission].exists) {
//                 //     let data = values[IncomesMapping.commission].data()
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, outputModels.getCommissionOutput(data)]
//                 // }
//                 // if (values[IncomesMapping.sharesofpartnership].exists) {
//                 //     let data = values[IncomesMapping.sharesofpartnership].data().aop
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, outputModels.getAOPOutput(data)]
//                 // }
//                 // if (!values[IncomesMapping.dividendandcapitalgain].empty) {
//                 //     let data = {}
//                 //     values[IncomesMapping.dividendandcapitalgain].forEach(doc => {
//                 //         console.log("doc.id", doc.id)
//                 //         if (doc.id === "capitalgain") {
//                 //             data.capitalgain = doc.data()
//                 //         }
//                 //         if (doc.id === "dividend") {
//                 //             data.dividend = doc.data()
//                 //         }
//                 //         data.session = doc.data().sessionid
//                 //     })
//                 //     console.log(data)
//                 //     finalDataUnsorted = [...finalDataUnsorted, outputModels.getDividendOrCapitalGainOutput(data)]
//                 // }
//                 if (values[IncomesMapping.freelanceservices].exists) {
//                     let data = {}
//                     data = values[IncomesMapping.freelanceservices].data()
//                     data.documentId = values[IncomesMapping.freelanceservices].id
//                     console.log(data)
//                     finalDataUnsorted = [...finalDataUnsorted, outputModels.getBusinessOrProfessionalServicesOutput(data)]
//                 }


//                 // console.log(finalData)
//                 console.log(finalDataUnsorted)
//                 finalDataUnsorted.forEach(doc => {
//                     finalData.push(...doc)
//                 })
//                 const file = reader.utils.book_new()

//                 const ws = reader.utils.aoa_to_sheet(finalData)

//                 reader.utils.book_append_sheet(file, ws, "Sheet1")

//                 // Writing to our file
//                 reader.writeFile(file, 'C:/Users/Marwa Tamaz/OneDrive/Desktop/TaxCollection/functions/private/ReturnDataNew.xlsx')
//                 // Printing data
//                 responseMessage(res, 200, "File Generated Successfully", null)

//             })
//         }
//     }

// }