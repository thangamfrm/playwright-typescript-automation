import { test, expect as baseExpect } from '../../../libs/fixtures/aws-secret-agent-shop/baseTest';
import {CommonAssertions} from '../../../libs/fixtures/aws-secret-agent-shop/common-assertions';
import {HomePage} from "../../../libs/pages/aws-secret-agent-shop/HomePage";
import { ConfigManager } from "../../../libs/core/ConfigManager";

const config : ConfigManager = ConfigManager.getInstance();

test.describe('AWS Secret Agent Shop', () => {
    test('Verify Page Footer Links', async ({page}) => {

        const homePage = new HomePage(page);
        const appURL : string = config.getString('aws_secretagentshop_url');
        console.log('App URL: ', appURL);
        await homePage.goToUrl(appURL);

        await CommonAssertions(homePage).verifyPageHeader('Page Header verification failed!');
        await CommonAssertions(homePage).verifyPageFooter('Page Footer verification failed!');

        const sectionTitle = "Quick Links";
        const linksUnderSection : string[] = await homePage.getLinkTextsUnderSectionInPageFooter(sectionTitle);
        console.log(linksUnderSection);
        await homePage.clickLinkUnderSectionInPageFooter(sectionTitle, linksUnderSection[0]);

        const isGadgetRepoLinkDisplayed : boolean = await homePage.isGadgetRepositoryLinkDisplayed();
        baseExpect(isGadgetRepoLinkDisplayed, `Invalid first link: ${linksUnderSection[0]}`).toBe(true);

        console.log("Verified Page Footer Links!");
    });
});
