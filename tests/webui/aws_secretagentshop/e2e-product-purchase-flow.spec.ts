import { test, expect } from '../../../libs/fixtures/aws-secret-agent-shop/baseTest';
import {CommonAssertions} from '../../../libs/fixtures/aws-secret-agent-shop/common-assertions';
import {ShoppingCartReviewPage} from "../../../libs/pages/aws-secret-agent-shop/ShoppingCartReviewPage";
import {HomePage} from "../../../libs/pages/aws-secret-agent-shop/HomePage";
import {ShippingAddressPage} from "../../../libs/pages/aws-secret-agent-shop/ShippingAddressPage";
import {ShippingMethodPage} from "../../../libs/pages/aws-secret-agent-shop/ShippingMethodPage";
import {BillingPage} from "../../../libs/pages/aws-secret-agent-shop/BillingPage";
import {OrderSummaryPage} from "../../../libs/pages/aws-secret-agent-shop/OrderSummaryPage";
import { ConfigManager } from "../../../libs/core/ConfigManager";

const config : ConfigManager = ConfigManager.getInstance();

test.describe('AWS Secret Agent Shop', () => {

    //test('Verify E2E Product Purchase Flow', async ({homePage}) => {
    test('Verify E2E Product Purchase Flow', async ({page}) => {

        const homePage = new HomePage(page);
        const appURL : string = config.getString('aws_secretagentshop_url');
        console.log('App URL: ', appURL);
        await homePage.goToUrl(appURL); // Runs automatically before tests using homePage

        const pageTitle: string = await homePage.getPageTitle();
        console.log("Page Title: " + pageTitle);
        expect(pageTitle, "Page Title didn't match").toEqual('Demo Store');

        await CommonAssertions(homePage).verifyPageHeader('Page Header verification failed!');
        await CommonAssertions(homePage).verifyPageFooter('Page Footer verification failed!');

        // Add Product to Cart
        const productName = "Aqua Ace GT"
        await homePage.addProductToLoadout(productName);

        // Navigate to Shipping Address Page
        const shoppingCartReviewPage = new ShoppingCartReviewPage(page);
        await shoppingCartReviewPage.clickCheckoutButton();

        // Shipping Address Page
        const shippingAddressPage = new ShippingAddressPage(page);
        const fsbd : Record<string, string> = await shippingAddressPage.generateFakeShippingAndBillingDetails();
        await shippingAddressPage.fillShippingDetails(fsbd);
        console.log('Shipping Address Page Finished');

        fsbd["product_name_one"] = productName
        fsbd[`${productName}_quantity`] = "Quantity: 1";
        fsbd[`${productName}_product_total_price`] = "$10000";
        fsbd[`${productName}_price_per_product`] = "$10000 each";

        let step : string = "Covert Delivery";
        let stepHeaderExist : boolean = await shippingAddressPage.doesHeaderExist(step);
        expect(stepHeaderExist, `Header: ${step} should NOT be present in this page!`).toBe(false);
        await shippingAddressPage.clickContinueButton();
        stepHeaderExist = await shippingAddressPage.doesHeaderExist(step);
        expect(stepHeaderExist, `Header: ${step} NOT found!`).toBe(true);

        // Shipping Method Page
        const shippingMethodPage = new ShippingMethodPage(page);
        const isShippingMethodPage : boolean = await shippingMethodPage.isShippingMethodPage();
        expect(isShippingMethodPage, `Shipping Methods is NOT the current page!`).toBe(true);

        await CommonAssertions(shippingMethodPage).verifyShippingMethodPage('Shipping Method Page verification failed!');
        await shippingMethodPage.clickContinueButton();

        // Billing Page
        const billingPage = new BillingPage(page);
        await CommonAssertions(billingPage).verifyBillingPage('Billing Page verification failed!');
        await billingPage.fillBillingDetails(fsbd);

        step = "Mission Authorized!";
        const isHeaderExistInBillingPage : boolean = await billingPage.doesHeaderExist(step);
        expect(isHeaderExistInBillingPage, `Header: ${step} should NOT be present in Billing page!`).toBe(false);
        await billingPage.clickPurchaseButton();

        const orderSummaryPage = new OrderSummaryPage(page);
        const isHeaderExistInOrderSummaryPage : boolean = await orderSummaryPage.doesHeaderExist(step);
        expect(isHeaderExistInOrderSummaryPage, `Header: ${step} NOT found in Order Summary Page!`).toBe(true);

        await CommonAssertions(orderSummaryPage).verifyOrderSummaryPage('Order Summary Page verification failed!');

        const shoppingCartSize : string = await orderSummaryPage.getShoppingCartSize();
        expect(shoppingCartSize, `ShoppingCartSize: ${shoppingCartSize} didn't match!`).toMatch('1');

        const isOrderIDAValidUUID : boolean = await orderSummaryPage.isGeneratedOrderIDAValidUUID();
        expect(isOrderIDAValidUUID, `Generated Order ID is NOT a valid UUID!`).toBe(true);

        fsbd["order_subtotal"] = "$10000"
        fsbd["order_shipping_charges"] = "$10"
        fsbd["order_taxes"] = "$5"
        fsbd["order_total"] = "$10015"

        await CommonAssertions(orderSummaryPage).verifyProductInOrderDetails('Order Summary Page verification failed!', productName, fsbd);

        console.log("Verified E2E Product Purchase Flow");
    });

});
