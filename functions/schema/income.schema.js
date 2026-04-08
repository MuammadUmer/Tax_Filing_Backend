const Joi = require('joi');
const regexMobile = /^((\+92)|(0092))-{0,1}\d{3}-{0,1}\d{7}$|^\d{11}$|^\d{4}-\d{7}$/i

const salaryOption = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    annualsalary: Joi.number().min(1).required(),
    taxdeductedbyemployer: Joi.number().min(1).required(),
    tAandDA: Joi.number().min(1),
    medicalAllowance: Joi.number().min(1),
    providentFund: Joi.number().min(1),
    bonus: Joi.number().min(1),
    advanceOption: Joi.boolean().required(),
    vehicleProvided: Joi.boolean().required(), //type: Joi.number().required().valid(1, 2, 3),
    costOfVehicle: Joi.number().greater(0).when("vehicleProvided", { "is": true, "then": Joi.required(), "otherwise": Joi.forbidden() }),
    vehicleProvidedDate: Joi.date().max(new Date().toDateString()).iso().when("vehicleProvided", { "is": true, "then": Joi.required(), "otherwise": Joi.forbidden() }),
    providentOrgratuityFunds: Joi.number().min(1),
    taxSalaryBorne: Joi.number().min(1),
});

const pension = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    pension: Joi.number().min(1).required(),
});

const agriculture = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    agriculture: Joi.number().min(1).required(),
});

const propertyRent = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    rentReceived: Joi.number().min(1).required(),
    rentExpense: Joi.number().min(1),
    taxdeducted: Joi.number().min(1).when("TenantDeductedTax", { is: true, then: Joi.required(), otherwise: Joi.forbidden() }),
    TenantDeductedTax: Joi.boolean().required(),
});
//         purchasecost: Joi.number().min(1).when(["salevalue", "addressorlocation"], { "is":(salevalue,addressorlocation)=> salevalue || addressorlocation, "then": Joi.required(), "otherwise": Joi.forbidden() }),

const propertySale = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    purchaseandsold: Joi.object().keys({
        purchasecost: Joi.number().min(1),
        salevalue: Joi.number().min(1),
        addressorlocation: Joi.string(),
    }).and('purchasecost', 'salevalue', 'addressorlocation'),
    holdingperiodbetween1and2: Joi.object().keys({
        purchasecost: Joi.number().min(1),
        salevalue: Joi.number().min(1),
        addressorlocation: Joi.string(),
    }).and('purchasecost', 'salevalue', 'addressorlocation'),
    holdingperiodbetween2and3: Joi.object().keys({
        purchasecost: Joi.number().min(1),
        salevalue: Joi.number().min(1),
        addressorlocation: Joi.string(),
    }).and('purchasecost', 'salevalue', 'addressorlocation'),
    holdingperiodbetween3and4: Joi.object().keys({
        purchasecost: Joi.number().min(1),
        salevalue: Joi.number().min(1),
        addressorlocation: Joi.string(),
    }).and('purchasecost', 'salevalue', 'addressorlocation'),
    holdingperiodgreaterthan4: Joi.object().keys({
        purchasecost: Joi.number().min(1),
        salevalue: Joi.number().min(1),
        addressorlocation: Joi.string(),
    }).and('purchasecost', 'salevalue', 'addressorlocation')
});

// 5:
const profitonbankdeposite = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    bankDepositData: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        bankname: Joi.string().required(),
        accountnumber: Joi.string().required(),
        profitamount: Joi.number().min(1).required(),
        taxdeducted: Joi.number().min(1).required(),
    })).required("Data is required")
});

const govtScheme = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    govtSchemeData: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        profitamount: Joi.number().min(0).required(),
        taxdeducted: Joi.number().min(0).required(),
    })).required("Data is required")
});

const behbood = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    behboodincome: Joi.number().min(0).required(),
});

