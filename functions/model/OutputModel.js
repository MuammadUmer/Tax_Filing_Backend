const addStyleToRow = (row, start, end, bgcolor, size) => {
    for (start; start <= end; start++) {
        row.getCell(start).style = { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: bgcolor }, fgColor: { argb: bgcolor } }, font: { name: 'Calibri', color: { argb: '000000' }, bold: true, size } }
    }
}

exports.getSalaryOutput = (worksheet, salaryData) => {
    try {
        let row = worksheet.addRow([
            "SALARY",
            null,
            "•",
            null,
            "DESCRIPTION",
            null,
            null,
            "AMOUNT"
        ])
        addStyleToRow(row, 1, 8, '92D050', 11)
        worksheet.addRows([
            [
                null,
                null,
                null,
                null,
                "Salary",
                null,
                null,
                salaryData?.annualsalary,
            ],
            [
                null,
                null,
                null,
                null,
                "Received T.A/D.A or per diem",
                null,
                null,
                salaryData?.tAandDA,
            ],
            [
                null,
                null,
                null,
                null,
                "Medical",
                null,
                null,
                salaryData?.medicalAllowance,
            ],
            [
                null,
                null,
                null,
                null,
                "Established a recognized provident fund",
                null,
                null,
                salaryData?.providentOrgratuityFunds,
            ],
            [
                null,
                null,
                null,
                null,
                "Vehicle Cost",
                null,
                null,
                salaryData?.costOfVehicle,
            ],
            [
                null,
                null,
                null,
                null,
                "Other Allowance",
                null,
                null,
                salaryData?.bonus,
            ],
            [
                null,
                null,
                null,
                null,
                "Recognized provident/gratuity fund on account of permanent withdrawal of funds",
                null,
                null,
                salaryData?.providentOrgratuityFunds,
            ],
            [
                null,
                null,
                null,
                null,
                "Tax paid by your employer on your behalf",
                null,
                null,
                1370123
            ],
            [
                null,
                null,
                null,
                null,
                "Tax Deducted by employer",
                null,
                null,
                1370123
            ]
        ])
    } catch (error) {
        console.log(error)
    }
}

exports.getPensionOutput = (worksheet, Data) => {
    try {
        let row = worksheet.addRow([
            "PENSION",
            null,
            "•",
            null,
            "DESCRIPTION",
            null,
            null,
            "AMOUNT"
        ])
        addStyleToRow(row, 1, 8, '92D050', 11)
        worksheet.addRow(
            [
                null,
                null,
                null,
                null,
                "Pension income",
                null,
                null,
                Data?.pension
            ]
        )
    } catch (error) {
        console.log(error)
    }
}

exports.getAgricultureOutput = (worksheet, Data) => {
    try {
        let row = worksheet.addRow([
            "AGRICULTURAL",
            null,
            "•",
            null,
            "DESCRIPTION",
            null,
            null,
            "AMOUNT"
        ])
        addStyleToRow(row, 1, 8, '92D050', 11)
        worksheet.addRow(
            [
                null,
                null,
                null,
                null,
                "Agricultural income",
                null,
                null,
                Data?.agriculture,
            ]
        )
    } catch (error) {
        console.log(error)
    }
}

