import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";

export class BillingPage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async isBillingPage(page: Page): Promise<boolean> {
        const step:string = "Mission Funding"
        return this.doesHeaderExist(step)
    }

    async setCardHolderName(fullName:string):Promise<void> {
        console.log(`Entering Card Holder Name: ${fullName}`);
        await this.enterTextInFieldUsingNameAttribute("cardHolder", fullName);
    }

    async setCardNumber(cardNumber:string):Promise<void> {
        console.log(`Entering Card Number: ${cardNumber}`);
        await this.enterTextInFieldUsingNameAttribute("cardNumber", cardNumber);
    }

    async setExpiryDate(expiryDate:string):Promise<void> {
        console.log(`Entering Expiry Date: ${expiryDate}`);
        await this.enterTextInFieldUsingNameAttribute("expiryDate", expiryDate);
    }

    async fillBillingDetails(billingDetails:Record<string, string>): Promise<void> {
        await this.setCardHolderName(billingDetails['full_name']);
        await this.setCardNumber(billingDetails['card_number']);
        await this.setExpiryDate(billingDetails['expiry_date']);
        await this.enterTextInField("CVC/CVV", billingDetails['cvv']);
    }

    async isPurchaseButtonDisplayed(): Promise<boolean> {
        console.log('Checking Purchase Button Displayed');
        try {
            const purchaseElement:Locator = await this.getButtonLocatorByText("Purchase");
            return await purchaseElement.count() > 0 && purchaseElement.isVisible();
        } catch (error) {
            console.error(`Error occurred while checking Purchase Button Displayed: ${error}`);
            return false;
        }
    }

    async clickPurchaseButton(): Promise<void> {
        console.log('Clicking Purchase Button');
        try {
            const purchaseLocator:Locator = await this.getButtonLocatorByText("Purchase");
            await purchaseLocator.click()
        } catch (error) {
            console.error(`Error occurred while clicking Purchase Button: ${error}`);
        }
    }

}