const pensionerBenefit = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    pensionerincome: Joi.number().min(1).required(),
});

// 6:
const otherIncome = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    otherincomes: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        inflowtype: Joi.string().required(),
        amount: Joi.number().min(1).required(),
        description: Joi.string().required(),
    })).required("Data is required")
});

// 7:
const commission = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    lifeinsuranceagent: Joi.object().keys({
        amount: Joi.number().min(1),
        taxdeducted: Joi.number().min(1),
        expense: Joi.number().min(1),
    }).and('amount', 'taxdeducted', 'expense'),
    insuranceagentgeneralOrother: Joi.object().keys({
        amount: Joi.number().min(1),
        taxdeducted: Joi.number().min(1),
        expense: Joi.number().min(1),
    }).and('amount', 'taxdeducted', 'expense'),
    realstateORtravelagent: Joi.object().keys({
        amount: Joi.number().min(1),
        taxdeducted: Joi.number().min(1),
        expense: Joi.number().min(1),
    }).and('amount', 'taxdeducted', 'expense'),
    serviceORconsultancy: Joi.object().keys({
        amount: Joi.number().min(1),
        taxdeducted: Joi.number().min(1),
        expense: Joi.number().min(1),
    }).and('amount', 'taxdeducted', 'expense'),
    othercommissions: Joi.object().keys({
        amount: Joi.number().min(1),
        taxdeducted: Joi.number().min(1),
        expense: Joi.number().min(1),
    }).and('amount', 'taxdeducted', 'expense')
});

// 8:
const shareofpartnershipORaop = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    aop: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        nameofpartnershipORaop: Joi.string().required(),
        profitfrompartnershipORaop: Joi.number().min(1).required(),
        shareofprofit: Joi.number().greater(0).max(100).required(),
    })).required("Data is required")
});

// :9
const dividend = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    dividendfrompowercompanies: Joi.number().min(1),
    dividendfromothercompaniesandstockfunds: Joi.number().min(1),
    dividendfromcompanywherenotaxpayable: Joi.number().min(1),
});

const capitalgain = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    netcapitalgain: Joi.number().min(1),
    CGTliability: Joi.number().min(1),
    taxdeducted: Joi.number().min(1),
    costofsahresORmutualfunds: Joi.number().min(1),
});