exports.getPropertyOutput = (worksheet, Data) => {
    try {
        let row = worksheet.addRow([
            "Rent/Property Sale",
            "• PROPERTY RENT",
            "•",
            null,
            "DESCRIPTION",
            null,
            null,
            "AMOUNT"
        ])
        addStyleToRow(row, 1, 8, '92D050', 11)
        worksheet.addRows([
            [
                null,
                null,
                null,
                null,
                "Rent",
                null,
                null,
                Data?.rentReceived,
            ],
            [
                null,
                null,
                null,
                null,
                "Rent Expense",
                null,
                null,
                Data?.rentExpense,
            ],
            [
                null,
                null,
                null,
                null,
                "Rent Tax Deducted",
                null,
                null,
                Data?.taxdeducted
            ]
        ])
        row = worksheet.addRow([
            null,
            "• GAIN ON SALES OF PROPERTY",
            "•",
            null,
            "DESCRIPTION",
            "LOCATION",
            "PURCHASE Price",
            "SALE Price"
        ])
        addStyleToRow(row, 2, 8, '92D050', 11)
        worksheet.addRows([
            [
                null,
                null,
                null,
                null,
                "Purchase and sold within July 1, 2020 to June 30, 2021",
                Data?.purchaseandsold?.addressorlocation,
                Data?.purchaseandsold?.purchasecost,
                Data?.purchaseandsold?.salevalue,
            ],
            [
                null,
                null,
                null,
                null,
                "Holding period is more than one year but less than two years",
                Data?.holdingperiodbetween1and2?.addressorlocation,
                Data?.holdingperiodbetween1and2?.purchasecost,
                Data?.holdingperiodbetween1and2?.salevalue,
            ],
            [
                null,
                null,
                null,
                null,
                "Holding period is more than two years but less than three years",
                Data?.holdingperiodbetween2and3?.addressorlocation,
                Data?.holdingperiodbetween2and3?.purchasecost,
                Data?.holdingperiodbetween2and3?.salevalue,
            ],
            [
                null,
                null,
                null,
                null,
                "Holding period is more than three years but less than four years",
                Data?.holdingperiodbetween3and4?.addressorlocation,
                Data?.holdingperiodbetween3and4?.purchasecost,
                Data?.holdingperiodbetween3and4?.salevalue,
            ],
            [
                null,
                null,
                null,
                null,
                "Holding Period is more than four years",
                Data?.holdingperiodgreaterthan4?.addressorlocation,
                Data?.holdingperiodgreaterthan4?.purchasecost,
                Data?.holdingperiodgreaterthan4?.salevalue,
            ]
        ])
    } catch (error) {
        console.log(error)
    }
}

exports.getProfitOnSavingOutput = (worksheet, Data) => {
    try {
        let check = "Profit on Saving";
        let row;
        if (Data?.bankDepositData) {
            row = worksheet.addRow([
                check,
                "• PROFIT ON BANK DEPOSIT",
                "•",
                null,
                "BANK",
                "ACCOUNT NO.",
                "TAX DEDUCTED",
                "PROFIT AMOUNT"
            ])
            addStyleToRow(row, 1, 8, '92D050', 11)
            Data.bankDepositData.forEach(doc => {
                worksheet.addRow([
                    null,
                    null,
                    null,
                    null,
                    doc?.bankname,
                    doc?.accountnumber,
                    doc?.taxdeducted,
                    doc?.profitamount,
                ])
            })
            check = null
        }
        if (Data?.govtscheme) {
            row = worksheet.addRow([
                check,
                "• GOVT. SCHEME",
                "•",
                null,
                "TYPE",
                null,
                "TAX DEDUCTED",
                "PROFIT AMOUNT"
            ])
            check === null ? addStyleToRow(row, 2, 8, '92D050', 11) : addStyleToRow(row, 1, 8, '92D050', 11)
            Data.govtscheme.forEach(doc => {
                worksheet.addRow([
                    null,
                    null,
                    null,
                    null,
                    doc?.type,
                    null,
                    doc?.taxdeducted,
                    doc?.profitamount,
                ])
            })
            check = null
        }
        if (Data?.behbood) {
            row = worksheet.addRow([
                check,
                "• BEHBOOD",
                "•",
                null,
                "TYPE",
                null,
                null,
                "PROFIT AMOUNT"
            ])
            check === null ? addStyleToRow(row, 2, 8, '92D050', 11) : addStyleToRow(row, 1, 8, '92D050', 11)
            worksheet.addRow([
                null,
                null,
                null,
                null,
                "Behbood Income",
                null,
                null,
                Data?.behbood,
            ])
            check = null
        }
        if (Data?.pensionbenefit) {
            row = worksheet.addRow([
                check,
                "• PENSIONER BENEFIT",
                "•",
                null,
                "TYPE",
                null,
                null,
                "PROFIT AMOUNT"
            ])
            check === null ? addStyleToRow(row, 2, 8, '92D050', 11) : addStyleToRow(row, 1, 8, '92D050', 11)
            worksheet.addRow([
                null,
                null,
                null,
                null,
                "Pensioner Benefit Income",
                null,
                null,
                Data?.pensionbenefit,
            ])
            check = null
        }
    } catch (error) {
        console.log(error)
    }
}

