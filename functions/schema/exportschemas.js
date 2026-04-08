const authencationmodule = require('./authentication.schema')
const fbrprofilemodule = require('./fbrProfile.schema')
const incomemodule = require('./income.schema')
const imagesmodule = require('./images.schema')

module.exports = {
    '/dev/user/register': authencationmodule.registrationSchema,

    '/dev/user/login': authencationmodule.loginSchema,

    '/dev/session/salary': incomemodule.salaryOption,

    '/dev/session/pension': incomemodule.pension,

    '/dev/session/agriculture': incomemodule.agriculture,

    '/dev/session/property/rentreceived': incomemodule.propertyRent,

    '/dev/session/property/gainonsale': incomemodule.propertySale,

    '/dev/session/profitonsaving/bankdeposit': incomemodule.profitonbankdeposite,

    '/dev/session/profitonsaving/govtscheme': incomemodule.govtScheme,

    '/dev/session/profitonsaving/behbood': incomemodule.behbood,

    '/dev/session/profitonsaving/pensionbenefit': incomemodule.pensionerBenefit,

    '/dev/session/otherincome': incomemodule.otherIncome,

    '/dev/session/commission': incomemodule.commission,

    '/dev/session/aop': incomemodule.shareofpartnershipORaop,

    '/dev/session/divident': incomemodule.divident,

    '/dev/session/capitalgain': incomemodule.capitalgain,

    '/dev/session/businessorservices': incomemodule.BusinessORprossionalservices,
    '/dev/session/freelanceservices': incomemodule.BusinessORprossionalservices,
    '/dev/session/professionalservices': incomemodule.BusinessORprossionalservices,

    '/dev/session/taxcredits': incomemodule.taxcredit,

    '/dev/session/taxdeducted/banktransaction': incomemodule.taxdeduducted_banktransaction,
    '/dev/session/taxdeducted/vehicle': incomemodule.taxdeduducted_vehicle,
    '/dev/session/taxdeducted/utilities': incomemodule.taxdeduducted_utilities,
    '/dev/session/taxdeducted/others': incomemodule.taxdeduducted_others,

    '/dev/session/wealthstatement/property': incomemodule.wealthstatement_property,
    '/dev/session/wealthstatement/vehicle': incomemodule.wealthstatement_vehicle,
    '/dev/session/wealthstatement/bankaccount': incomemodule.wealthstatement_bankaccount,
    '/dev/session/wealthstatement/insurance': incomemodule.wealthstatement_insurance,
    '/dev/session/wealthstatement/possession': incomemodule.wealthstatement_possession,
    '/dev/session/wealthstatement/foreignasset': incomemodule.wealthstatement_foreignasset,
    '/dev/session/wealthstatement/cash': incomemodule.wealthstatement_cash,
    '/dev/session/wealthstatement/otherassets': incomemodule.wealthstatement_otherasset,
    '/dev/session/wealthstatement/bankloan': incomemodule.wealthstatement_bankloan,
    '/dev/session/wealthstatement/otherliabilities': incomemodule.wealthstatement_otherliabilities,

    '/dev/session/expenses': incomemodule.expenses,

    '/dev/session/incomesselected': incomemodule.incomesselected,
    '/dev/session/businessincomesselected': incomemodule.businessincomesselected,

    '/dev/session/personalinformationyear': incomemodule.personalinformationyear,

    '/dev/session/lastworkingpoint': incomemodule.lastworkingpoint,

    '/dev/upload/images/cnic': imagesmodule.cnicSchema,

    '/dev/user/irisprofile': fbrprofilemodule.updateIrisProfile,



}