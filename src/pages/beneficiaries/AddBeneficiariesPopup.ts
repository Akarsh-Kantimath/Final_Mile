import { Page, Locator, expect } from "@playwright/test";
import { fakerData } from "../../utils/fakerUtils";
const fakeData = fakerData.createData();

export class AddBeneficiariesPopup {
    readonly page: Page;
    readonly addBeneficiaryButton: Locator;
    readonly anotherBeneficairyOption: Locator;
    readonly paysetClient: Locator;
    readonly addBeneficiaryHeader: Locator;
    readonly countrySelectionTextbox: Locator;
    readonly currencySelectionTextbox: Locator;
    readonly ibanTextfield: Locator;
    readonly bankCodeDisplay: Locator;
    readonly bankNameDisplay: Locator;
    readonly bankAddressDispaly: Locator;
    readonly accountNumberRadioCheck: Locator;
    readonly accountNumberTextfield: Locator;
    readonly sortCodeTextfield: Locator;
    readonly companyName: Locator;
    readonly cantFindAddress: Locator;
    readonly beneficiaryStreetAddress: Locator;
    readonly beneficiaryBuilding: Locator;
    readonly beneficiaryCity: Locator;
    readonly beneficiaryCountryTextbox: Locator;
    readonly beneficiaryZipCode: Locator;
    readonly activeStateAddBeneficiary: Locator;
    readonly addBeneficiaryButtonFormEnd: Locator;
    readonly individualBeneficiarySelect: Locator;
    readonly individualFirstName: Locator;
    readonly individualLastName: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addBeneficiaryButton = page.getByRole('button', {name: 'Add Beneficiary'});
        this.anotherBeneficairyOption = page.getByRole('heading', {name: 'Another beneficiary'});
        this.paysetClient = page.getByRole('heading', {name: 'Payset client'});
        this.addBeneficiaryHeader = page.getByRole('heading', {name: 'Add beneficiary'});
        this.countrySelectionTextbox = page.locator('#country-select');
        this.currencySelectionTextbox = page.locator('#currency-select');
        this.ibanTextfield = page.locator('#iban_input');
        this.bankCodeDisplay = page.getByText('Bank code (BIC/SWIFT)');
        this.bankNameDisplay = page.getByText('Bank Name');
        this.bankAddressDispaly = page.getByText('Bank Address');
        this.accountNumberRadioCheck = page.getByRole('radio', {name: 'Account number'});
        this.accountNumberTextfield = page.locator('#accountNumber_input');
        this.sortCodeTextfield = page.locator('#bankSortCode_input');
        this.companyName = page.getByPlaceholder('Company name');
        this.cantFindAddress = page.getByText('Can’t find the address');
        this.beneficiaryStreetAddress = page.getByPlaceholder('Street address');
        this.beneficiaryBuilding = page.getByPlaceholder('Building');
        this.beneficiaryCity = page.getByPlaceholder('City');
        this.beneficiaryCountryTextbox = page.locator('#addressCountryCode-select');
        this.beneficiaryZipCode = page.getByPlaceholder('ZIP / Postal Code');
        this.activeStateAddBeneficiary = page.locator('div[class="MuiBox-root css-123fp93"]');
        this.addBeneficiaryButtonFormEnd = page.getByRole('button', {name: 'Add beneficiary'});
        this.individualBeneficiarySelect = page.getByRole('button', {name: 'Individual'});
        this.individualFirstName = page.getByPlaceholder('First name');
        this.individualLastName = page.getByPlaceholder('Last name');

    }

    dropdownOption(value: string): Locator {
        return this.page.locator('ul > li', {hasText: value});
    }

    async openAddBeneficiaryPopup() {
        await this.addBeneficiaryButton.click();
    }

    async selectAnotherBeneficiary() {
        await this.anotherBeneficairyOption.click();
        await expect(this.addBeneficiaryHeader).toBeVisible();
    }

    async individualBeneficiary() {
        await this.individualBeneficiarySelect.click();
    }

    async paysetClientBeneficiary() {
        await this.paysetClient.click();
        await expect(this.addBeneficiaryHeader).toBeVisible();
    }

    async selectCountry(country: string) {
        await this.countrySelectionTextbox.click();
        await this.dropdownOption(country).click();
    }

    async selectCurrency(currency: string) {
        await this.currencySelectionTextbox.click();
        await this.dropdownOption(currency).click();
    }

    async selectBeneficiaryAddressCountry(country: string){
        await this.beneficiaryCountryTextbox.click();
        await this.dropdownOption(country).first().click();
    }

    async fillIbanBeneficiaryForm(data: any) {
        await this.selectCountry(data.country);
        await this.selectCurrency(data.currency);
        await this.ibanTextfield.fill(data.iban);
        await expect(this.bankCodeDisplay).toBeVisible();
        await expect(this.bankNameDisplay).toBeVisible();
        //await expect(this.bankAddressDispaly).toBeVisible();

        

    }

    async fillCompanyNameDetails(companyName: string){
        
        await this.companyName.fill(companyName);
        
    }

    async fillIndividualNameDetails(firstName: string, lastName: string) {

        await this.individualFirstName.fill(firstName);
        await this.individualLastName.fill(lastName);
    }

    async fillAccountNumberBeneficiaryForm(data: any) {
        await this.selectCountry(data.country);
        await this.selectCurrency(data.currency);
        await this.accountNumberRadioCheck.check();
        await this.accountNumberTextfield.fill(data.accountNumber);
        await this.sortCodeTextfield.fill(data.sortCode);
        await expect(this.bankCodeDisplay).toBeVisible();
        await expect(this.bankNameDisplay).toBeVisible();
        await expect(this.bankAddressDispaly).toBeVisible();

        

    }

    async fillBeneficiaryAddress(data: any) {
        await this.cantFindAddress.click();
        await this.beneficiaryStreetAddress.fill(fakeData.streetAddress);
        await this.beneficiaryBuilding.fill(fakeData.building);
        await this.beneficiaryCity.fill(fakeData.city);
        await this.selectBeneficiaryAddressCountry(data.country);
        await this.beneficiaryZipCode.fill(fakeData.zipCode);
        await this.activeStateAddBeneficiary.click();
        await this.addBeneficiaryButtonFormEnd.click();



    }

}