exports.getOtherIncomeOutput = (worksheet, Data) => {
    try {
        let row = worksheet.addRow([
            "OTHER INCOME",
            "• OTHER INCOME",
            "•",
            null,
            "INFLOW TYPE",
            "DESCRIPTION",
            null,
            "AMOUNT"
        ])
        addStyleToRow(row, 1, 8, '92D050', 11)
        if (Data.length > 0) {
            Data.forEach(doc => {
                worksheet.addRow([
                    null,
                    null,
                    null,
                    null,
                    doc?.inflowtype,
                    doc?.description,
                    null,
                    doc?.amount,
                ])
            })
        }

    } catch (error) {
        console.log(error)
    }
}

exports.getCommissionOutput = (worksheet, Data) => {
    try {
        let row = worksheet.addRow([
            "COMMISSIONS",
            null,
            "•",
            null,
            "DESCRIPTION",
            "EXPENSE",
            "TAX DEDUCTED",
            "AMOUNT"
        ])
        addStyleToRow(row, 1, 8, '92D050', 11)
        worksheet.addRows([
            [
                null,
                null,
                null,
                null,
                "Life Insurance Agent (taxes at 8% upto 5 lac and 12% above 5 lac)",
                Data?.lifeinsuranceagent?.amount,
                Data?.lifeinsuranceagent?.taxdeducted,
                Data?.lifeinsuranceagent?.expense,
            ],
            [
                null,
                null,
                null,
                null,
                "Insurance Agent-general/Others (taxes at 12%)",
                Data?.insuranceagentgeneralOrother?.amount,
                Data?.insuranceagentgeneralOrother?.taxdeducted,
                Data?.insuranceagentgeneralOrother?.expense,
            ],
            [
                null,
                null,
                null,
                null,
                "Real State/Travel Agent (taxed at 12%)",
                Data?.realstateORtravelagent?.amount,
                Data?.realstateORtravelagent?.taxdeducted,
                Data?.realstateORtravelagent?.expense,
            ],
            [
                null,
                null,
                null,
                null,
                "Services/Consultancy (taxed at 10%)",
                Data?.serviceORconsultancy?.amount,
                Data?.serviceORconsultancy?.taxdeducted,
                Data?.serviceORconsultancy?.expense,
            ],
            [
                null,
                null,
                null,
                null,
                "Other Commissions (taxed at 12%)",
                Data?.othercommissions?.amount,
                Data?.othercommissions?.taxdeducted,
                Data?.othercommissions?.expense,
            ]
        ])

    } catch (error) {
        console.log(error)
    }
}

exports.getAOPOutput = (worksheet, Data) => {
    try {
        if (Data.length > 0) {
            let row = worksheet.addRow([
                "Partnership / AOP",
                "• SHARE AOP",
                "•",
                null,
                "NAME OF PARTNERSHIP / AOP",
                null,
                "YOUR BUSINESS CAPITAL IN PARTNERSHIP / AOP",
                "PROFIT FROM PARTNERSHIP / AOP"
            ])
            addStyleToRow(row, 1, 8, '92D050', 11)
            Data.forEach(doc => {
                worksheet.addRow(
                    [
                        null,
                        null,
                        null,
                        null,
                        doc?.nameofpartnershipORaop,
                        null,
                        doc?.shareofprofit,
                        doc?.profitfrompartnershipORaop,
                    ])
            })
        }
    } catch (error) {
        console.log(error)
    }
}

