
exports.getSalaryOutput = (salaryData) => {
    try {
        const array = [
            [
                1,
                "Salary",
                "What is your taxable salary",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Annual salay",
                salaryData?.annualsalary,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Tax Deducted by your employer",
                salaryData?.tAandDA,
                "Auto Calc Tax:",
                "xxx",
                null
            ],
            [
                null,
                null,
                "Did you receive any T.A/D.A or per diem?",
                salaryData?.tAandDA,
                "Other Allowance/Bonus:",
                salaryData?.bonus,
                null
            ],
            [
                null,
                null,
                "Are you provided free of cost medical treatment or hospitilization by your employer?",
                salaryData?.medicalAllowance ? "Yes" : "No",
                "Medical Allow:",
                salaryData?.medicalAllowance,
                null
            ],
            [
                null,
                null,
                "Amount contributed by employer towards the fund?",
                salaryData?.providentFund,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Are you provided with vehicle by your employer?",
                salaryData?.vehicleProvided ? "Yes" : "NO",
                "Cost of Vehicle:",
                salaryData?.costOfVehicle,
                null
            ],
            [
                null,
                null,
                "Please enter the date on which your employer provided the vehicle?",
                "Date:",
                salaryData?.vehicleProvidedDate,
                null,
                null
            ],
            [
                null,
                null,
                "Amount received from a recognized provident/gratuity fund (permanent withdrawl)?",
                salaryData?.providentOrgratuityFunds,
                "Tax Borne by Employer: (Yes/No)",
                "Not Decided",
                null
            ]
        ]
        return array
    } catch (error) {
        console.log(error)
    }
}

exports.getPensionOutput = (Data) => {
    try {
        const array = [
            [
                2,
                "Pension",
                "Pension",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Enter your Pension income",
                Data?.pension,
                null,
                null,
                null
            ]
        ]
        return array
    } catch (error) {
        console.log(error)
    }
}
exports.getAgricultureOutput = (Data) => {
    try {
        const array = [
            [
                3,
                "Agriculture",
                "Agriculture",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Enter your Agriculture income",
                Data?.agriculture,
                null,
                null,
                null
            ]
        ]
        return array
    } catch (error) {
        console.log(error)
    }
}
exports.getPropertyOutput = (Data) => {
    try {
        const array = [
            [
                4,
                "Property",
                "{Land & Building} • Property Rent • Capital Gain on Property",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Received rent from your property",
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "(i-e from 1st July 2020 to 30 June 2021)",
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Please enter the rent received from your property during the year",
                Data?.rentReceived,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Please enter the rent expense during the year",
                Data?.rentExpense,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Did your tenant deduct any tax on your rent? [•Yes(Amount)/•No(NiL)]",
                Data?.TenantDeductedTax ? Data?.taxdeducted : "Nil",
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Gain on Sales of Property",
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Purchase Cost",
                "Sale Value",
                "Address/Location",
                null
            ],
            [
                null,
                null,
                "Purchase and sold within July 1, 2020 to June 30, 2021",
                Data?.purchaseandsold?.purchasecost,
                Data?.purchaseandsold?.salevalue,
                Data?.purchaseandsold?.addressorlocation,
                null
            ],
            [
                null,
                null,
                "Holding period is more than one year but less than two years",
                Data?.holdingperiodbetween1and2?.purchasecost,
                Data?.holdingperiodbetween1and2?.salevalue,
                Data?.holdingperiodbetween1and2?.addressorlocation,
                null
            ],
            [
                null,
                null,
                "Holding period is more than two years but less than three years",
                Data?.holdingperiodbetween2and3?.purchasecost,
                Data?.holdingperiodbetween2and3?.salevalue,
                Data?.holdingperiodbetween2and3?.addressorlocation,
                null
            ],
            [
                null,
                null,
                "Holding period is more than three years but less than four years",
                Data?.holdingperiodbetween3and4?.purchasecost,
                Data?.holdingperiodbetween3and4?.salevalue,
                Data?.holdingperiodbetween3and4?.addressorlocation,
                null
            ],
            [
                null,
                null,
                "Holding Period is more than four years",
                Data?.holdingperiodgreaterthan4?.purchasecost,
                Data?.holdingperiodgreaterthan4?.salevalue,
                Data?.holdingperiodgreaterthan4?.addressorlocation,
                null
            ]
        ]
        return array
    } catch (error) {
        console.log(error)
    }
}