// 10:      11:     12:
const BusinessORprossionalservices = Joi.object().keys({
    // revenue: Joi.number().min(0).required(),
    // totalexpense: Joi.number().min(0),
    // balancesheet: Joi.number().min(0),
    // otheradjestabletaxes: Joi.number().min(0),
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    type: Joi.string().required().valid('Trader-Shop', 'Dealers', 'Wholesalers-Supplier', 'Manufacturers', 'Imports', 'Exports', 'Freelance Service', 'Doctor', 'Lawyer', 'Engineer-Architect', 'Accountant', 'Tutor-Trainee-Coach', 'Management Consultant', 'Other Professionals'),
    // revenueType: Joi.number().required("Revenue Type is required").valid(1, 2, 3),
    moreOptionAdvanceTaxes: Joi.boolean().required(),
    moreOptionsDirectExpense: Joi.boolean().required(),
    moreOptionsInDirectExpense: Joi.boolean().required(),
    moreOptionsTotalAssets: Joi.boolean().required(),
    moreOptionsTotalLiabilities: Joi.boolean().required(),
    revenueadditional: Joi.object().keys({
        revenueType: Joi.number().required("Revenue Type is required").valid(1, 2, 3),
        allcientdudctedwithholdingtax: Joi.object().keys({
            revenue: Joi.number().min(1).required(),
            taxdeducted: Joi.number().min(1).required(),
            taxrate: Joi.number().greater(0).max(100).required(),
        }).when("revenueType", { is: 1, then: Joi.required(), otherwise: Joi.forbidden() }),
        noneofclientsdeductedwithholdingtax: Joi.object().keys({
            revenue: Joi.number().min(1).required(),
        }).when("revenueType", { is: 2, then: Joi.required(), otherwise: Joi.forbidden() }),
        someclientdudctedwithholdingtax: Joi.object().keys({
            revenueonwhichtaxdeduted: Joi.object().keys({
                revenue: Joi.number().min(1).required(),
                taxdeducted: Joi.number().min(1).required(),
                taxrate: Joi.number().greater(0).max(100).required(),
            }).required(),
            revenueonwhichtaxnotdeduted: Joi.object().keys({
                revenue: Joi.number().min(1).required(),
            }).required()
        }).when("revenueType", { is: 3, then: Joi.required(), otherwise: Joi.forbidden() })
    }),
    totalexpenseadditional: Joi.object().keys({
        directexpense: Joi.object().keys({
            costofsales: Joi.number().min(1),
            salaries: Joi.number().min(1),
            rent: Joi.number().min(1),
            freightandtransportation: Joi.number().min(1),
            otherbusinessexpense: Joi.number().min(1),
        }),
        indirectexpense: Joi.object().keys({
            salariesAndwagesAndbenefits: Joi.number().min(1),
            rent: Joi.number().min(1),
            travelingORcommunication: Joi.number().min(1),
            utilities: Joi.number().min(1),
            repairandmaintenace: Joi.number().min(1),
            legalandprofessional: Joi.number().min(1),
            depreciation: Joi.number().min(1),
            otherindirectexpense: Joi.number().min(1),
        })
    }),
    balancesheetadditional: Joi.object().keys({
        totalassets: Joi.object().keys({
            plantORmachineryORequipmentORfurniture: Joi.number().min(1),
            advanceORdepositesORprepayments: Joi.number().min(1),
            stocksORstoresORspares: Joi.number().min(1),
            cashORbankbalance: Joi.number().min(1),
            otherassets: Joi.number().min(1),
        }),
        totalliabilities: Joi.object().keys({
            longtermborrowingsORdebitORloan: Joi.number().min(1),
            tradecreditorsORpayable: Joi.number().min(1),
            otherliabilities: Joi.number().min(1),
        }),
        totalcapital: Joi.number().min(1),
    }),
    otheradjestabletaxesadditional: Joi.object().keys({
        advancetaxpaid: Joi.number().min(1),
        adjestmentofearlierturnovertaxpaid: Joi.number().min(1),
        electricitybillofcommercialconsumer: Joi.number().min(1),
        electricitybillofindustrialconsumer: Joi.number().min(1),
        purchasebyretailer: Joi.number().min(1),
        purchasebydistributerORdealerORwholesalers: Joi.number().min(1),
        issuanceORrenewaloflicensetodealerORcomission: Joi.number().min(1),
        WHTaxonimportofrawmaterial: Joi.number().min(1),
    })

});
const revenuefromservies = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    allcientdudctedwithholdingtax: Joi.object().keys({
        revenue: Joi.number().min(0).required(),
        taxdeducted: Joi.number().min(0).required(),
        taxrate: Joi.number().greater(0).max(100).required(),
    }),
    noneofclientsdeductedwithholdingtax: Joi.object().keys({
        revenue: Joi.number().min(0).required(),
    }),
    somecientdudctedwithholdingtax: Joi.object().keys({
        revenueonwhichtaxdeduted: Joi.object().keys({
            revenue: Joi.number().min(0).required(),
            taxdeducted: Joi.number().min(0).required(),
            taxrate: Joi.number().greater(0).max(100).required(),
        }),
        revenueonwhichtaxnotdeduted: Joi.object().keys({
            revenue: Joi.number().min(0).required(),
        })
    })
});

