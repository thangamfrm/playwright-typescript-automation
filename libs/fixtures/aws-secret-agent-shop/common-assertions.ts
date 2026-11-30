import {test, expect as baseExpect, Locator, Page} from '@playwright/test';
import {HomePage} from "../../pages/aws-secret-agent-shop/HomePage";
import {ShippingAddressPage} from "../../pages/aws-secret-agent-shop/ShippingAddressPage";
import {ShoppingCartReviewPage} from "../../pages/aws-secret-agent-shop/ShoppingCartReviewPage";
import {ShippingMethodPage} from "../../pages/aws-secret-agent-shop/ShippingMethodPage";
import {BillingPage} from "../../pages/aws-secret-agent-shop/BillingPage";
import {OrderSummaryPage} from "../../pages/aws-secret-agent-shop/OrderSummaryPage";
import {GadgetRepositoryPage} from "../../pages/aws-secret-agent-shop/GadgetRepositoryPage";

export const CommonAssertions = baseExpect.extend({
    async verifyPageHeader(currentPage : HomePage, expectedMessage : string) {
        const assertionName = 'verifyPageHeader';
        let pass = false;
        let errorMsg: string = ''
        try {
            console.log('Starting VerifyPageHeader!');
            const briefcaseIcon = await currentPage.isBriefcaseIconDisplayed()
            console.log(briefcaseIcon)

            const isHomeLinkDisplayed : boolean = await currentPage.isHomeLinkDisplayed();
            console.log("Is Home Link displayed: " + isHomeLinkDisplayed);
            const isGadgetRepoLinkDisplayed : boolean = await currentPage.isGadgetRepositoryLinkDisplayed();
            console.log("Is Gadget Repository Link Displayed: " + isGadgetRepoLinkDisplayed);

            baseExpect(isHomeLinkDisplayed, 'Home Link NOT displayed!').toBe(true);
            baseExpect(isGadgetRepoLinkDisplayed, 'Gadget Repo link NOT displayed').toBe(true);

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyBreadcrumb(currentPage : ShippingAddressPage, expectedMessage : string) {
        const assertionName = 'verifyBreadcrumb';
        let pass = false;
        let errorMsg: string = ''
        try {
            console.log('Starting verifyBreadcrumb!');

            const stepTexts: string[] = await currentPage.getBreadCrumbTrailStepTexts();
            console.info(`Step Texts : ${stepTexts}`);
            baseExpect(stepTexts.length, 'Breadcrumb Step Count did NOT match!').toBe(3);
            baseExpect(stepTexts[0], `Breadcrumb step (Rendezvous Location) didn't match!`).toBe(true);
            baseExpect(stepTexts[1], `Breadcrumb step (Covert Delivery) didn't match!`).toBe(true);
            baseExpect(stepTexts[2], `Breadcrumb step (Mission Funding) didn't match!`).toBe(true);

            let step : string = "Rendezvous Location";
            baseExpect(await currentPage.isBreadCrumbStepHighlighted(step), `Step: ${step} NOT highlighted`).toBe(true);
            step = "Covert Delivery";
            baseExpect(await currentPage.isBreadCrumbStepHighlighted(step), `Step: ${step} should NOT highlighted`).toBe(false);
            step = "Mission Funding";
            baseExpect(await currentPage.isBreadCrumbStepHighlighted(step), `Step: ${step} should NOT highlighted`).toBe(false) ;

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyShoppingCartReviewPage(currentPage : ShoppingCartReviewPage, expectedMessage : string) {
        const assertionName = 'verifyShoppingCartReviewPage';
        let pass = false;
        let errorMsg: string = ''
        try {
            console.log('Starting verifyShoppingCartReviewPage!');
            baseExpect(await currentPage.isShoppingCardReviewPage(), 'Shopping Cart Review is NOT the current page!').toBe(true);
            baseExpect(await currentPage.isCheckoutButtonDisplayed(), 'Checkout Button NOT found!').toBe(true);
            baseExpect(await currentPage.getCheckoutButtonText(), 'Shopping Cart Review is NOT the current page!').toMatch('Start Equipment Requisition')

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyShippingMethodPage(currentPage : ShippingMethodPage, expectedMessage : string) {
        const assertionName = 'verifyShippingMethodPage';
        let pass = false;
        let errorMsg: string = ''
        try {
            console.log('Starting verifyShippingMethodPage!');
            baseExpect(await currentPage.isWarningMessageDisplayed(), 'Warning Message NOT displayed in Shipping Method Page!').toBe(true);
            baseExpect(await currentPage.getWarningMessage(), 'Warning message NOT matching in Shipping Method Page!').toMatch('Warning This site is for demonstration/educational purposes only, do not enter personal details');

            let shippingMethods: string[] = await currentPage.getShippingMethods();
            baseExpect(shippingMethods.length, "Shipping Method Count didn't match!").toEqual(2);

            let shippingMethod : string = "Priority Mail";
            baseExpect(shippingMethods[0], `Shipping Method: ${shippingMethod} NOT found!`).toMatch(shippingMethod);

            shippingMethod= "Priority Mail Express";
            baseExpect(shippingMethods[1], `Shipping Method: ${shippingMethod} NOT found!`).toMatch(shippingMethod);

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyBillingPage(currentPage : BillingPage, expectedMessage : string) {
        const assertionName = 'verifyBillingPage';
        let pass = false;
        let errorMsg: string = ''
        try {
            console.log('Starting verifyBillingPage!');
            baseExpect(await currentPage.isPurchaseButtonDisplayed(), 'Purchase Button NOT found! in Billing Page').toBe(true);
            baseExpect(await currentPage.isBackToCartButtonDisplayed(), 'Back to Cart Button NOT found!').toBe(true);
            baseExpect(await currentPage.isWarningMessageDisplayed(), 'Warning Message NOT displayed in Billing Page!').toBe(true);
            baseExpect(await currentPage.getWarningMessage(), 'Warning message NOT matching in Billing Page!').toMatch('Warning This site is for demonstration/educational purposes only, do not enter personal details');

            const stepTexts: string[] = await currentPage.getBreadCrumbTrailStepTexts();
            console.info(`Billing Page Step Texts : ${stepTexts}`);
            baseExpect(stepTexts.length, 'Breadcrumb Step Count did NOT match! in Billing Page').toBe(3);
            baseExpect(stepTexts[0], `Breadcrumb step (Rendezvous Location) didn't match! in Billing Page`).toMatch('Rendezvous Location');
            baseExpect(stepTexts[1], `Breadcrumb step (Covert Delivery) didn't match!`).toMatch('Covert Delivery');
            baseExpect(stepTexts[2], `Breadcrumb step (Mission Funding) didn't match!`).toMatch('Mission Funding');

            let step : string = "Rendezvous Location";
            baseExpect(await currentPage.isBreadCrumbStepHighlighted(step), `Step: ${step} NOT highlighted in Billing Page`).toBe(true);
            step = "Covert Delivery";
            baseExpect(await currentPage.isBreadCrumbStepHighlighted(step), `Step: ${step} NOT highlighted in Billing Page`).toBe(true);
            step = "Mission Funding";
            baseExpect(await currentPage.isBreadCrumbStepHighlighted(step), `Step: ${step} NOT highlighted in Billing Page`).toBe(true) ;

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyProductInOrderDetails(currentPage : OrderSummaryPage, expectedMessage : string, productName: string, fsbd: Record<string, string>) {
        const assertionName = 'verifyProductInOrderDetails';
        let pass = false;
        let errorMsg: string = ''

        try {
            console.log('Starting verifyProductInOrderDetails!');
            const orderSummary : Record<string, string[]> = await currentPage.getProductDetailsInOrderSummary();
            const productDetails: string[] = orderSummary[productName];
            const quantity: string = productDetails[1];
            const productTotalPrice : string = productDetails[2];
            const pricePerProduct : string = productDetails[3];

            const expectedQuantity: string = fsbd[`${productName}_quantity`];
            const expectedProductTotalPrice : string = fsbd[`${productName}_product_total_price`];
            const expectedPricePerProduct : string = fsbd[`${productName}_price_per_product`];

            baseExpect(quantity, "Product Quantity didn't match!").toEqual(expectedQuantity);
            baseExpect(productTotalPrice, "Product price didn't match!").toEqual(expectedProductTotalPrice);
            baseExpect(pricePerProduct, "Price per product didn't match!").toEqual(expectedPricePerProduct);

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyOrderDetails(currentPage : OrderSummaryPage, expectedMessage : string, fsbd: Record<string, string>) {
        const assertionName = 'verifyOrderDetails';
        let pass = false;
        let errorMsg: string = ''

        try {
            console.log('Starting verifyOrderDetails!');
            const expectedSubtotal: string = fsbd['order_subtotal'];
            const expectedShippingCharges : string = fsbd['order_shipping_charges'];
            const expectedTaxes : string = fsbd['order_taxes'];
            const expectedOrderTotal : string = fsbd['order_total'];

            baseExpect(await currentPage.getOrderSubTotal(), 'Sub Total is NOT matching!').toEqual(expectedSubtotal);
            baseExpect(await currentPage.getOrderShipping(), 'Shipping Charges is NOT matching!').toEqual(expectedShippingCharges);
            baseExpect(await currentPage.getOrderTax(), 'Taxes is NOT matching!').toEqual(expectedTaxes);
            baseExpect(await currentPage.getOrderTotal(), 'Order Total is NOT matching!').toEqual(expectedOrderTotal);

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyPageFooter(currentPage : HomePage, expectedMessage : string) {
        const assertionName = 'verifyPageFooter';
        let pass = false;
        let errorMsg: string = ''

        try {
            console.log('Starting verifyPageFooter!');
            let sectionTitle : string = "Quick Links";
            let linkTexts: string[] = await currentPage.getLinkTextsUnderSectionInPageFooter(sectionTitle);
            baseExpect(linkTexts[0], `First link under section: ${sectionTitle} in page footer didn't match!`).toMatch('Gadget Repository');
            baseExpect(linkTexts[1], `Second link under section: ${sectionTitle} in page footer didn't match!`).toMatch('About');

            sectionTitle  = "Tools";
            linkTexts = await currentPage.getLinkTextsUnderSectionInPageFooter(sectionTitle);
            baseExpect(linkTexts[0], `First link under section: ${sectionTitle} in page footer didn't match!`).toMatch('Information');
            baseExpect(linkTexts[1], `Second link under section: ${sectionTitle} in page footer didn't match!`).toMatch('Topology');

            const contactMethods : string[] = await currentPage.getContactMethodsInPageFooter();
            baseExpect(contactMethods[0], "First contact method section: CONTACT in page footer didn't match!").toMatch('Email');
            baseExpect(contactMethods[1], "Second contact method under section: CONTACT in page footer didn't match!").toMatch('Phone');

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyOrderSummaryPage(currentPage : OrderSummaryPage, expectedMessage : string) {
        const assertionName = 'verifyOrderSummaryPage';
        let pass = false;
        let errorMsg: string = ''

        try {
            console.log('Starting verifyOrderSummaryPage!');
            const warningMsgDisplayed = await currentPage.isWarningMessageDisplayed();
            const warningMsg : string = await currentPage.getWarningMessage();
            baseExpect(warningMsg, 'Warning message NOT matching in Order Summary Page!').toEqual(`Warning This site is for demonstration/educational purposes only, this order is not genuine`);

            const progressBarStages : string[] = await currentPage.getProgressBarStages();
            baseExpect(progressBarStages.length, 'Stages size count is NOT 3').toEqual(3);
            let stage : string = "Order placed";
            baseExpect(progressBarStages[0], `First stage: ${stage} is NOT matching!`).toEqual(stage);
            stage = "Processing";
            baseExpect(progressBarStages[1], `Second stage: ${stage} is NOT matching!`).toEqual(stage);
            stage = "Shipped";
            baseExpect(progressBarStages[2], `Third stage: ${stage} is NOT matching!`).toEqual(stage);

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },

    async verifyProductCatalog(page : Page, expectedMessage : string, category : string, product : string, price : string) {
        const assertionName = 'verifyProductCatalog';
        let pass = false;
        let errorMsg: string = ''

        try {
            console.log(`Starting verifyProductCatalog! Category: ${category} , Product: ${product} , Price: ${price}`);

            const homePage = new HomePage(page);
            await homePage.goToUrl('http://localhost:8888');

            const briefcaseIconDisplayed : boolean = await homePage.isBriefcaseIconDisplayed();
            baseExpect(briefcaseIconDisplayed, "Briefcase Icon NOT Displayed!").toBe(true);

            await homePage.clickExploreButton();
            const gadgetRepositoryPage : GadgetRepositoryPage = new GadgetRepositoryPage(page);

            const productCardExistInCategory : boolean = await gadgetRepositoryPage.isProductCardExistInCategory(category, product);
            baseExpect(productCardExistInCategory, `Unable to find Product: ${product} in Category: ${category}`).toBe(true);
            const productDetails : string = await gadgetRepositoryPage.getProductCardDetails(product);
            baseExpect(productDetails, `Product's Price NOT matched for Product: ${product} , Price: ${price} in Product Details: ${productDetails}`).toContain(price);

            pass = true;
        } catch (e) {
            pass = false;
            errorMsg = `Error : ${e}`
            console.error(errorMsg);
        }
        return {
            pass,
            message: () => `"${expectedMessage}" , ${errorMsg}`,
            name: assertionName,
        };
    },
});