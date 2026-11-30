import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";
import {AutomationError} from "../../core/AutomationError";

export class OrderSummaryPage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async getGeneratedOrderUUID() : Promise<string> {
        console.log('Getting generated UUID!')
        try {
            const locators = await this.currentPage
                .locator('div.grid-cols-1')
                .filter({ hasText: 'Order ID' })
                .all();
            const orderText = (await locators[1].textContent())?.trim() ?? '';
            const orderId = orderText.replace('Order ID', '').trim();
            console.log(`Extracted Order ID: ${orderId}`);
            return orderId;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting generated UUID! Error: ${error}`);

        }
    }

    async isGeneratedOrderIDAValidUUID (): Promise<boolean> {
        // Matches RFC 4122/9562 UUIDs (versions 1 through 8)
        const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        console.log('Checking generated Order ID is a valid UUID!');
        const uuid : string = await this.getGeneratedOrderUUID();
        try {
            return typeof uuid === 'string' && UUID_REGEX.test(uuid);
        } catch (error) {
            console.error(`Error occurred while checking generated UUID is valid! Error: ${error}`);
            return false;
        }
    }

    async getProgressBarStageLocator(): Promise<Locator> {
        return this.currentPage.locator("div[aria-hidden='true']");
    }

    async getProgressBarStages(): Promise<string[]> {
        console.log("Getting progress bar stages...");
        try {
            const rawText = await (await this.getProgressBarStageLocator()).textContent();
            const stagesText = rawText?.trim() ?? '';
            console.log(`Stages Text: ${stagesText}`);
            const stages = stagesText
                ? stagesText.split(/\r?\n/).map((line) => line.trim())
                : [];
            console.log(`Count of Stages: ${stages.length}`);
            return stages;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting progress bar stages! Error: ${error}`);
        }
    }

    async isProgressBarStageHighlighted(stage:string): Promise<boolean> {
        console.log(`Checking progress bar stage highlighted! Stage: ${stage}`);
        try {
            const text: string = (await this.currentPage
                .locator('div.text-primary-500')
                .filter({ hasText: stage })
                .first()
                .textContent()) ?? '';
            console.log(`Stage Highlighted: ${text?.trim()}`);
            return true;
        } catch (error) {
            throw new AutomationError(`Error occurred while checking progress bar stage highlighted! Error: ${error}`);
        }
    }

    async getOrderSubTotal() : Promise<string> {
        return (await this.currentPage.locator('span[id="order-subtotal"]').textContent())?.trim() ?? '';
    }

    async getOrderShipping(): Promise<string> {
        return (await this.currentPage.locator('span[id="order-shipping"]').textContent())?.trim() ?? '';
    }

    async getOrderTax(): Promise<string> {
        return (await this.currentPage.locator('span[id="order-tax"]').textContent())?.trim() ?? '';
    }

    async getOrderTotal() : Promise<string> {
        return (await this.currentPage.locator('span[id="order-total"]').textContent())?.trim() ?? '';
    }

    async getProductDetailsInOrderSummary(): Promise<Record<string, string[]>> {
        console.log('Getting product details in order summary...');
        try {
            const locators = await this.currentPage
                .locator('[alt="Product"]')
                .locator('xpath=..')
                .all();
            const productDetails: Record<string, string[]> = {};
            for (const locator of locators) {
                const rawText = await locator.textContent();
                const productText = (rawText ?? '').trim();
                console.info(`Product Text: ${productText}`);
                const filteredList = productText
                    .split(/\r?\n/)
                    .map((line) => line.trim())
                    .filter((stripped) => stripped.length > 0);
                const [productName, quantity, productTotalPrice, pricePerProduct] = filteredList;
                console.info(`Order Details Product Name: ${productName}, Quantity: ${quantity}, Total Price: ${productTotalPrice}, Price Per Quantity: ${pricePerProduct}`);

                if (productName) {
                    productDetails[productName] = filteredList;
                }
            }
            return productDetails;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting product details in order summary! Error: ${error}`);
        }
    }

}