exports.getDividendOrCapitalGainOutput = (worksheet, Data) => {
    try {
        let name = "Divident/Gain"
        let row;
        if (Data?.dividend) {
            row = worksheet.addRow([
                name,
                "• DIVIDEND",
                "•",
                null,
                "DESCRIPTION",
                null,
                "TAX DEDUCTED",
                "AMOUNT"
            ])
            addStyleToRow(row, 1, 8, '92D050', 11)
            worksheet.addRows([
                [
                    null,
                    null,
                    null,
                    null,
                    "Divident received from Power companies (taxed at 7.5%)",
                    null,
                    null,
                    Data?.dividend?.dividendfrompowercompanies,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Divident received from Other companies and stock funds (taxed at 15%)",
                    null,
                    null,
                    Data?.dividend?.dividendfromothercompaniesandstockfunds,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Divident from a company where no tax payable by such company (taxed at 25%)",
                    null,
                    null,
                    Data?.dividend?.dividendfromcompanywherenotaxpayable,
                ]
            ])
            name = null
        }
        if (Data?.capitalgain) {
            row = worksheet.addRow([
                name,
                "• CAPITAL GAIN ON SHARES / MUTUALS FUNDS",
                "•",
                null,
                "COST of Shares/Mutual Funds HELD AT June 30," + (Data?.session + 1),
                "LIABILITY",
                "TAX DEDUCTED",
                "NET AMOUNT"
            ])
            name === null ? addStyleToRow(row, 2, 8, '92D050', 11) : addStyleToRow(row, 1, 8, '92D050', 11)
            worksheet.addRow(
                [
                    null,
                    null,
                    null,
                    null,
                    Data?.capitalgain?.costofsahresORmutualfunds,
                    Data?.capitalgain?.CGTliability,
                    Data?.capitalgain?.taxdeducted,
                    Data?.capitalgain?.netcapitalgain,
                    null,
                    null,
                    null
                ]
            )
        }


    } catch (error) {
        console.log(error)
    }
}