const tatalexpensefromservices = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    directexpense: Joi.object().keys({
        costofsales: Joi.number().min(0).required(),
        salaries: Joi.number().min(0).required(),
        rent: Joi.number().min(0).required(),
        freightandtransportation: Joi.number().min(0).required(),
        otherbusinessexpense: Joi.number().min(0),
    }),
    indirectexpense: Joi.object().keys({
        salariesAndwagesAndbenefits: Joi.number().min(0).required(),
        rent: Joi.number().min(0).required(),
        travelingORcommunication: Joi.number().min(0).required(),
        utilities: Joi.number().min(0).required(),
        repairandmaintenace: Joi.number().min(0).required(),
        legalandprofessional: Joi.number().min(0).required(),
        depreciation: Joi.number().min(0).required(),
        otherindirectexpense: Joi.number().min(0).required(),
    })
});
const balacesheetfromservices = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    totalassets: Joi.object().keys({
        plantORmachineryORequipmentORfurniture: Joi.number().min(0).required(),
        advanceORdepositesORprepayments: Joi.number().min(0).required(),
        stocksORstoresORspares: Joi.number().min(0).required(),
        cashORbankbalance: Joi.number().min(0).required(),
        otherassets: Joi.number().min(0),
    }),
    totalliabilities: Joi.object().keys({
        longtermborrowingsORdebitORloan: Joi.number().min(0).required(),
        otherliabilities: Joi.number().min(0).required(),
        tradecreditorsORpayable: Joi.number().min(0).required(),
    }),
    totalcapital: Joi.number().min(0).required(),
});

const totaladjestabletaxesfromservices = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    advancetaxpaid: Joi.number().min(0).required(),
    adjestmentofearlierturnovertaxpaid: Joi.number().min(0).required(),
    electricitybillofcommercialconsumer: Joi.number().min(0).required(),
    electricitybillofindustrialconsumer: Joi.number().min(0).required(),
    purchasebyretailer: Joi.number().min(0).required(),
    purchasebydistributerORdealerORwholesalers: Joi.number().min(0).required(),
    issuanceORrenewaloflicensetodealerORcomission: Joi.number().min(0).required(),
    WHTaxonimportofrawmaterial: Joi.number().min(0).required(),
});

const taxcredit = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    crossedchequetocharityinstitution: Joi.number().min(1),
    investmentinsharesORmutualfundsORlifeinsurancepremium: Joi.number().min(1),
    investmentinapprovedpensionfunds: Joi.number().min(1),
    interestORrentonhouesrent: Joi.number().min(1),
    paytohealthinsurancepremium: Joi.number().min(1),
});

const taxdeduducted = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    banktransaction: Joi.object().keys({
        transactiontype: Joi.string().required(),
        selectbank: Joi.string().required(),
        accountnumber: Joi.number().required(),
        taxdeducted: Joi.number().required(),
    }),
    vehicle: Joi.object().keys({
        activitytype: Joi.string().required(),
        typeofvehicle: Joi.string().required(),
        registrationnumber: Joi.string().required(),
        taxdeducted: Joi.number().required(),
    }),
    utilities: Joi.object().keys({
        typeofutilityservice: Joi.string().required(),
        provider: Joi.string().required(),
        consumerORregistrationnumber: Joi.string().required(),
        taxdeducted: Joi.number().required(),
    }),
    others: Joi.object().keys({
        taxpaidforpropertytransaction_purchase: Joi.number(),
        taxpaidforpropertytransaction_sale: Joi.number(),
        taxpaidoneducationalinstitution: Joi.number(),
        taxpaidonairtickets: Joi.number(),
        functionsorgathering: Joi.number(),
        withdrawaloffundsfromvoluntarypensionscheme: Joi.number(),
        taxrefundfromprioryears: Joi.number(),
    }),
});
const taxdeduducted_banktransaction = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        bank: Joi.string().required(),
        accountnumber: Joi.string().required(),
        taxdeducted: Joi.number().min(1).required(),
    })).required("Data is required")
});
const taxdeduducted_vehicle = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        vehicle: Joi.string().required(),
        registrationnumber: Joi.string().required(),
        taxdeducted: Joi.number().min(1).required(),
    })).required("Data is required")
});
const taxdeduducted_utilities = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        provider: Joi.string().required(),
        consumerORregistrationnumber: Joi.string().required(),
        taxdeducted: Joi.number().min(1).required(),
    })).required("Data is required")
});
const taxdeduducted_others = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    taxpaidforpropertytransaction_purchase: Joi.number().min(1),
    taxpaidforpropertytransaction_sale: Joi.number().min(1),
    taxpaidoneducationalinstitution: Joi.number().min(1),
    taxpaidonairtickets: Joi.number().min(1),
    functionsorgathering: Joi.number().min(1),
    withdrawaloffundsfromvoluntarypensionscheme: Joi.number().min(1),
    taxrefundfromprioryears: Joi.number().min(1),
});

