import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";
import {AutomationError} from "../../core/AutomationError";

export class HomePage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async goToUrl(url : string) : Promise<void> {
        await this.currentPage.goto(url);
    }

    async getExploreButtonLocator(): Promise<Locator> {
        return this.currentPage.locator(`a#shop-now`)
    }

    async clickExploreButton(): Promise<void> {
        console.debug('click explore button');
        try {
            const buttonLocator : Locator = await this.getExploreButtonLocator();
            await buttonLocator.click();
        } catch (error) {
            throw new AutomationError(`Error occurred while clicking explore button! Msg: ${error}`);
        }
    }

    async isExploreButtonDisplayed(): Promise<boolean> {
        console.debug('Checking is Explore Button Displayed');
        try {
            const exploreButton = await this.getExploreButtonLocator();
            return await exploreButton.count() > 0 && exploreButton.isVisible()
        } catch (error) {
            console.error(`Error occurred while clicking explore button! Msg: ${error}`);
            return false;
        }
    }

    async getReasonToChooseUs(): Promise<string[]> {
        console.log(`Getting Reason to Choose`);
        try {
            const reasonTexts: string[] = [];
            const locator = this.currentPage.locator(`div.grid-cols-1:has-text("Covert Shipping") > *`);

            const count = await locator.count();
            for (let i = 0; i < count; i++) {
                const childElement = locator.nth(i);
                let text = await childElement.textContent();
                if (text) {
                    text = text.trim();
                    reasonTexts.push(text.slice(0, text.indexOf('\n')));
                }
            }

            console.log(`Reason Texts: ${JSON.stringify(reasonTexts)}`);
            return reasonTexts;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting Reason to choose us! Msg: ${error}`);
        }
    }

}