exports.getProfitOnSavingOutput = (Data) => {
    try {
        const array = [
            [
                5,
                "Profit on Saving",
                "•Profit on bank Deposit •Govt scheme •Behbood •Pensioner Benefit",
                null,
                null,
                null,
                null
            ],
        ]
        if (Data?.bankDepositData) {
            array.push([
                null,
                null,
                "Profit on bank Deposit",
                null,
                null,
                null,
                null
            ])
            array.push([
                null,
                null,
                "Bank Name",
                "Account Number",
                "Profit Amount",
                "Tax Deducted",
                null,
            ])
            Data.bankDepositData.forEach(doc => {
                array.push([
                    null,
                    null,
                    doc?.bankname,
                    doc?.accountnumber,
                    doc?.profitamount,
                    doc?.taxdeducted,
                    null,
                ])
            })
        }
        if (Data?.govtscheme) {
            array.push([
                null,
                null,
                "Goct Schema",
                null,
                null,
                null,
                null
            ])
            array.push([
                null,
                null,
                "Type",
                "Profit Amount",
                "Tax Deducted",
                null,
                null,
            ])
            Data.govtscheme.forEach(doc => {
                array.push([
                    null,
                    null,
                    doc?.type,
                    doc?.profitamount,
                    doc?.taxdeducted,
                    null,
                    null,
                ])
            })
        }
        if (Data?.behbood) {
            array.push([
                null,
                null,
                "Behbood",
                null,
                null,
                null,
                null
            ])
            array.push([
                null,
                null,
                "Behbood Income",
                Data?.behbood,
                null,
                null,
                null,
            ])
        }
        if (Data?.pensionbenefit) {
            array.push([
                null,
                null,
                "Pensioner Benefit",
                null,
                null,
                null,
                null
            ])
            array.push([
                null,
                null,
                "Pensioner Benefit Income",
                Data?.pensionbenefit,
                null,
                null,
                null,
            ])
        }

        return array
    } catch (error) {
        console.log(error)
    }
}

exports.getOtherIncomeOutput = (Data) => {
    try {
        const array = [
            [
                6,
                "Other Income",
                "Other Income",
                null,
                null,
                null,
                null
            ],
        ]
        if (Data.length > 0) {
            array.push([
                null,
                null,
                "Inflow Type",
                "Amount",
                "Description",
                null,
                null,
            ])
            let count = 1;
            Data.forEach(doc => {
                array.push([
                    null,
                    count,
                    doc?.inflowtype,
                    doc?.amount,
                    doc?.description,
                    null,
                ])
                count++;
            })
        }

        return array
    } catch (error) {
        console.log(error)
    }
}
exports.getCommissionOutput = (Data) => {
    try {
        const array = [
            [
                7,
                "Commission",
                "Commissions",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Amount",
                "Tax Deducted",
                "Expense",
                null,
            ],
            [
                null,
                null,
                "Life Insurance Agent (taxes at 8% upto 5 lac and 12% above 5 lac)",
                Data?.lifeinsuranceagent?.amount,
                Data?.lifeinsuranceagent?.taxdeducted,
                Data?.lifeinsuranceagent?.expense,
                null,
            ],
            [
                null,
                null,
                "Insurance Agent-general/Others (taxes at 12%)",
                Data?.insuranceagentgeneralOrother?.amount,
                Data?.insuranceagentgeneralOrother?.taxdeducted,
                Data?.insuranceagentgeneralOrother?.expense,
                null,
            ],
            [
                null,
                null,
                "Real State/Travel Agent (taxed at 12%)",
                Data?.realstateORtravelagent?.amount,
                Data?.realstateORtravelagent?.taxdeducted,
                Data?.realstateORtravelagent?.expense,
                null,
            ],
            [
                null,
                null,
                "Services/Consultancy (taxed at 10%)",
                Data?.serviceORconsultancy?.amount,
                Data?.serviceORconsultancy?.taxdeducted,
                Data?.serviceORconsultancy?.expense,
                null,
            ],
            [
                null,
                null,
                "Other Commissions (taxed at 12%)",
                Data?.othercommissions?.amount,
                Data?.othercommissions?.taxdeducted,
                Data?.othercommissions?.expense,
                null,
            ]
        ]

        return array
    } catch (error) {
        console.log(error)
    }
}

exports.getAOPOutput = (Data) => {
    try {
        const array = [
            [
                8,
                "AOP",
                "Share of Partnership / AOP",
                null,
                null,
                null,
                null
            ],
        ]
        if (Data.length > 0) {
            array.push([
                null,
                null,
                "Name of Partnership/AOP",
                "Profit from Partnership/AOP",
                "Your Business capital in Partnership/AOP (Your Share of Profit)",
                null,
                null,
            ])
            let count = 1;
            Data.forEach(doc => {
                array.push([
                    null,
                    count,
                    doc?.nameofpartnershipORaop,
                    doc?.profitfrompartnershipORaop,
                    doc?.shareofprofit,
                    null,
                ])
                count++;
            })
        }

        return array
    } catch (error) {
        console.log(error)
    }
}

