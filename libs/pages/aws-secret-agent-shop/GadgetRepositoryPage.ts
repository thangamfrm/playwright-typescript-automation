import { Locator, Page } from '@playwright/test';
import { SecretAgentShopBasePage } from "./BasePage";
import {AutomationError} from "../../core/AutomationError";

export class GadgetRepositoryPage extends SecretAgentShopBasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        super(page);
        this.currentPage = page;
    }

    async getProductCategoriesLocator(): Promise<Locator> {
        return this.currentPage.locator("ul.category-menu li")
    }

    async getProductCategories(): Promise<string[]> {
        console.log('Getting product categories');
        try {
            const locator :Locator = await this.getProductCategoriesLocator();
            const rawCategories :string[] = await locator.allTextContents();
            const categories :string[] = rawCategories.map((text:string) :string => text.trim());
            console.info(`Count of product categories: ${categories.length}`);
            return categories;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting product categories: ${error}`);
        }
    }

    async clickProductCategory(category: string): Promise<void> {
        console.log(`Clicking Product Category: ${category}`);
        try {
            await (await this.getProductCategoriesLocator())
                .filter({ hasText: new RegExp(`^\\s*${category}\\s*$`) })
                .first()
                .click();
        } catch (error) {
            throw new AutomationError(`Error occurred while clicking Product Category: ${category} , Msg: ${error}`);
        }
    }

    async getPaginationLinksLocator(): Promise<Locator> {
        return this.currentPage.locator(`nav[aria-label="Pagination"] a`)
    }

    async clickPageNumberLinkInPagination(pageNumber: string): Promise<void> {
        console.log(`In Pagination, clicking link with page number: ${pageNumber}`);
        try {
            const targetPage = (await this.getPaginationLinksLocator()).getByText(pageNumber, { exact: true });
            if (await targetPage.count() > 0) {
                await targetPage.first().click();
            }
        } catch (error) {
            throw new AutomationError(`Error occurred while clicking pageNumber: ${pageNumber}, Msg: ${error}`);
        }
        throw new AutomationError(`In Pagination, unable to find page number link: ${pageNumber}`)
    }

    async isProductCardExistInCategory(category: string, productName: string): Promise<boolean> {
        console.log(`Checking Product Card: ${productName} , ExistInCategory: ${category}`);
        await this.clickProductCategory(category);
        try {
            let nextPageNumber: number = 1
            while (true) {
                if (await this.isProductCardDisplayed(productName)) {
                    break;
                }
                nextPageNumber++;
                await this.clickPageNumberLinkInPagination(''+nextPageNumber)
            }
            console.log(`Found Product: ${productName} in category: ${category} in page: ${nextPageNumber}`);
            return true;
        } catch (error) {
            console.error(`Error occurred while clicking product: ${productName} , Category: ${category} , Msg: ${error}`);
            return false;
        }
    }

}