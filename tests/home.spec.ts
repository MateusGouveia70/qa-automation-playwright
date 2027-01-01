import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'

test.describe('Home Page - Smoke Tests', () => {

    let homepage: HomePage;

    test.beforeEach(async ({ page }) => {
        homepage = new HomePage(page);
        await homepage.goto();
    });

    test('should display the homepage successfully', async ({ page }) => {
        const homepage = new HomePage(page)

        await expect(page).toHaveTitle(/Automation Exercise/);

        await page.reload({
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await expect(homepage.mainHeading).toBeVisible();
    });
    
    test('should navigate to the products page when clicking on the products link', async ( {page } ) => {

        await homepage.clickProducts();

        await expect(page).toHaveURL(/\/products/);

        await expect(
            page.getByRole('heading', {
                name: 'All Products'
            })
        ).toBeVisible();

    });

    test('should navigate to the cart page when clicking on the cart link', async ( {page } ) => {

        await homepage.clickCart();

        await expect(page).toHaveURL(/\/view_cart/);

        await expect(
            page.getByText('Shopping Cart', {
             exact: true })
        ).toBeVisible();

    });

    test('should navigate to the signup/login page when clicking on the signup/login link', async ( {page } ) => {

        await homepage.clickSignUpLogin();

        await expect(page).toHaveURL(/\/login/);

        await expect(
            page.getByText('Login to your account')
        ).toBeVisible();
    })

    test('should navigate to the test cases page when clicking on the test cases link', async ( {page } ) => {

        await homepage.clickTestCases();

        await expect(page).toHaveURL(/\/test_cases/);

        await expect(
            page.getByText('Test Case 9: Search Product'),
        ).toBeVisible();
    });

    test('should navigate to the API testing page when clicking on the API testing link', async ( {page } ) => {

        await homepage.clickApiTesting();

        await expect(page).toHaveURL(/\/api_list/);

        await expect(
            page.getByText('API 3: Get All Brands List')
        ).toBeVisible();
    });

    test('should navigate to the video tutorials page when clicking on the video tutorials link', async ( {page } ) => {

        await homepage.clickVideoTutorials();

        await expect(page).toHaveURL("https://www.youtube.com/c/AutomationExercise");
    });

    test('should navigate to the contact us page when clicking on the contact us link', async ( {page } ) => {

        await homepage.clickContactUs();

        await expect(page).toHaveURL(/\/contact_us/);

        await expect(
            page.getByText('Get In Touch')
        ).toBeVisible();
    });

   
});
