import { faker } from '@faker-js/faker';

export class fakerData {
    static createData()  {
        return {
            otp: faker.number.int({ min: 100000, max: 999999}).toString(),
            newPassword: "Abcd"+ faker.number.int({min: 1000, max: 9999}) + "#",
            companyName: faker.person.firstName() + " Company",
            streetAddress: faker.location.street(),
            building: faker.location.buildingNumber(),
            city: faker.location.city(),
            zipCode: faker.location.zipCode(),
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),


        }
    }
}