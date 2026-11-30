import { test, expect } from '../../../libs/fixtures/aws-secret-agent-shop/baseTest';
import {CommonAssertions} from '../../../libs/fixtures/aws-secret-agent-shop/common-assertions';
import {ShoppingCartReviewPage} from "../../../libs/pages/aws-secret-agent-shop/ShoppingCartReviewPage";
import {HomePage} from "../../../libs/pages/aws-secret-agent-shop/HomePage";
import {ShippingAddressPage} from "../../../libs/pages/aws-secret-agent-shop/ShippingAddressPage";
import {ShippingMethodPage} from "../../../libs/pages/aws-secret-agent-shop/ShippingMethodPage";
import {BillingPage} from "../../../libs/pages/aws-secret-agent-shop/BillingPage";
import { ConfigManager } from "../../../libs/core/ConfigManager";

const config : ConfigManager = ConfigManager.getInstance();

test.describe('AWS Secret Agent Shop', () => {
    test('Verify Billing Page', async ({page}) => {

        const homePage = new HomePage(page);
        const appURL : string = config.getString('aws_secretagentshop_url');
        console.log('App URL: ', appURL);
        await homePage.goToUrl(appURL);

        // Add Product to Cart
        const productName = "Aqua Ace GT";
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

        await shippingAddressPage.clickContinueButton();

        // Shipping Method Page
        const shippingMethodPage = new ShippingMethodPage(page);
        await shippingMethodPage.clickContinueButton();

        // Billing Page
        const billingPage = new BillingPage(page);
        await billingPage.fillBillingDetails(fsbd);

        // Click Back Button - Verify Shopping Cart Review Page
        await billingPage.clickBackToCartButton();
        await CommonAssertions(shoppingCartReviewPage).verifyShoppingCartReviewPage('Shopping Cart Review Page verification failed!');

        console.log("Verified Billing Page!");
    });
});
