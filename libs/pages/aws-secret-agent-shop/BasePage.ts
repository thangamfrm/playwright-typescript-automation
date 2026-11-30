import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { AutomationError } from "../../core/AutomationError";
import { fakerEN_US as faker } from "@faker-js/faker";

export class SecretAgentShopBasePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async getBriefcaseIconLocator(): Promise<Locator> {
        return this.currentPage.locator('i.fa-briefcase');
    }

    async isBriefcaseIconDisplayed(): Promise<boolean> {
        console.log('Checking briefcase icon displayed');
        try {
            const briefcaseIconLocator: Locator = await this.getBriefcaseIconLocator()
            console.log(`briefcase icon count: ${await briefcaseIconLocator.count()} and first element visible: ${briefcaseIconLocator.first().isVisible()}`);
            return await briefcaseIconLocator.count() == 1 && briefcaseIconLocator.first().isVisible();
        } catch (error: unknown) {
            console.error('Error occurred while checking briefcase icon displayed', String(error));
            return false;
        }
    }

    async clickBriefCaseIcon(): Promise<void> {
        await (await this.getBriefcaseIconLocator()).click()
    }

    async isHomeLinkDisplayed(): Promise<boolean> {
        console.log('Checking Home Link Displayed in Page Header');
        try {
            const homeLinkLocator: Locator = this.currentPage.locator(`a[id='menu-home']`)
            return await homeLinkLocator.count() == 1 && homeLinkLocator.first().isVisible();
        } catch (error: unknown) {
            console.error('Error occurred while checking Home Link Displayed in Page Header', String(error));
            return false;
        }
    }

    async isGadgetRepositoryLinkDisplayed(): Promise<boolean> {
        console.log('Checking GadgetRepository Link Displayed in Page Header');
        try {
            const gadgetRepoLocator: Locator = this.currentPage.locator(`a[id='menu-catalog']`)
            return await gadgetRepoLocator.count() == 1 && await gadgetRepoLocator.first().isVisible();
        } catch (error: unknown) {
            console.error('Error occurred while checking Gadget Repository Displayed in Page Header', String(error));
            return false;
        }
    }

    async getShoppingCartLocator(): Promise<Locator> {
        return this.currentPage.locator("a[id='go-cart']");
    }

    async isShoppingCartDisplayed(): Promise<boolean> {
        console.log('Checking ShoppingCartDisplayed in Page Header');
        try {
            const locator = await this.getShoppingCartLocator();
            return await locator.count() == 1 && locator.first().isVisible();
        } catch (error: unknown) {
            console.error('Error occurred while checking ShoppingCartDisplayed', String(error));
            return false;
        }
    }

    async clickShoppingCart(): Promise<void> {
        console.log('Clicking ShoppingCart');
        try {
            await (await this.getShoppingCartLocator()).click()
        } catch (error) {
            throw new AutomationError(`Error occurred while clicking ShoppingCart: ${String(error)}`);
        }
    }

    async getShoppingCartSize(): Promise<string> {
        const text = await (await this.getShoppingCartLocator()).textContent();
        return text?.trim() ?? '';
    }

    async isProductDisplayed(productName: string): Promise<boolean> {
        console.log(`Checking ProductDisplayed with name: ${productName}`);
        try {
            const productLocator: Locator = await this.currentPage.locator('.product-name').filter({hasText: productName})
            console.log(`Product Count: ${productLocator.count()} , Visible: ${productLocator.isVisible()}`);
            return await productLocator.count() == 1 && productLocator.first().isVisible();
        } catch (error) {
            console.error('Error occurred while checking ProductDisplayed', String(error));
            return false;
        }
    }

    async getProductCardLocator(productName: string): Promise<Locator> {
        return this.currentPage.locator('.product-card').filter({hasText: productName})
    }

    async isProductCardDisplayed(productName: string): Promise<boolean> {
        console.log(`Checking ProductCardDisplayed with name: ${productName}`);
        try {
            const productLocator: Locator = await this.getProductCardLocator(productName);
            return await productLocator.count() > 0 && productLocator.first().isVisible();
        } catch (error) {
            console.error('Error occurred while checking ProductCardDisplayed', String(error));
            return false;
        }
    }

    async getProductCardDetails(productName: string): Promise<string> {
        console.log(`Getting ProductCardDetails for ${productName}`);
        try {
            const productCardLocator: Locator = await this.getProductCardLocator(productName);
            const productCardDetails = await productCardLocator.textContent();
            const trimmedCardDetails = productCardDetails?.trim() ?? '';
            console.log(`Product Details: ${trimmedCardDetails}`);
            return trimmedCardDetails
        } catch (error) {
            throw new AutomationError(`Error occurred while getting ProductCardDetails: ${productName} ${String(error)}`);
        }
    }

    async addProductToLoadout(productName: string): Promise<void> {
        console.log(`Adding ProductToLoadout for ${productName}`);
        try {
            const productCardLocator = await this.getProductCardLocator(productName);
            console.log(`Product Card Count: ${ await productCardLocator.count()} , Visible: ${await productCardLocator.isVisible()}`)
            const filteredProductCardLocator = productCardLocator.locator('button', {hasText: "Add to Loadout"});
            await filteredProductCardLocator.click();
        } catch (error) {
            throw new AutomationError(`Error occurred while adding ProductToLoadout: ${String(error)}`);
        }
    }

    async isCheckoutButtonDisplayed(): Promise<boolean> {
        console.log('Checking Checkout Button Displayed in Page Header');
        try {
            const checkoutButtonLocator: Locator = this.currentPage.locator('#checkout');
            return await checkoutButtonLocator.count() == 1 && checkoutButtonLocator.isVisible();
        } catch (error) {
            console.error(`Error occurred while checking checkout button displayed: ${String(error)}`)
            return false;
        }
    }

    async getButtonLocatorByText(text: string): Promise<Locator> {
        return this.currentPage.locator("#checkout-submit", {hasText: text});
    }

    async getContinueButtonLocator(): Promise<Locator> {
        return this.getButtonLocatorByText("Continue");
    }

    async clickContinueButton(): Promise<void> {
        console.log('Clicking Continue Button');
        try {
            await (await this.getContinueButtonLocator()).click();
        } catch (error) {
            throw new AutomationError(`Error occurred while clicking ContinueButton: ${String(error)}`);
        }
    }

    async isContinueButtonDisplayed(): Promise<boolean> {
        console.log('Checking Continue Button Displayed');
        try {
            const continueButtonLocator: Locator = await this.getContinueButtonLocator()
            return await continueButtonLocator.count() == 1 && continueButtonLocator.isVisible();
        } catch (error) {
            console.error(`Error occurred while checking ContinueButton displayed: ${String(error)}`);
            return false;
        }
    }

    async getBreadCrumbTrailStepLocators(): Promise<Locator[]> {
        return this.currentPage.locator("div.step-item").all()
    }

    async getBreadCrumbTrailStepTexts(): Promise<string[]> {
        console.log('Getting BreadCrumb Trail Step Texts');
        let breadCrumbLocators: Locator[] = await this.getBreadCrumbTrailStepLocators()
        let stepTexts:string[] = [];
        try {
            for (const locator of breadCrumbLocators) {
                const rawText = await locator.textContent();
                const stepText = rawText ? rawText.trim() : '';

                console.info(`Breadcrumb Trail Step Text: ${stepText}`);
                stepTexts.push(stepText);
            }
            console.info(`Count of Breadcrumb Trail Step Texts: ${stepTexts.length}`);
            return stepTexts;
        } catch (error) {
            throw new AutomationError(`Error occurred while getting BreadCrumb Trail Step texts: ${String(error)}`);
        }
    }

    async isBreadCrumbStepHighlighted(step: string): Promise<boolean> {
        console.log(`Checking BreadCrumb Step highlighted: ${step}`);
        try {
            const breadCrumbLocators:Locator[] = await this.currentPage.locator("div.text-primary-500").all()
            for (const locator of breadCrumbLocators) {
                const text = await locator.textContent();
                if (text?.trim() === step) {
                    return true;
                }
            }
            return false;
        } catch (error) {
            console.error(`Error occurred while checking BreadCrumb Step highlighted: ${String(error)}`);
            return false;
        }
    }

    async getBackToCartButtonLocator(): Promise<Locator> {
        return this.currentPage.locator("xpath=//button[normalize-space()='Back to Cart']")
    }

    async isBackToCartButtonDisplayed(): Promise<boolean> {
        console.log('Checking Back to Cart Button Displayed');
        try {
            return (await this.getBackToCartButtonLocator()).isVisible()
        } catch (error) {
            return false;
        }
    }

    async clickBackToCartButton(): Promise<void> {
        console.log('Clicking Back to Cart');
        await (await this.getBackToCartButtonLocator()).click()
    }

    async getWarningMessageLocator(): Promise<Locator> {
        return this.currentPage.locator("div[role='alert']")
    }

    async isWarningMessageDisplayed(): Promise<boolean> {
        console.log('Checking Warning Message Displayed');
        const warningMessageLocator: Locator = await this.getWarningMessageLocator();
        return await warningMessageLocator.count() > 0 && warningMessageLocator.isVisible()
    }

    async getWarningMessage(): Promise<string> {
        console.log('Getting Warning Message');
        try {
            const rawText = await (await this.getWarningMessageLocator()).textContent();
            const warningText = rawText?.trim() ?? '';
            const cleanList = warningText
                .split(/\r?\n/)
                .map((line) => line.trim())
                .filter((line) => line.length > 0);
            return `${cleanList[0]} ${cleanList[1]} ${cleanList[2]}`;
        } catch (error) {
            throw new AutomationError(`Error occurred while getWarningMessage: ${String(error)}`);
        }
    }

    async getLinksUnderSectionInPageFooter(sectionTitle:string): Promise<Locator[]> {
        console.log('Getting links under section in Page Header');
        return this.currentPage.locator(`//h3[contains(text(), '${sectionTitle}')]/..//a`).all()
    }

    async getLinkTextsUnderSectionInPageFooter(sectionTitle:string): Promise<string[]> {
        console.log(`Getting Link Texts Under Section In Page Footer: ${sectionTitle}`);
        const linkTexts: string[] = [];
        try {
            const locators = await this.getLinksUnderSectionInPageFooter(sectionTitle);
            for (const locator of locators) {
                const text = await locator.textContent();
                const linkText = text ? text.trim() : '';
                linkTexts.push(linkText);
            }

            console.info(`Link texts: ${JSON.stringify(linkTexts)} under section: ${sectionTitle}`);
            return linkTexts;
        } catch (error) {
            throw new AutomationError(`Error occurred while getLinkTextsUnderSection: ${String(error)}`);
        }
    }

    async clickLinkUnderSectionInPageFooter(sectionTitle:string, linkText:string): Promise<void> {
        console.log(`Clicking Link: ${linkText} , Under Section: ${sectionTitle} in Page Header`);
        try {
            const locators = await this.getLinksUnderSectionInPageFooter(sectionTitle);

            for (const locator of locators) {
                const text = await locator.textContent();
                if (text?.trim() === linkText) {
                    await locator.click();
                    console.log(`Clicked Link: ${linkText} under section: ${sectionTitle}`);
                    return;
                }
            }
        } catch (error) {
            throw new AutomationError(`Error occurred while clicking Link under section in page footer: ${String(error)}`);
        }
        throw new AutomationError(`Unable to find link: ${linkText} under section: ${sectionTitle}`);
    }

    async getContactMethodsInPageFooter(): Promise<string[]> {
        console.log('Getting Contact Methods In Page Footer');
        try {
            const contactMethods: string[] = [];
            const locators = await this.currentPage.locator(`//h3[contains(text(), 'Contact')]/..//li`).all();

            for (const locator of locators) {
                const text = await locator.textContent();
                if (text) {
                    contactMethods.push(text.trim());
                }
            }
            return contactMethods;
        } catch (error) {
            throw new AutomationError('Error occurred while getContact Methods In Page Footer');
        }
    }

    async generateFakeShippingAndBillingDetails() : Promise<Record<string, string>> {
        const fsbd : Record<string, string> = {};
        fsbd['first_name'] = faker.person.firstName();
        fsbd['last_name'] = faker.person.lastName();
        fsbd['email_address'] = `${fsbd['first_name']}_${fsbd['last_name']}@sdet.com`;
        fsbd['street_address'] = faker.location.streetAddress();
        fsbd['city'] = faker.location.city();
        const stateAbbr = faker.location.state({ abbreviated: true })
        fsbd['state'] = stateAbbr;
        fsbd['zip'] = faker.location.zipCode({ state: stateAbbr });
        fsbd['full_name'] = `${fsbd['first_name']}_${fsbd['last_name']}`;
        fsbd['card_number'] = faker.finance.creditCardNumber('4##############L');
        fsbd['expiry_date'] = faker.date.future().toLocaleDateString('en-US', {
            month: '2-digit',
            year: '2-digit',
        }); // e.g., '08/28'
        fsbd['cvv'] = faker.finance.creditCardCVV();

        return fsbd;
    }

}