const wealthstatement = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    assets: Joi.object().keys({
        property: Joi.object().keys({
            type: Joi.string().required(),
            address: Joi.string().required(),
            purchasecost: Joi.number().required(),
        }),
        bankaccount: Joi.object().keys({
            banktype: Joi.string().required(),
            accountnumber: Joi.number().required(),
            balance: Joi.number().required(),
        }),
        vehicle: Joi.object().keys({
            typeofvehicle: Joi.string().required(),
            registrationnumber: Joi.string().required(),
            purchasecost: Joi.number().required(),
        }),
        insurance: Joi.object().keys({
            companyname: Joi.string().required(),
            description: Joi.string().required(),
            totalinsurancepremiumpaid: Joi.number().required(),
        }),
        possesion: Joi.object().keys({
            possessiontype: Joi.string().required(),
            description: Joi.string().required(),
            assetcost: Joi.number().required(),
        }),
        foreignasset: Joi.object().keys({
            description: Joi.string().required(),
            assetcost: Joi.number().required(),
        }),
        cash: Joi.number().required(),
        otherassets: Joi.object().keys({
            transactiontype: Joi.string().required(),
            description: Joi.string().required(),
            assetcost: Joi.number().required(),
        })
    }),
    liabilities: Joi.object().keys({
        otherliabilities: Joi.object().keys({
            liabilitytype: Joi.string().required(),
            description: Joi.string().required(),
            amount: Joi.number().required(),
        }),
        bankloan: Joi.object().keys({
            banktype: Joi.string().required(),
            outstandingloan: Joi.number().required(),
        })
    })
});
const wealthstatement_property = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        address: Joi.string().required(),
        purchasecost: Joi.number().min(1).required(),
    })).required("Data is required")
});
const wealthstatement_bankaccount = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        accountnumber: Joi.string().required(),
        balance: Joi.number().min(1).required(),
    })).required("Data is required")
});
const wealthstatement_vehicle = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        typeofvehicle: Joi.string().required(),
        registrationnumber: Joi.string().required(),
        purchasecost: Joi.number().min(1).required(),
    })).required("Data is required")
});
const wealthstatement_insurance = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        companyname: Joi.string().required(),
        description: Joi.string().required(),
        totalinsurancepremiumpaid: Joi.number().min(1).required(),
    })).required("Data is required")
});
const wealthstatement_possession = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        description: Joi.string().required(),
        assetcost: Joi.number().min(1).required(),
    })).required("Data is required")
});
const wealthstatement_foreignasset = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        description: Joi.string().required(),
        assetcost: Joi.number().min(1).required(),
    })).required("Data is required")
});
const wealthstatement_cash = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    cash: Joi.number().required(),
});
const wealthstatement_otherasset = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        description: Joi.string().required(),
        amount: Joi.number().min(1).required(),
    })).required("Data is required")
});
const wealthstatement_bankloan = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        outstandingloan: Joi.number().min(1).required(),
    })).required("Data is required")

});
const wealthstatement_otherliabilities = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    data: Joi.array().items(Joi.object().keys({
        recordid: Joi.number().required(),
        type: Joi.string().required(),
        description: Joi.string().required(),
        amount: Joi.number().required(),
    })).required("Data is required")
});


