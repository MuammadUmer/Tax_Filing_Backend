const SchemaValidator = require('../middlewares/schemaValidator');
const validateRequest = SchemaValidator(true);
const incomeController = require("../controllers/income.controller")
const tokenHandler = require('../middlewares/tokenHandler')
const config = require('../configs/config')

module.exports = router => {
    router.get('/' + config.environment + '/user/session', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.checkSession)
    // router.post(config.environment + '/user/login', validateRequest, loginController.login)
    // salary routes
    router.post('/' + config.environment + '/session/salary', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveSalary)
    router.get('/' + config.environment + '/session/salary/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getSalary)

    router.post('/' + config.environment + '/session/pension', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.savePension)
    router.get('/' + config.environment + '/session/pension/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getPension)

    router.post('/' + config.environment + '/session/agriculture', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveAgriculture)
    router.get('/' + config.environment + '/session/agriculture/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getAgriculture)

    router.post('/' + config.environment + '/session/property/rentreceived', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.savePropertyRentReceived)
    router.get('/' + config.environment + '/session/property/rentreceived/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getPropertyRentReceived)

    router.post('/' + config.environment + '/session/property/gainonsale', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveGainOnSaleOfProperty)
    router.get('/' + config.environment + '/session/property/gainonsale/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getGainOnSaleOfProperty)

    router.post('/' + config.environment + '/session/profitonsaving/bankdeposit', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveProfitOnSaving_BankDeposit)
    // router.put('/' + config.environment + '/session/profitonsaving/bankdeposit', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.updateProfitOnSaving_BankDeposit)
    router.delete('/' + config.environment + '/session/profitonsaving/bankdeposit', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeProfitOnSaving_BankDeposit)
    router.get('/' + config.environment + '/session/profitonsaving/bankdeposit/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getProfitOnSaving_BankDeposit)

    router.post('/' + config.environment + '/session/profitonsaving/govtscheme', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveProfitOnSaving_GovtScheme)
    // router.put('/' + config.environment + '/session/profitonsaving/govtscheme', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.updateProfitOnSaving_GovtScheme)
    // router.delete('/' + config.environment + '/session/profitonsaving/govtscheme', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeProfitOnSaving_GovtScheme)
    router.get('/' + config.environment + '/session/profitonsaving/govtscheme/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getProfitOnSaving_GovtScheme)

    router.post('/' + config.environment + '/session/profitonsaving/behbood', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveProfitOnSaving_behbood)
    router.get('/' + config.environment + '/session/profitonsaving/behbood/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getProfitOnSaving_behbood)

    router.post('/' + config.environment + '/session/profitonsaving/pensionbenefit', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveProfitOnSaving_PensionBenefit)
    router.get('/' + config.environment + '/session/profitonsaving/pensionbenefit/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getProfitOnSaving_PensionBenefit)

    router.post('/' + config.environment + '/session/otherincome', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveOtherIncome)
    // router.put('/' + config.environment + '/session/otherincome', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.updateOtherIncome)
    // router.delete('/' + config.environment + '/session/otherincome', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeOtherIncome)
    router.get('/' + config.environment + '/session/otherincome/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getOtherIncome)

    router.post('/' + config.environment + '/session/commission', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveCommission)
    router.get('/' + config.environment + '/session/commission/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getCommission)

    router.post('/' + config.environment + '/session/aop', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveAOP)
    // router.put('/' + config.environment + '/session/aop', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.updateAOP)
    // router.delete('/' + config.environment + '/session/aop', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeAOP)
    router.get('/' + config.environment + '/session/aop/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getAOP)

    router.post('/' + config.environment + '/session/dividend', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveDividend)
    router.get('/' + config.environment + '/session/dividend/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getDividend)

    router.post('/' + config.environment + '/session/capitalgain', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveCapitalGain)
    router.get('/' + config.environment + '/session/capitalgain/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getCapitalGain)

    router.post('/' + config.environment + '/session/businessorservices', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveBusinessOrServices)
    router.delete('/' + config.environment + '/session/businessorservices', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeBusinessOrServices)
    router.get('/' + config.environment + '/session/businessorservices/:type/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getBusinessOrServices)

    router.post('/' + config.environment + '/session/freelanceservices', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveFreelanceServices)
    router.delete('/' + config.environment + '/session/freelanceservices', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeFreelanceServices)
    router.get('/' + config.environment + '/session/freelanceservices/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getFreelanceServices)

    router.post('/' + config.environment + '/session/professionalservices', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveProfessionalServices)
    router.delete('/' + config.environment + '/session/professionalservices', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeProfessionalServices)
    router.get('/' + config.environment + '/session/professionalservices/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getProfessionalServices)

    router.post('/' + config.environment + '/session/taxcredits', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveTaxCredit)
    router.get('/' + config.environment + '/session/taxcredits/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getTaxCredit)

    // Get All Tax Deducted
    router.get('/' + config.environment + '/session/taxdeducted/all/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getAllTaxDeducted)

    router.post('/' + config.environment + '/session/taxdeducted/banktransaction', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveTaxDeducted_BankTransaction)
    router.delete('/' + config.environment + '/session/taxdeducted/banktransaction', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeTaxDeducted_BankTransaction)
    router.get('/' + config.environment + '/session/taxdeducted/banktransaction/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getTaxDeducted_BankTransaction)

    router.post('/' + config.environment + '/session/taxdeducted/vehicle', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveTaxDeducted_Vehicle)
    router.delete('/' + config.environment + '/session/taxdeducted/vehicle', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeTaxDeducted_Vehicle)
    router.get('/' + config.environment + '/session/taxdeducted/vehicle/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getTaxDeducted_Vehicle)

    router.post('/' + config.environment + '/session/taxdeducted/utilities', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveTaxDeducted_Utilities)
    router.delete('/' + config.environment + '/session/taxdeducted/utilities', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeTaxDeducted_Utilities)
    router.get('/' + config.environment + '/session/taxdeducted/utilities/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getTaxDeducted_Utilities)

    router.post('/' + config.environment + '/session/taxdeducted/others', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveTaxDeducted_Others)
    router.get('/' + config.environment + '/session/taxdeducted/others/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getTaxDeducted_Others)

    // Weatlh Statement
    router.get('/' + config.environment + '/session/wealthstatement/all/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getAllWealthStatement)

    router.post('/' + config.environment + '/session/wealthstatement/property', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_Property)
    router.delete('/' + config.environment + '/session/wealthstatement/property', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_Property)
    router.get('/' + config.environment + '/session/wealthstatement/property/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_Property)

    router.post('/' + config.environment + '/session/wealthstatement/vehicle', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_Vehicle)
    router.delete('/' + config.environment + '/session/wealthstatement/vehicle', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_Vehicle)
    router.get('/' + config.environment + '/session/wealthstatement/vehicle/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_Vehicle)

    router.post('/' + config.environment + '/session/wealthstatement/bankaccount', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_BankAccount)
    router.delete('/' + config.environment + '/session/wealthstatement/bankaccount', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_BankAccount)
    router.get('/' + config.environment + '/session/wealthstatement/bankaccount/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_BankAccount)

    router.post('/' + config.environment + '/session/wealthstatement/insurance', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_Insurance)
    router.delete('/' + config.environment + '/session/wealthstatement/insurance', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_Insurance)
    router.get('/' + config.environment + '/session/wealthstatement/insurance/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_Insurance)

    router.post('/' + config.environment + '/session/wealthstatement/possession', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_Possession)
    router.delete('/' + config.environment + '/session/wealthstatement/possession', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_Possession)
    router.get('/' + config.environment + '/session/wealthstatement/possession/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_Possession)

    router.post('/' + config.environment + '/session/wealthstatement/foreignasset', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_ForiegnAsset)
    router.delete('/' + config.environment + '/session/wealthstatement/foreignasset', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_ForiegnAsset)
    router.get('/' + config.environment + '/session/wealthstatement/foreignasset/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_ForiegnAsset)

    router.post('/' + config.environment + '/session/wealthstatement/otherassets', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_OtherAssets)
    router.delete('/' + config.environment + '/session/wealthstatement/otherassets', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_OtherAssets)
    router.get('/' + config.environment + '/session/wealthstatement/otherassets/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_OtherAssets)

    router.post('/' + config.environment + '/session/wealthstatement/bankloan', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_BankLoan)
    router.delete('/' + config.environment + '/session/wealthstatement/bankloan', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_BankLoan)
    router.get('/' + config.environment + '/session/wealthstatement/bankloan/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_BankLoan)

    router.post('/' + config.environment + '/session/wealthstatement/otherliabilities', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_OtherLiabilities)
    router.delete('/' + config.environment + '/session/wealthstatement/otherliabilities', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.removeWealthStatement_OtherLiabilities)
    router.get('/' + config.environment + '/session/wealthstatement/otherliabilities/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_OtherLiabilities)

    router.post('/' + config.environment + '/session/wealthstatement/cash', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveWealthStatement_Cash)
    router.get('/' + config.environment + '/session/wealthstatement/cash/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getWealthStatement_Cash)

    router.post('/' + config.environment + '/session/expenses', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveExpenses)
    router.get('/' + config.environment + '/session/expenses/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getExpenses)

    router.post('/' + config.environment + '/session/incomesselected', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveIncomeSelected)
    router.get('/' + config.environment + '/session/incomesselected/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getIncomeSelected)

    router.post('/' + config.environment + '/session/businessincomesselected', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveBusinessIncomeSelected)
    router.get('/' + config.environment + '/session/businessincomesselected/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getBusinessIncomeSelected)

    router.post('/' + config.environment + '/session/personalinformationyear', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.savePersonalInformationYear)
    router.get('/' + config.environment + '/session/personalinformationyear/:sessionid', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getPersonalInformationYear)

    router.post('/' + config.environment + '/session/lastworkingpoint', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.saveLastWorkingPoint)
    router.get('/' + config.environment + '/session/lastworkingpoint', validateRequest, incomeController.saveIncomeInformationLimiter, tokenHandler.authenticateToken, incomeController.getLastWorkingPoint)

}