exports.getDividendOrCapitalGainOutput = (Data) => {
    try {
        const array = [
            [
                9,
                "Divident / Capital Gain",
                "• Divident • Capital gain",
                null,
                null,
                null,
                null
            ],
        ]
        if (Data?.dividend) {
            array.push(
                [
                    null,
                    null,
                    null,
                    "Dividend",
                    null,
                    null,
                    null
                ],
                [
                    null,
                    null,
                    "Divident received from Power companies (taxed at 7.5%)",
                    Data?.dividend?.dividendfrompowercompanies,
                    null,
                    null,
                    null
                ],
                [
                    null,
                    null,
                    "Divident received from Other companies and stock funds (taxed at 15%)",
                    Data?.dividend?.dividendfromothercompaniesandstockfunds,
                    null,
                    null,
                    null
                ],
                [
                    null,
                    null,
                    "Divident from a company where no tax payable by such company (taxed at 25%)",
                    Data?.dividend?.dividendfromcompanywherenotaxpayable,
                    null,
                    null,
                    null
                ]
            )
        }
        if (Data?.capitalgain) {
            array.push(
                [
                    null,
                    null,
                    null,
                    "Capital gain Shares/Mutuals Funds",
                    null,
                    null,
                    null
                ],
                [
                    null,
                    null,
                    "Net Capital Gain",
                    Data?.capitalgain?.netcapitalgain,
                    null,
                    null,
                    null
                ],
                [
                    null,
                    null,
                    "Capital gain Tax (CGT) Liability",
                    Data?.capitalgain?.CGTliability,
                    null,
                    null,
                    null
                ],
                [
                    null,
                    null,
                    "Tax Deducted",
                    Data?.capitalgain?.taxdeducted,
                    null,
                    null,
                    null
                ],
                [
                    null,
                    null,
                    "Cost of Shares/Mutual Funds held at June 30," + (Data?.session + 1),
                    Data?.capitalgain?.costofsahresORmutualfunds,
                    null,
                    null,
                    null
                ]
            )
        }

        return array
    } catch (error) {
        console.log(error)
    }
}


// {
//         moreOptionsTotalAssets: false,
//         balancesheetadditional: {
//           totalliabilities: { otherliabilities: 123456 },
//           totalassets: { otherassets: 123456 },
//           totalcapital: 123456
//         },
//         revenueadditional: {
//           revenueType: 1,
//           allcientdudctedwithholdingtax: { taxdeducted: 12344, taxrate: 20, revenue: 1234 }
//         },
//         moreOptionsInDirectExpense: true,
//         moreOptionsDirectExpense: true,
//         moreOptionAdvanceTaxes: true,
//         sessionid: 2016,
//         otheradjestabletaxesadditional?.: {
//           otheradjestabletaxesadditional?.advancetaxpaid
//           otheradjestabletaxesadditional?.electricitybillofindustrialconsumer
//           otheradjestabletaxesadditional?.electricitybillofcommercialconsumer
//           otheradjestabletaxesadditional?.adjestmentofearlierturnovertaxpaid
//         },
//         type: 'Freelance Service',
//         totalexpenseadditional: {
//           totalexpenseadditional?.directexpense: {
//           },
//           totalexpenseadditional?.indirectexpense: {
//             totalexpenseadditional?.directexpense?.costofsales
//             totalexpenseadditional?.directexpense?.otherbusinessexpense
//             totalexpenseadditional?.directexpense?.freightandtransportation
//             totalexpenseadditional?.directexpense?.rent:
//             totalexpenseadditional?.directexpense?.salaries
//             totalexpenseadditional?.indirectexpense?.salariesAndwagesAndbenefits
//             totalexpenseadditional?.indirectexpense?.rent
//             totalexpenseadditional?.indirectexpense?.otherindirectexpense
//             totalexpenseadditional?.indirectexpense?.repairandmaintenace
//             totalexpenseadditional?.indirectexpense?.travelingORcommunication
//             totalexpenseadditional?.indirectexpense?.legalandprofessional
//             totalexpenseadditional?.indirectexpense?.utilities
//             totalexpenseadditional?.indirectexpense?.depreciation
//           }
//         },
//         moreOptionsTotalLiabilities: false,
//         documentId: 'FreelanceService'
//       }