exports.getBusinessOrProfessionalServicesOutput = (worksheet, Data, sectiontype, businessnumber) => {
    try {
        let row;
        if (sectiontype === "Freelance Service") {
            row = worksheet.addRow([
                "FREELANCE INCOME",
                null,
                "•",
                null,
                "ACTIVITY TYPE",
                "TAX OF RATE",
                "TAX DEDUCTED",
                "AMOUNT"
            ])
            addStyleToRow(row, 1, 8, '92D050', 11)
        } else if (sectiontype === "Business,Self Employed") {
            row = worksheet.addRow([
                businessnumber === 1 ? "BUSINESS" : null,
                `• BUSINESS - ${Data?.type}`,
                "•",
                null,
                "ACTIVITY TYPE",
                "TAX OF RATE",
                "TAX DEDUCTED",
                "AMOUNT"
            ])
            businessnumber === 1 ? addStyleToRow(row, 1, 8, '92D050', 11) : addStyleToRow(row, 2, 8, '92D050', 11)

        } else if (sectiontype === "Professional Services") {
            row = worksheet.addRow([
                "PROFESSIONAL INCOME",
                Data?.type,
                "•",
                null,
                "ACTIVITY TYPE",
                "TAX OF RATE",
                "TAX DEDUCTED",
                "AMOUNT"
            ])
            addStyleToRow(row, 1, 8, '92D050', 11)
        }
        if (Data?.revenueadditional?.revenueType === 1) {
            worksheet.addRow([
                null,
                null,
                null,
                null,
                "Revenue on which tax was deducted",
                Data?.revenueadditional?.revenueType === 1 ? Data?.revenueadditional?.allcientdudctedwithholdingtax?.revenue : null,
                Data?.revenueadditional?.revenueType === 1 ? Data?.revenueadditional?.allcientdudctedwithholdingtax?.taxdeducted : null,
                Data?.revenueadditional?.revenueType === 1 ? Data?.revenueadditional?.allcientdudctedwithholdingtax?.taxrate : null,
            ])
        }
        if (Data?.revenueadditional?.revenueType === 2) {
            worksheet.addRow([
                null,
                null,
                null,
                null,
                "Revenue on which tax was not deducted",
                null,
                null,
                Data?.revenueadditional?.revenueType === 2 ? Data?.revenueadditional?.noneofclientsdeductedwithholdingtax?.revenue : null,
            ])
        }
        if (Data?.revenueadditional?.revenueType === 3) {
            worksheet.addRow([
                null,
                null,
                null,
                null,
                "Revenue on which tax was deducted",
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxdeduted?.revenue : null,
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxdeduted?.taxdeducted : null,
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxdeduted?.taxrate : null,
            ])
            worksheet.addRow([
                null,
                null,
                null,
                null,
                "Revenue on which tax was not deducted",
                null,
                null,
                Data?.revenueadditional?.revenueType === 3 ? Data?.revenueadditional?.someclientdudctedwithholdingtax?.revenueonwhichtaxnotdeduted?.revenue : null,
            ])
        }

        if (Data?.totalexpenseadditional) {
            row = worksheet.addRow([
                null,
                null,
                null,
                "•",
                "DIRECT EXPENSE",
                null,
                null,
                "AMOUNT"
            ])
            addStyleToRow(row, 5, 8, 'FFFF00', 11)
            worksheet.addRows([
                [
                    null,
                    null,
                    null,
                    null,
                    "Cost of Sales",
                    null,
                    null,
                    Data?.totalexpenseadditional?.directexpense?.costofsales,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Freight & Transportation",
                    null,
                    null,
                    Data?.totalexpenseadditional?.directexpense?.freightandtransportation,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Business Expenses",
                    null,
                    null,
                    Data?.totalexpenseadditional?.directexpense?.otherbusinessexpense,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Rent",
                    null,
                    null,
                    Data?.totalexpenseadditional?.directexpense?.rent,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Salaries",
                    null,
                    null,
                    Data?.totalexpenseadditional?.directexpense?.salaries,
                ]
            ])

            row = worksheet.addRow([
                null,
                null,
                null,
                "•",
                "INDIRECT EXPENSE",
                null,
                null,
                "AMOUNT"
            ])
            addStyleToRow(row, 5, 8, 'FFFF00', 11)
            worksheet.addRows([
                [
                    null,
                    null,
                    null,
                    null,
                    "Deprecation",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.depreciation,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Legal & Professional",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.travelingORcommunication,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Other indirect expense",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.otherindirectexpense,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Rent",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.rent,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Repair & Maintenance",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.repairandmaintenace,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Salaries, Wages & Benefits",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.salariesAndwagesAndbenefits,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Traveling & Communication",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.travelingORcommunication,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Utilities",
                    null,
                    null,
                    Data?.totalexpenseadditional?.indirectexpense?.utilities,
                ]
            ])
        }

        if (Data?.balancesheetadditional) {
            row = worksheet.addRow(
                [
                    null,
                    null,
                    null,
                    "•",
                    "BALANCE SHEET - ASSETS",
                    null,
                    null,
                    "AMOUNT"
                ]
            )
            addStyleToRow(row, 5, 8, 'FFFF00', 11)
            worksheet.addRows([
                [
                    null,
                    null,
                    null,
                    null,
                    "Plants/Machinery/Equipment/Furniture",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalassets?.plantORmachineryORequipmentORfurniture,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Advances/Deposits/Payments",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalassets?.advanceORdepositesORprepayments,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Stocks/Stores/Spares",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalassets?.stocksORstoresORspares,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Cash/Bank Balance",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalassets?.cashORbankbalance,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Other Assets",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalassets?.otherassets,
                ]
            ])
            row = worksheet.addRow(
                [
                    null,
                    null,
                    null,
                    "•",
                    "BALANCE SHEET - LIABILITIES",
                    null,
                    null,
                    "AMOUNT"
                ],
            )
            addStyleToRow(row, 5, 8, 'FFFF00', 11)
            worksheet.addRows([
                [
                    null,
                    null,
                    null,
                    null,
                    "Long Term Borrowings/Debt/Loan",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalliabilities?.longtermborrowingsORdebitORloan,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Trade Creditors/Payable",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalliabilities?.tradecreditorsORpayable,
                ],
                [
                    null,
                    null,
                    null,
                    null,
                    "Other Liabilities",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalliabilities?.otherliabilities,
                ]
            ])
            if (Data?.balancesheetadditional?.totalcapital) {
                row = worksheet.addRow(
                    [
                        null,
                        null,
                        null,
                        "•",
                        "BALANCE SHEET - EQUITY",
                        null,
                        null,
                        "AMOUNT"
                    ]
                )
                addStyleToRow(row, 5, 8, 'FFFF00', 11)
                worksheet.addRow([
                    null,
                    null,
                    null,
                    null,
                    "Capital",
                    null,
                    null,
                    Data?.balancesheetadditional?.totalcapital,
                ])
            }
        }

        let otheradjestableArray = []
        if (Data?.otheradjestabletaxesadditional?.advancetaxpaid) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "Advance Tax Paid u/s 147",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.advancetaxpaid,
            ])
        }
        if (Data?.otheradjestabletaxesadditional?.adjestmentofearlierturnovertaxpaid) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "Adjustment of earlier Turnover Tax Paid",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.adjestmentofearlierturnovertaxpaid,
            ])
        }
        if (Data?.otheradjestabletaxesadditional?.electricitybillofcommercialconsumer) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "Electricity Bill of Commercial Consumer u/s 235",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.electricitybillofcommercialconsumer,
            ])
        }
        if (Data?.otheradjestabletaxesadditional?.electricitybillofindustrialconsumer) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "Electricity Bill of Industrial Consumer u/s 235",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.electricitybillofindustrialconsumer,
            ])
        }
        if (Data?.otheradjestabletaxesadditional?.purchasebyretailer) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "Purchase by Retailer u/s 236H (in case of Trader/Shop)",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.purchasebyretailer,
            ])
        }
        if (Data?.otheradjestabletaxesadditional?.purchasebydistributerORdealerORwholesalers) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "Purchases by Distributer / Dealer / Wholesalers",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.purchasebydistributerORdealerORwholesalers,
            ])
        }
        if (Data?.otheradjestabletaxesadditional?.issuanceORrenewaloflicensetodealerORcomission) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "Issuance/Renewal of Liscense to Dealers/Commission",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.issuanceORrenewaloflicensetodealerORcomission,
            ])
        }
        if (Data?.otheradjestabletaxesadditional?.WHTaxonimportofrawmaterial) {
            otheradjestableArray.push([
                null,
                null,
                null,
                null,
                "WHTax on import of Raw Material",
                null,
                null,
                Data?.otheradjestabletaxesadditional?.WHTaxonimportofrawmaterial,
            ])
        }
        if (otheradjestableArray.length > 0) {
            row = worksheet.addRow(
                [
                    null,
                    null,
                    null,
                    "•",
                    "ADJUSTABLE TAXES",
                    null,
                    null,
                    "TAX DEDUCTED"
                ]
            )
            addStyleToRow(row, 5, 8, 'FFFF00', 11)
            worksheet.addRows(otheradjestableArray)
        }

    } catch (error) {
        console.log(error)
    }
}

