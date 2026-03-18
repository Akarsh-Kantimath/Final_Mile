import { test, expect } from '../fixtures/pageFixtures';
import { BeneficiaryPage } from '../pages/beneficiaries/BeneficiaryPage';
import beneficiaryData from '../test-data/qa/beneficiary.json';
import testData from '../test-data/qa/testdata.json';

test('Add business beneficiary with IBAN ', async({page, authFlow, dashboardFlow, beneficiaryFlow})=> {
    await authFlow.login(testData.Account1);

    await dashboardFlow.gotoBeneficiariesPage();

    //Abstraction: Test does not know popup UI details
   await beneficiaryFlow.addIbanBusinessBeneficiary(beneficiaryData.Iban_Beneficiary);

    //Assertions using stored companyname
    const beneficiaryPage = new BeneficiaryPage(page);
    //Encapsulation: Access companyName via getter
    await beneficiaryPage.verifyBeneficiaryAddedAndRemoveIt(beneficiaryFlow.getCompanyName());

    await authFlow.logout();
});

test('Add business beneficiary with Account Number ', async({page, authFlow, dashboardFlow, beneficiaryFlow})=> {
    await authFlow.login(testData.Account1);

    await dashboardFlow.gotoBeneficiariesPage();

    //Abstraction: Test does not know popup UI details
    await beneficiaryFlow.addAccountNumberBusinessBeneficiary(beneficiaryData.Accountnumber_Beneficiary);

    //Assertions using stored companyname
    const beneficiaryPage = new BeneficiaryPage(page);
    //Encapsulation: Access companyName via getter
    await beneficiaryPage.verifyBeneficiaryAddedAndRemoveIt(beneficiaryFlow.getCompanyName());

    await authFlow.logout();
});

test('Add personal beneficairy with IBAN', async({page, authFlow, dashboardFlow, beneficiaryFlow})=> {
    await authFlow.login(testData.Account1);

    await dashboardFlow.gotoBeneficiariesPage();

    await beneficiaryFlow.addIbanPersonalBeneficiary(beneficiaryData.Iban_Beneficiary);

    const beneficairyPage = new BeneficiaryPage(page);
    await beneficairyPage.verifyBeneficiaryAddedAndRemoveIt(beneficiaryFlow.getFirstName());

    await authFlow.logout();

})

test('Add personal beneficiary with Account Number ', async({page, authFlow, dashboardFlow, beneficiaryFlow})=> {
    await authFlow.login(testData.Account1);

    await dashboardFlow.gotoBeneficiariesPage();
    await beneficiaryFlow.addAccountNumberPersonalBeneficiary(beneficiaryData.Accountnumber_Beneficiary);
    const beneficiaryPage = new BeneficiaryPage(page);
    await beneficiaryPage.verifyBeneficiaryAddedAndRemoveIt(beneficiaryFlow.getFirstName());

    await authFlow.logout();
});
