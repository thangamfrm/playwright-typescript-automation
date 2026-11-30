import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";
import {AutomationError} from "../../core/AutomationError";

export class TopologyPage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async getSectionTitle() : Promise<string> {
        return (await this.currentPage.locator("div", {has: this.currentPage.locator('i.fa-cubes')}).textContent())?.trim() ?? '';
    }

    private async getAppServiceLocators() : Promise<Locator[]> {
        return this.currentPage.locator('div.rounded-lg').all()
    }

    async getAppServiceDetails() : Promise<Record<string, string[]>> {
        console.log('Getting App Service Details');
        const serviceDetails: Record<string, string[]> = {};
        try {
            const locators: Locator[] = await this.getAppServiceLocators();

            for (const locator of locators) {
                const textContent = (await locator.textContent()) ?? '';

                const filteredList = textContent
                    .trim()
                    .split(/\r?\n/)
                    .map((line) => line.trim())
                    .filter((stripped) => stripped.length > 0);

                if (filteredList.length >= 2) {
                    const serviceName = filteredList[0];
                    console.log(`Service Name: ${serviceName}, Status: ${filteredList[1]}`);
                    serviceDetails[serviceName] = filteredList;
                }
            }
            return serviceDetails;
        } catch (error) {
            throw new AutomationError(`Error getting App Service Details! Error: ${error}`);
        }
    }

}