exports.getTaxCreditOutput = (Workbook, Data) => {
    const taxcreditsworksheet = Workbook.addWorksheet('Tax Credits')
    var row = taxcreditsworksheet.addRow([
        "TAX CREDIT & ALLOWANCES",
        "DESCRIPTION",
        "AMOUNT",
    ])
    addStyleToRow(row, 1, 3, '92D050', 11)
    taxcreditsworksheet.getColumn('A').width = 25
    taxcreditsworksheet.getColumn('B').width = 40
    taxcreditsworksheet.getColumn('C').width = 15
    taxcreditsworksheet.addRows([[
        null,
        "Donations to approved charity organization",
        Data?.crossedchequetocharityinstitution
    ],
    [
        null,
        "Investment values",
        Data?.investmentinsharesORmutualfundsORlifeinsurancepremium
    ],
    [
        null,
        "Investment in funds",
        Data?.investmentinapprovedpensionfunds
    ],
    [
        null,
        "Interest value / rent on house loan",
        Data?.interestORrentonhouesrent
    ],
    [
        null,
        "Health Insurance Premium",
        Data?.paytohealthinsurancepremium
    ]])
}

exports.getTaxDeductedOutput = (workbook, data) => {
    const worksheet = workbook.addWorksheet('Tax Deducted')

    worksheet.getColumn('A').width = 23
    worksheet.getColumn('B').width = 70
    worksheet.getColumn('C').width = 35
    worksheet.getColumn('D').width = 30
    worksheet.getColumn('E').width = 15

    console.log("data,", data)
    if (data?.banktransaction) {
        var row = worksheet.addRow([
            "BANK TRANSACTIONS",
            "TRANSACTION TYPE",
            "BANK",
            "ACCOUNT No",
            "TAX DEDUCTED",
        ])
        addStyleToRow(row, 1, 5, '92D050', 11)
        data.banktransaction.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                item?.bank,
                item?.accountnumber,
                item?.taxdeducted,
            ])
        })
    }
    if (data?.vehicle) {
        var row = worksheet.addRow([
            "VEHICLE",
            "ACTIVITY TYPE",
            "VEHICLE TYPE",
            "REGISTRATION No",
            "TAX DEDUCTED",
        ])
        addStyleToRow(row, 1, 5, '92D050', 11)
        data.vehicle.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                item?.vehicle,
                item?.registrationnumber,
                item?.taxdeducted,
            ])
        })
    }
    if (data?.utilities) {
        var row = worksheet.addRow([
            "UTILITIES",
            "UTILITIES TYPE",
            "PROVIDER",
            "CONSUMER / REGISTRATION No",
            "TAX DEDUCTED",
        ])
        addStyleToRow(row, 1, 5, '92D050', 11)
        data.utilities.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                item?.provider,
                item?.consumerORregistrationnumber,
                item?.taxdeducted,
            ])
        })
    }
    if (data?.others) {
        var row = worksheet.addRow([
            "OTHER",
            "DESCRIPTION",
            null,
            null,
            "AMOUNT",
        ])
        addStyleToRow(row, 1, 5, '92D050', 11)
        worksheet.addRows([
            [
                null,
                "Tax paid at the time of property transaction - Purchase",
                null,
                null,
                data?.others.taxpaidforpropertytransaction_purchase,
            ],
            [
                null,
                "Tax paid at the time of property transaction - Sale",
                null,
                null,
                data?.others.taxpaidforpropertytransaction_sale,
            ],
            [
                null,
                "Tax paid on educational institution(e.g School) Fee",
                null,
                null,
                data?.others.taxpaidoneducationalinstitution,
            ],
            [
                null,
                "Withdrawl of funds from voluntary Pension Scheme",
                null,
                null,
                data?.others.withdrawaloffundsfromvoluntarypensionscheme,
            ],
            [
                null,
                "Tax paid on air tickets",
                null,
                null,
                data?.others.taxpaidonairtickets,
            ],
            [
                null,
                "Fucntions And Gathering",
                null,
                null,
                data?.others.functionsorgathering,
            ],
            [
                null,
                "Tax Refund from prior years",
                null,
                null,
                data?.others.taxrefundfromprioryears,
            ],
        ])
    }
}
exports.getWealthStatementOutput = (workbook, data) => {
    const worksheet = workbook.addWorksheet('Wealth Statement')

    worksheet.getColumn('A').width = 20
    worksheet.getColumn('B').width = 36
    worksheet.getColumn('C').width = 20
    worksheet.getColumn('D').width = 25

    console.log("data,", data)
    if (data?.property) {
        var row = worksheet.addRow([
            "PROPERTY",
            "PROPERTY TYPE",
            "ADDRESS",
            "COST",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.property.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                item?.address,
                item?.purchasecost,
            ])
        })
    }
    if (data?.vehicle) {
        var row = worksheet.addRow([
            "VEHICLE",
            "VEHICLE TYPE",
            "REGISTRATION No",
            "COST",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.vehicle.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.typeofvehicle,
                item?.registrationnumber,
                item?.purchasecost,
            ])
        })
    }
    if (data?.bankaccount) {
        var row = worksheet.addRow([
            "BANK ACCOUNTS",
            "BANK",
            "ACCOUNT No",
            "BALANCE",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.bankaccount.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                item?.accountnumber,
                item?.balance,
            ])
        })
    }
    if (data?.insurance) {
        var row = worksheet.addRow([
            "INSURANCE",
            "COMPANY NAME",
            "DESCRIPTION",
            "TOTAL PAID INCURRANCE",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.insurance.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.companyname,
                item?.description,
                item?.totalinsurancepremiumpaid,
            ])
        })
    }
    // POSSESSIONS IS MISSING
    // if (data?.bankaccount) {
    //     var row = worksheet.addRow([
    //         "POSSESSIONS",
    //         "POSSESSION TYPE",
    //         "DESCRIPTION",
    //         "ASSET COST",
    //     ])
    //     addStyleToRow(row, 1, 4, '92D050', 11)
    //     data.bankaccount.data.forEach(item => {
    //         worksheet.addRow([
    //             null,
    //             item?.type,
    //             item?.accountnumber,
    //             item?.balance,
    //         ])
    //     })
    // }
    if (data?.otherasset) {
        var row = worksheet.addRow([
            "OTHER ASSETS",
            "TRANSACTION TYPE",
            "DESCRIPTION",
            "AMOUNT",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.otherasset.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                item?.description,
                item?.amount,
            ])
        })
    }
    if (data?.foreignasset) {
        var row = worksheet.addRow([
            "FOREIGN ASSET",
            "DESCRIPTION",
            null,
            "ASSET COST",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.foreignasset.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.description,
                null,
                item?.assetcost,
            ])
        })
    }
    if (data?.cash) {
        var row = worksheet.addRow([
            "CASH",
            null,
            null,
            "CASH BALANCE",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        worksheet.addRow([
            null,
            null,
            null,
            data?.cash?.cash,
        ])
    }
    if (data?.bankloan) {
        var row = worksheet.addRow([
            "BANK LOAN",
            "BANK",
            null,
            "OUTSTANDING LOAN",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.bankloan.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                null,
                item?.outstandingloan,
            ])
        })
    }
    if (data?.otherliabilities) {
        var row = worksheet.addRow([
            "OTHER LIABILITIES",
            "LIABILITIES TYPE",
            "DESCRIPTION",
            "AMOUNT",
        ])
        addStyleToRow(row, 1, 4, '92D050', 11)
        data.otherliabilities.data.forEach(item => {
            worksheet.addRow([
                null,
                item?.type,
                item?.description,
                item?.amount,
            ])
        })
    }

}

