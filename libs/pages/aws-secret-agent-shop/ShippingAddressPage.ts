import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";
import {AutomationError} from "../../core/AutomationError";

export class ShippingAddressPage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async isShippingAddressPage(): Promise<boolean> {
        const step : string = "Rendezvous Location"
        return this.doesHeaderExist(step)
    }

    async enterStreetAddress(streetAddress: string): Promise<void> {
        console.log(`Enter StreetAddress: ${streetAddress}`);
        await this.enterTextInFieldUsingNameAttribute('address1', streetAddress)
    }

    async fillShippingDetails(shippingDetails : Record<string, string>): Promise<void> {
        await this.enterTextInField('First Name', shippingDetails['first_name'])
        await this.enterTextInField('Last Name', shippingDetails['last_name'])
        await this.enterStreetAddress(shippingDetails['street_address'])
        await this.enterTextInField('City', shippingDetails['city'])
        await this.enterTextInField('State/Province', shippingDetails['state'])
        await this.enterTextInField('ZIP', shippingDetails['zip'])
        await this.enterTextInField('E-mail', shippingDetails['email_address'])
    }

}