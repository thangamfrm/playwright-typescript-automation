import { test, expect } from '../../../libs/fixtures/aws-secret-agent-shop/baseTest';
import {CommonAssertions} from '../../../libs/fixtures/aws-secret-agent-shop/common-assertions';
import {HomePage} from "../../../libs/pages/aws-secret-agent-shop/HomePage";
import {GadgetRepositoryPage} from "../../../libs/pages/aws-secret-agent-shop/GadgetRepositoryPage";
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';
import { ConfigManager } from "../../../libs/core/ConfigManager";

const config : ConfigManager = ConfigManager.getInstance();

// Define a TypeScript interface matching CSV headers
interface ProductCatalogData {
    category: string;
    product: string;
    price: string;
}

// Read and parse the CSV file
const csvFilePath : string = path.join(process.cwd(), 'test-data', 'product-catalog.csv');
const fileContent : string = fs.readFileSync(csvFilePath, 'utf-8');

const records = parse(fileContent, {
    columns: true,          // Maps rows to objects using the header row
    skip_empty_lines: true, // Ignores trailing blank lines
    trim: true,             // Removes accidental whitespace around values
}) as ProductCatalogData[];

test.describe('AWS Secret Agent Shop', () => {
    test('Verify Gadget Repository Page', async ({page}) => {

        const homePage = new HomePage(page);
        const appURL : string = config.getString('aws_secretagentshop_url');
        console.log('App URL: ', appURL);
        await homePage.goToUrl(appURL);

        const isExploreButtonDisplayed : boolean = await homePage.isExploreButtonDisplayed();
        expect(isExploreButtonDisplayed, "Explore Button NOT Displayed!").toBeTruthy();

        await homePage.clickExploreButton();

        const gadgetRepositoryPage = new GadgetRepositoryPage(page);
        const pageTitle : string = await gadgetRepositoryPage.getPageTitle();
        expect(pageTitle, "Page Title didn't match").toEqual('Demo Store');
        const actualCategories = await gadgetRepositoryPage.getProductCategories();

        const rawCategories = "All Products, Accessories, Clothing, Food, Vehicles";
        const expectedCategories: string[] = rawCategories
            .split(",")
            .map((item) => item.trim());

        for (const actualCategory of actualCategories) {
            expect(
                expectedCategories,
                `Category: ${actualCategory} is NOT recognized! Known Categories: ${expectedCategories}`
            ).toContain(actualCategory);
            await gadgetRepositoryPage.clickProductCategory(actualCategory);
        }

        console.log("Verified Gadget Repository Page!");

    });
});

test.describe('Gadget Repository Data-Driven Tests', () => {
    for (const record of records) {
        test(`Verifying Category: ${record.category} , Product: ${record.product} , Price: ${record.price}`, async ({page}) => {
            console.log(`Data: ${record.category} , ${record.product} ,  ${record.price}`);
            await CommonAssertions(page).verifyProductCatalog(`Product Catalog verification failed! Category: ${record.category} , Product: ${record.product} , Price: ${record.price}`, record.category, record.product, record.price);
        });
    }
});
