import { Page } from "@playwright/test";
import { BaseFlow } from "./BaseFlow";
import { AddBeneficiariesPopup } from "../pages/beneficiaries/AddBeneficiariesPopup";

import {fakerData} from '../utils/fakerUtils';
const fakeData = fakerData.createData();

export class BeneficiaryFlow extends BaseFlow {
    
    readonly page: Page;
    readonly addBeneficiariesPopup: AddBeneficiariesPopup;

    constructor(page: Page) {
        super(); //Inheritance: calling baseFlow constructor
        this.page = page;
        this.addBeneficiariesPopup = new AddBeneficiariesPopup(page);
    }

    //Abstraction: complete workflow method
    async addIbanBusinessBeneficiary(data: any) {

        await this.addBeneficiariesPopup.openAddBeneficiaryPopup();

        await this.addBeneficiariesPopup.selectAnotherBeneficiary();

        await this.addBeneficiariesPopup.fillIbanBeneficiaryForm(data);

        //Encapsulation: store generated value inside Flow
        this.generatedCompanyName = fakeData.companyName;
        //Pass value into page
        await this.addBeneficiariesPopup.fillCompanyNameDetails(this.generatedCompanyName);

        await this.addBeneficiariesPopup.fillBeneficiaryAddress(data);

    }

    async addAccountNumberBusinessBeneficiary(data: any) {

        await this.addBeneficiariesPopup.openAddBeneficiaryPopup();

        await this.addBeneficiariesPopup.selectAnotherBeneficiary();

        await this.addBeneficiariesPopup.fillAccountNumberBeneficiaryForm(data);

        this.generatedCompanyName = fakeData.companyName;
        await this.addBeneficiariesPopup.fillCompanyNameDetails(this.generatedCompanyName);

        await this.addBeneficiariesPopup.fillBeneficiaryAddress(data);


    }

    async addIbanPersonalBeneficiary(data: any) {

        await this.addBeneficiariesPopup.openAddBeneficiaryPopup();

        await this.addBeneficiariesPopup.selectAnotherBeneficiary();

        await this.addBeneficiariesPopup.individualBeneficiary();

        await this.addBeneficiariesPopup.fillIbanBeneficiaryForm(data);

        this.generatedFirstName = fakeData.firstName;
        this.generatedLastName = fakeData.lastName;
        await this.addBeneficiariesPopup.fillIndividualNameDetails(this.generatedFirstName, this.generatedLastName);

        await this.addBeneficiariesPopup.fillBeneficiaryAddress(data);

    }

    async addAccountNumberPersonalBeneficiary(data: any) {

        await this.addBeneficiariesPopup.openAddBeneficiaryPopup();

        await this.addBeneficiariesPopup.selectAnotherBeneficiary();

        await this.addBeneficiariesPopup.individualBeneficiary();

        await this.addBeneficiariesPopup.fillAccountNumberBeneficiaryForm(data);

        this.generatedFirstName = fakeData.firstName;
        this.generatedLastName = fakeData.lastName;
        await this.addBeneficiariesPopup.fillIndividualNameDetails(this.generatedFirstName, this.generatedLastName);

        await this.addBeneficiariesPopup.fillBeneficiaryAddress(data);

    }




}