const expenses = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    rent: Joi.number().min(1),
    vehiclerunningORmaintenance: Joi.number().min(1),
    electricity: Joi.number().min(1),
    gas: Joi.number().min(1),
    medical: Joi.number().min(1),
    functionsORgathering: Joi.number().min(1),
    insurancepremium: Joi.number().min(1),
    interestexpense: Joi.number().min(1),
    travelling: Joi.number().min(1),
    finesORratesORtaxesORchargeORcess: Joi.number().min(1),
    incometax: Joi.number().min(1),
    water: Joi.number().min(1),
    telephones: Joi.number().min(1),
    educational: Joi.number().min(1),
    donationORzakatORannuityORprofit: Joi.number().min(1),
    personalORhouseholdexpense: Joi.number().min(1),
    gift: Joi.number().min(1),
});

const incomesselected = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    incomesselected: Joi.array().required()
});
const businessincomesselected = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    businessincomesselected: Joi.array().required().min(1).max(6).items(Joi.string().valid('Trader-Shop', 'Dealers', 'Wholesalers-Supplier', 'Manufacturers', 'Imports', 'Exports'))
});
const personalinformationyear = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    fullname: Joi.string().min(2).max(100).required('Full name required'),
    cnicnumber: Joi.string().max(15).when("nationality", { "is": 'pakistani', "then": Joi.required('Cnic number is required'), "otherwise": Joi.forbidden() }),
    passport: Joi.string().when("nationality", { "is": 'foreigner', "then": Joi.required('Passport Number is required'), "otherwise": Joi.forbidden() }),
    stayInPakistanForEmployment: Joi.boolean().when("nationality", { "is": 'foreigner', "then": Joi.required('stayInPakistanForEmployment is required'), "otherwise": Joi.forbidden() }),
    dateofbirth: Joi.date().max('1-1-2004').iso().required(),
    occupation: Joi.string().min(5).max(200).required('Occupation is required'),
    email: Joi.string().email().required('Email is required'),
    mobilenumber: Joi.string().regex(regexMobile).required(),
    nationality: Joi.string().required().valid('pakistani', 'foreigner'),
    residential: Joi.string().required().valid('resident', 'non-resident'),
    iscnic: Joi.boolean().required()
});
const lastworkingpoint = Joi.object().keys({
    sessionid: Joi.number().required().valid(2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022),
    lastworkingpoint: Joi.string().min(10).max(50).required('Last Working Point required'),
    lastpointname: Joi.string().min(3).max(100).required('Last Point Name required'),

});


module.exports = {
    salaryOption,
    pension,
    agriculture,
    propertyRent,
    propertySale,
    profitonbankdeposite,
    govtScheme,
    behbood,
    pensionerBenefit,
    otherIncome,
    commission,
    shareofpartnershipORaop,
    dividend,
    capitalgain,
    BusinessORprossionalservices,
    revenuefromservies,
    tatalexpensefromservices,
    balacesheetfromservices,
    totaladjestabletaxesfromservices,
    taxcredit,
    taxdeduducted,
    taxdeduducted_banktransaction,
    taxdeduducted_vehicle,
    taxdeduducted_utilities,
    taxdeduducted_others,
    wealthstatement,
    wealthstatement_bankaccount,
    wealthstatement_cash,
    wealthstatement_foreignasset,
    wealthstatement_insurance,
    wealthstatement_otherasset,
    wealthstatement_possession,
    wealthstatement_property,
    wealthstatement_vehicle,
    wealthstatement_bankloan,
    wealthstatement_otherliabilities,
    expenses,
    incomesselected,
    businessincomesselected,
    personalinformationyear,
    lastworkingpoint
}