exports.getExpenseOutput = (Workbook, expenses) => {
    const taxcreditsworksheet = Workbook.addWorksheet('Expenses')
    var row = taxcreditsworksheet.addRow([
        "EXPENSE",
        "AMOUNT",
    ])
    addStyleToRow(row, 1, 2, '92D050', 11)
    taxcreditsworksheet.getColumn('A').width = 30
    taxcreditsworksheet.getColumn('B').width = 20
    taxcreditsworksheet.addRows([
        [
            "Rent", expenses?.rent
        ],
        [
            "Donation,Zakat, Annuity Profit", expenses?.donationORzakatORannuityORprofit
        ],
        [
            "Educational", expenses?.educational
        ],
        [
            "Function Or Gathering", expenses?.functionsORgathering
        ],
        [
            "Gas", expenses?.gas
        ],
        [
            "Gift", expenses?.gift
        ],
        [
            "Income Tax", expenses?.incometax
        ],
        [
            "Interest Premium", expenses?.insurancepremium
        ],
        [
            "Interest Expense", expenses?.interestexpense
        ],
        [
            "Medical", expenses?.medical
        ],
        [
            "Peronsal Or Household Expense", expenses?.personalORhouseholdexpense
        ],
        [
            "Telephone", expenses?.telephones
        ],
        [
            "Vehicle Running Or Maintenance", expenses?.vehiclerunningORmaintenance
        ],
        [
            "Water", expenses?.water
        ],
        [
            "Fines,Rates,Taxes,Charge,Cess", expenses?.finesORratesORtaxesORchargeORcess
        ],
    ])
}
