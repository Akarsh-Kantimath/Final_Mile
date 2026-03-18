export class BaseFlow {
    //Encapsulation: protected property (not directly accessible)
    protected generatedCompanyName!: string;
    protected generatedFirstName!: string;
    protected generatedLastName!: string;

    //getter method to access safely
    getCompanyName(): string {
        return this.generatedCompanyName;
    }

    getFirstName(): string {
        return this.generatedFirstName;
    }

    getLastName(): string {
        return this.generatedLastName;
    }
}