exports.getBusinessOrProfessionalServicesOutput = (Data, sectiontype, subsection) => {
    try {
        let sectionnumber = 0
        let startingpoint = [];
        if (sectiontype === "Freelance Service") {
            sectionnumber = 11
            startingpoint = [
                [
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                ],
                [
                    sectionnumber,
                    Data?.type,
                    Data?.type,
                    null,
                    null,
                    null,
                    null
                ]
            ]
        }
        if (sectiontype === "Business,Self Employed") {
            sectionnumber = 10
            if (subsection === 1) {
                startingpoint = [
                    [
                        null,
                        null,
                        null,
                        null,
                        null,
                        null,
                        null,
                    ],
                    [
                        10,
                        "Business,Self Employed",
                        "Trader/Shop, Dealers, Wholesalers/Supplier, Manufacturers, Imports, Exports",
                        null,
                        null,
                        null,
                        null
                    ],
                    [
                        null,
                        null,
                        null,
                        null,
                        null,
                        null,
                        null,
                    ],
                    [
                        subsection,
                        Data?.type,
                        Data?.type,
                        null,
                        null,
                        null,
                        null
                    ]
                ]
            } else {
                startingpoint = [
                    [
                        null,
                        null,
                        null,
                        null,
                        null,
                        null,
                        null,
                    ],
                    [
                        subsection,
                        Data?.type,
                        Data?.type,
                        null,
                        null,
                        null,
                        null
                    ]
                ]
            }
        } else if (sectiontype === "Professional Services") {
            startingpoint = [
                [
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                ],
                [
                    12,
                    "Professional Services",
                    "Professional Services",
                    null,
                    null,
                    null,
                    null
                ],
                [
                    null,
                    Data?.type,
                    Data?.type,
                    null,
                    null,
                    null,
                    null
                ]
            ]
        }
        const array = [
            ...startingpoint,
            [
                null,
                null,
                "Revenue*",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "…Total Expense... , ...BS…**",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Other adjustable taxes***",
                "(•No(Ends)/ •Yes***)",
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                null,
                null,
                null,
                null
            ],
            [
                null,
                "Revenue*",
                "All of your applicable withholding tax was deducted by your clients or some clients did not deduct at all",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Revenue",
                "Tax Deducted",
                "Tax Rate",
                "WITHHOLDING TAXES ON PAYMENTS:",
            ],
            [
                null,
                null,
                "• All clients deducted withholding tax on my payments",
                null,
                null,
                null,
                "The Government has required certain persons to withhold taxes on payments against various transactions including sale of goods, rendering of services, and execution of contracts"
            ],
            [
                null,
                null,
                "Revenue on which tax was deducted",
                Data?.revenueadditional?.revenueType === 1 ? Data?.revenueadditional?.allcientdudctedwithholdingtax?.revenue : null,
                Data?.revenueadditional?.revenueType === 1 ? Data?.revenueadditional?.allcientdudctedwithholdingtax?.taxdeducted : null,
                Data?.revenueadditional?.revenueType === 1 ? Data?.revenueadditional?.allcientdudctedwithholdingtax?.taxrate : null,
                "Such withholding taxes are considered as minimum tax while determining the final tax liability of the business on net-income basis"
            ],
            [
                null,
                null,
                "OR • None of my clients deducted any withholding taxes on my payments",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Revenue on which tax was not deducted",
                Data?.revenueadditional?.revenueType === 2 ? Data?.revenueadditional?.noneofclientsdeductedwithholdingtax?.revenue : null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "OR • Not all but some clients deducted withholding taxes on my payments",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Revenue on which tax was deducted",
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxdeduted?.revenue : null,
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxdeduted?.taxdeducted : null,
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxdeduted?.taxrate : null,
                null
            ],
            [
                null,
                null,
                "Revenue on which tax was not deducted",
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxnotdeduted?.revenue : null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                null,
                null,
                null,
                null
            ],
            [
                null,
                "Total Expense**",
                "Total Expense**",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Direct Expense",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Cost of Sales",
                Data?.totalexpenseadditional?.directexpense?.costofsales,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Salaries",
                Data?.totalexpenseadditional?.directexpense?.salaries,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Rent",
                Data?.totalexpenseadditional?.directexpense?.rent,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Freight & transportation",
                Data?.totalexpenseadditional?.directexpense?.freightandtransportation,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Other business Expense",
                Data?.totalexpenseadditional?.directexpense?.otherbusinessexpense,
                null,
                null
            ],
            [
                null,
                null,
                "Indirect Expense",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Salaries, Wages & Benefits",
                Data?.totalexpenseadditional?.indirectexpense?.salariesAndwagesAndbenefits,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Rent",
                Data?.totalexpenseadditional?.indirectexpense?.rent,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Travelling & Communiations",
                Data?.totalexpenseadditional?.indirectexpense?.travelingORcommunication,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Utilities",
                Data?.totalexpenseadditional?.indirectexpense?.utilities,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Repair & Maintenance",
                Data?.totalexpenseadditional?.indirectexpense?.repairandmaintenace,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Legal & Professonal",
                Data?.totalexpenseadditional?.indirectexpense?.travelingORcommunication,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Depreciation",
                Data?.totalexpenseadditional?.indirectexpense?.depreciation,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Other Indirect Expense",
                Data?.totalexpenseadditional?.indirectexpense?.otherindirectexpense,
                null,
                null
            ],
            [
                null,
                null,
                null,
                null,
                null,
                null,
                null
            ],
            [
                null,
                "Balance Sheet",
                "Balance Sheet",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Total Assets",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Plants/Machinery/Equipment/Furniture",
                Data?.balancesheetadditional?.totalassets?.plantORmachineryORequipmentORfurniture,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Advances/Deposits/Payments",
                Data?.balancesheetadditional?.totalassets?.advanceORdepositesORprepayments,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Stocks/Stores/Spares",
                Data?.balancesheetadditional?.totalassets?.stocksORstoresORspares,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Cash/Bank Balance",
                Data?.balancesheetadditional?.totalassets?.cashORbankbalance,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Other Assets",
                Data?.balancesheetadditional?.totalassets?.otherassets,
                null,
                null
            ],
            [
                null,
                null,
                "Total Liabilities",
                null,
                null,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Long Term Borrowing/Debt/Loan",
                Data?.balancesheetadditional?.totalliabilities?.longtermborrowingsORdebitORloan,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Other Liabilities",
                Data?.balancesheetadditional?.totalliabilities?.otherliabilities,
                null,
                null
            ],
            [
                null,
                null,
                null,
                "Trade Creditors/Payable",
                Data?.balancesheetadditional?.totalliabilities?.tradecreditorsORpayable,
                null,
                null
            ],
            [
                null,
                null,
                "Total Capital",
                null,
                Data?.balancesheetadditional?.totalcapital,
                null,
                null
            ],
            [
                null,
                null,
                null,
                null,
                null,
                null,
                null
            ],
            [
                null,
                "Other adjustable taxes***",
                "Are there any brought forward taxes, advance taxes paid or other withholding taxes against your business activity?",
                "•No(Ends)/•Yes(Fill Below)",
                null,
                null,
                null
            ],
            [
                null,
                null,
                "Other adjustable taxes",
                "Description For Other adjustable taxes",
                null,
                "Tax deducted",
                null
            ],
            [
                null,
                null,
                null,
                "Advance Tax Paid u/s 147",
                null,
                Data?.otheradjestabletaxesadditional?.advancetaxpaid,
                null
            ],
            [
                null,
                null,
                null,
                "Adjustment of earlier Turnover Tax Paid",
                null,
                Data?.otheradjestabletaxesadditional?.adjestmentofearlierturnovertaxpaid,
                null
            ],
            [
                null,
                null,
                null,
                "Electricity Bill of Commercial Consumer u/s 235",
                null,
                Data?.otheradjestabletaxesadditional?.electricitybillofcommercialconsumer,
                null
            ],
            [
                null,
                null,
                null,
                "Electricity Bill of Industrial Consumer u/s 235",
                null,
                Data?.otheradjestabletaxesadditional?.electricitybillofindustrialconsumer,
                null
            ],
            [
                null,
                null,
                null,
                "Purchase by Retailer u/s 236H (in case of Trader/Shop)",
                null,
                Data?.otheradjestabletaxesadditional?.purchasebyretailer,
                null
            ],
            [
                null,
                null,
                null,
                "Purchases by Distributer / Dealer / Wholesalers",
                null,
                Data?.otheradjestabletaxesadditional?.purchasebydistributerORdealerORwholesalers,
                null
            ],
            [
                null,
                null,
                null,
                "Issuance/Renewal of Liscense to Dealers/Commission",
                null,
                Data?.otheradjestabletaxesadditional?.issuanceORrenewaloflicensetodealerORcomission,
                null
            ],
            [
                null,
                null,
                null,
                "WHTax on import of Raw Material",
                null,
                Data?.otheradjestabletaxesadditional?.WHTaxonimportofrawmaterial,
                null
            ]
        ]

        return array
    } catch (error) {
        console.log(error)
    }
}

