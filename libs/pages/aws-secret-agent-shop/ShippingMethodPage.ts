import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";
import {AutomationError} from "../../core/AutomationError";

export class ShippingMethodPage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    private readonly shippingMethods: Record<string, string> = {
        'Priority Mail': 'priority-mail',
        'Priority Mail Express': 'priority-mail-express',
    };

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async isShippingMethodPage(): Promise<boolean> {
        return this.doesHeaderExist('Covert Delivery')
    }

    async getShippingMethodLocator(): Promise<Locator> {
        return this.currentPage.locator("input[name='token']")
    }

    async getShippingMethods(): Promise<string[]> {
        console.log("Getting shipping methods...");
        try {
            // Create the reverse lookup map once outside the loop
            const shippingMethodsReverse: Record<string, string> = Object.fromEntries(
                Object.entries(this.shippingMethods).map(([key, value]) => [value, key])
            );
            const locators = await (await this.getShippingMethodLocator()).all();
            const actualShippingMethods: string[] = [];

            for (const locator of locators) {
                const value = await locator.getAttribute('value');

                if (value && value in shippingMethodsReverse) {
                    const shippingMethod = shippingMethodsReverse[value];
                    actualShippingMethods.push(shippingMethod);
                    console.info(`Shipping Method: ${shippingMethod}`); // Replace with your logger if using Winston/Pino
                }
            }
            return actualShippingMethods;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting shipping methods! Error: ${error}`);
        }
    }

    async isShippingMethodSelected(shippingMethod : string): Promise<boolean> {
        console.log(`Checking shipping method: ${shippingMethod} is selected!`);
        try {
            const locators = await (await this.getShippingMethodLocator()).all()
            const shippingMethodCode = this.shippingMethods[shippingMethod];
            let isSelected = false;

            for (const locator of locators) {
                if ((await locator.getAttribute("value")) === shippingMethodCode) {
                    isSelected = await locator.isChecked();
                    console.log(`Shipping Method: ${shippingMethod} , Selected: ${isSelected}`);
                    break;
                }
            }
            return isSelected;
        } catch (error) {
            console.error(`Error occurred while checking shipping method! Error: ${error}`);
            return false;
        }
    }

    async selectShippingMethod(shippingMethod : string): Promise<boolean> {
        console.log(`Select shipping method: ${shippingMethod.toString()}`);
        try {
            const shippingMethodLocators = await this.currentPage.locator('label.flex').all();
            let shippingMethodSelected = false;

            for (const locator of shippingMethodLocators) {
                const text = (await locator.textContent())?.trim() ?? '';
                if (text.includes(shippingMethod)) {
                    await locator.click();
                    console.info(`Selected Shipping Method: ${shippingMethod}`);
                    shippingMethodSelected = true;
                    break;
                }
            }
            return shippingMethodSelected;
        } catch (error) {
            throw new AutomationError(`Error occurred while selecting shipping method: ${shippingMethod} , Error: ${error}`);
        }
    }

}