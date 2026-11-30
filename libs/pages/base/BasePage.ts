import {Locator, Page} from '@playwright/test';

export class BasePage {
    readonly currentPage: Page;

    constructor(page: Page) {
        this.currentPage = page;
    }

    async getPageTitle(): Promise<string> {
        return this.currentPage.title();
    }

    async clickLink(linkText: string): Promise<void>    {
        await this.currentPage.getByText(linkText).click();
    }

    async doesLinkExist(linkText: string): Promise<boolean> {
        console.log(`Checking link exist with text:: ${linkText}`);
        try {
            const links = await this.currentPage.getByRole("link", { name: linkText } ).all();
            return links.length > 0
        } catch (error) {
            console.error("Error occurred while checking link: ", String(error));
            return false;
        }
    }

    async doesHeaderExist(headerText: string): Promise<boolean> {
        console.log(`Checking header exist with text:: ${headerText}`);
        try {
            const headings = await this.currentPage.getByRole("heading", { name: headerText } ).all();
            return headings.length > 0
        } catch (error) {
            console.error("Error occurred while checking header: ", String(error));
            return false;
        }
    }

    async enterTextInField(label: string, text: string): Promise<void> {
        console.log(`In Field: ${label} , Enter text: ${text}`);
        try {
            await this.currentPage.getByLabel(label).fill(text);
        } catch (error) {
            console.error(`Error occurred while Entering Text. Field label: ${label} , Text: ${text}"`, String(error));
            throw error;
        }
    }

    async getButtonLocatorByLabel(buttonText: string): Promise<Locator> {
        console.log(`Getting locator by label: ${buttonText}`);
        return this.currentPage.getByRole("button", {name: buttonText});
    }

    async enterTextInFieldUsingNameAttribute(fieldNameAttr: string, text: string): Promise<void> {
        console.log(`In Field with name attribute: ${fieldNameAttr} , Enter text: ${text}`);
        try {
            await this.currentPage.locator(`input[name='${fieldNameAttr}']`).fill(text);
        } catch (error) {
            console.error(`Error occurred while Entering Text in Field with name attribute: ${fieldNameAttr}, Text: ${text}`, String(error));
            throw error;
        }
    }

/*    async clickLink() {
        await test.step(`Log in using with username: ${username} and password: ${password}`, async () => {
            await this.usernameField.fill(username);
            await this.passwordField.fill(password);
            await this.loginButton.click();
        });
    }*/

}