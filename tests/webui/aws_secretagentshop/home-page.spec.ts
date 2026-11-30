import { test, expect as baseExpect } from '../../../libs/fixtures/aws-secret-agent-shop/baseTest';
import {CommonAssertions} from '../../../libs/fixtures/aws-secret-agent-shop/common-assertions';
import {HomePage} from "../../../libs/pages/aws-secret-agent-shop/HomePage";
import { ConfigManager } from "../../../libs/core/ConfigManager";

const config : ConfigManager = ConfigManager.getInstance();

test.describe('AWS Secret Agent Shop', () => {
    test('Verify Home Page', async ({page}) => {

        const homePage = new HomePage(page);
        const appURL : string = config.getString('aws_secretagentshop_url');
        console.log('App URL: ', appURL);

        await homePage.goToUrl(appURL);

        const pageTitle: string = await homePage.getPageTitle();
        baseExpect(pageTitle, "Page Title didn't match").toEqual('Demo Store');

        await CommonAssertions(homePage).verifyPageHeader('Page Header verification failed!');
        await CommonAssertions(homePage).verifyPageFooter('Page Footer verification failed!');

        const exploreButtonDisplayed : boolean = await homePage.isExploreButtonDisplayed();
        baseExpect(exploreButtonDisplayed, "Explore Button NOT Displayed!").toBe(true);

        const briefcaseIconDisplayed : boolean = await homePage.isBriefcaseIconDisplayed();
        baseExpect(briefcaseIconDisplayed, "Briefcase Icon NOT Displayed!").toBe(true);

        let linkText = "View Gadget Repository";
        let linkExist : boolean = await homePage.doesLinkExist(linkText);
        baseExpect(linkExist, `Link: ${linkText} NOT Found!`).toBe(true);

        linkText = "Explore";
        linkExist = await homePage.doesLinkExist(linkText);
        baseExpect(linkExist, `Link: ${linkText} NOT Found!`).toBe(true);

        let sectionTitle = "Mission Critical Gear";
        let sectionHeaderExist : boolean = await homePage.doesHeaderExist(sectionTitle);
        baseExpect(sectionHeaderExist, `Header: ${sectionTitle} NOT found!`).toBe(true);

        let productName : string = "Aqua Ace GT";
        let isProductDisplayed : boolean = await homePage.isProductDisplayed(productName);
        baseExpect(isProductDisplayed, `Product Name: ${productName} NOT found / visible!`).toBe(true);

        productName = "Audio-Illusion Spinner";
        isProductDisplayed = await homePage.isProductDisplayed(productName);
        baseExpect(isProductDisplayed, `Product Name: ${productName} NOT found / visible!`).toBe(true);

        productName = "Facechanger Formal Wear";
        isProductDisplayed = await homePage.isProductDisplayed(productName);
        baseExpect(isProductDisplayed, `Product Name: ${productName} NOT found / visible!`).toBe(true);

        sectionTitle = "The most public Secret Shop";
        sectionHeaderExist = await homePage.doesHeaderExist(sectionTitle);
        baseExpect(sectionHeaderExist, `App Title: ${sectionTitle} NOT found!`).toBe(true);

        sectionTitle = "Why Choose Us";
        sectionHeaderExist = await homePage.doesHeaderExist(sectionTitle);
        baseExpect(sectionHeaderExist, `Sub Section Title: ${sectionTitle} NOT found!`).toBe(true);

        const reasonTexts : string[] = await homePage.getReasonToChooseUs();
        baseExpect(reasonTexts.length, 'Incorrect number of reasons to choose us!').toEqual(3);

        let reason : string = "Covert Shipping";
        baseExpect(reasonTexts[0], `Reason to choose us: ${reason} NOT found!`).toEqual(reason);

        reason = "Mission Guarantee";
        baseExpect(reasonTexts[1], `Reason to choose us: ${reason} NOT found!`).toEqual(reason);

        reason = "Support";
        baseExpect(reasonTexts[2], `Reason to choose us: ${reason} NOT found!`).toEqual(reason);

        console.log("Verified Home Page!");
    });
});
