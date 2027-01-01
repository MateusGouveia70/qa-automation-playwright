import { type Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly mainHeading;
    readonly productsLink;
    readonly cartLink;
    readonly singUpLoginLink;
    readonly testCaseLink;
    readonly apiTestingLink;
    readonly videoTutorialsLink;
    readonly contactUsLink;

    constructor(page: Page){
        this.page = page;

        this.mainHeading = page.getByRole('heading', {
            name: 'Full-Fledged practice website for Automation Engineers',
            exact: true
        })

        this.productsLink = page.getByRole('link', {
            name: 'Products'
        })

        this.cartLink = page.getByRole('link', {
            name: 'Cart'
        })

        this.singUpLoginLink = page.getByRole('link', {
            name: 'Signup / Login'
        })

        this.testCaseLink = page.locator('a[href="/test_cases"]:not(.test_cases_list)'); 

        this.apiTestingLink = page.getByRole('link', {
            name: 'API Testing'
        })

        this.videoTutorialsLink = page.getByRole('link', {
            name: 'Video Tutorials'
        })

        this.contactUsLink = page.getByRole('link', {
            name: 'Contact Us'
        })
    }

    async goto() {
        await this.page.goto('/', {
            waitUntil: 'domcontentloaded'
        });
    }

    async clickProducts() {
        await this.productsLink.click();
    }

    async clickCart() {
        await this.cartLink.click();
    }
    
    async clickSignUpLogin() {
        await this.singUpLoginLink.click();
    }

    async clickTestCases() {
        await this.testCaseLink.click();
    }

    async clickApiTesting() {
        await this.apiTestingLink.click();
    }

    async clickVideoTutorials() {
        await this.videoTutorialsLink.click();
    }

    async clickContactUs() {
        await this.contactUsLink.click();
    }
}