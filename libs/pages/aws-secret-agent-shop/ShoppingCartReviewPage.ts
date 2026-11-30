import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";
import {AutomationError} from "../../core/AutomationError";

export class ShoppingCartReviewPage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async isShoppingCardReviewPage() : Promise<boolean> {
        return this.isCheckoutButtonDisplayed();
    }

    async getCountOfProductsInCart() : Promise<number> {
        console.log(`Getting count of products in cart`);
        try {
            const h2Elements : Locator[] = await this.currentPage.locator('h2.item-name').all();
            console.info(`H2 Element Count: ${h2Elements.length}`);
            return h2Elements.length;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting count of products in cart! Error: ${error}`);
        }
    }

    private async getCartLocatorForProduct(productName : string) : Promise<Locator> {
        return this.currentPage.locator(".cart-item", {hasText: productName})
    }

    private async getRemoveIconLocatorForProduct(productName : string) : Promise<Locator> {
        const cartItemLocator : Locator = await this.getCartLocatorForProduct(productName);
        return cartItemLocator.locator("button[aria-label='Remove item']");
    }

    async getCartTextForProduct(productName : string) : Promise<string> {
        console.log(`Getting cart text for product ${productName}`);
        try {
            return (await (await this.getCartLocatorForProduct(productName)).textContent())?.trim() ?? ''
        } catch (error) {
            throw new AutomationError(`Error occurred while getting cart text for product: ${productName} , Error: ${error}`);
        }
    }

    async isRemoveIconPresentForProduct(productName : string) : Promise<boolean> {
        console.log(`Checking remove icon displayed for product: ${productName}`);
        try {
            return (await this.getRemoveIconLocatorForProduct(productName)).isVisible();
        } catch (error) {
            console.error(`Error occurred while checking remove icon present for product: ${productName} , Error: ${error}`);
            return false;
        }
    }

    async removeProductFromCart(productName : string) : Promise<boolean> {
        console.log(`Removing product from cart! product: ${productName}`);
        try {
            await (await this.getRemoveIconLocatorForProduct(productName)).click();
            return true;
        } catch (error) {
            console.error(`Error occurred while removing product from cart! product: ${productName} , Error: ${error}`);
            return false;
        }
    }

    async getBasketText() : Promise<string> {
        console.log('Getting basket text!');
        try {
            const text : string|null = await this.currentPage.locator('div[id="basket"]').textContent();
            return text?.trim() ?? '';
        } catch (error) {
            throw new AutomationError(`Error occurred while getting basket text! Error: ${error}`);
        }
    }

    private async getCheckoutLocator() : Promise<Locator> {
        return this.currentPage.locator("button[id='checkout']");
    }

    async isCheckoutButtonDisplayed() : Promise<boolean> {
        console.log(`Checking checkout button displayed!`);
        try {
            return ((await this.getCheckoutLocator()).isVisible());
        } catch (error) {
            console.error(`Error occurred while checking checkout button displayed! Error: ${error}`);
            return false;
        }
    }

    async getCheckoutButtonText() : Promise<string> {
        return (await (await this.getCheckoutLocator()).textContent())?.trim() ?? ''
    }

    async clickCheckoutButton() : Promise<boolean> {
        try {
            await (await this.getCheckoutLocator()).click()
            return true
        } catch (error) {
            console.error(`Error occurred while clicking checkout button! Error: ${error}`);
            return false;
        }
    }

    async getCartSubTotal(): Promise<string> {
        console.log(`Getting cart sub total`);
        try {
            const locator : Locator = this.currentPage.locator('p.cart-subtotal');
            const subTotal : string = (await locator.textContent())?.trim() ?? '';
            console.log(`Cart Sub Total: ${subTotal}`);
            return subTotal;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting cart sub total: ${error}`);
        }
    }

}
