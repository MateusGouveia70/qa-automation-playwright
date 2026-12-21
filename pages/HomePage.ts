import { type Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly mainHeading;

    constructor(page: Page){
        this.page = page;

        this.mainHeading = page.getByRole('heading', {
            name: 'Full-Fledged practice website for Automation Engineers',
            exact: true
        })
       
    }

    async goto() {
        await this.page.goto('/', {
            waitUntil: 'domcontentloaded'
        });
    }
}