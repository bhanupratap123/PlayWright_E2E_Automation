require('@playwright/test');
const { test, expect } = require('@playwright/test');

test.skip('First Playwright Test - UIBasics', async ({ page }) => {
    // Navigate to the specified URL
    await page.goto('https://www.google.com/');

    // Verify the page title
    await expect(page).toHaveTitle('Google');
});

test('Browser context playwright test', async ({browser }) => {
    const context =  await browser.newContext();
    const page = await context.newPage();
    
    // Navigate to the specified URL
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Insert credential and login
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin121');
    await page.locator('button[type="submit"]').click(); 

    const errorMessage = await page.locator('[class="oxd-alert-content oxd-alert-content--error"]>p').textContent();
    console.log("Error Message is: " + errorMessage);
    expect(errorMessage).toContain('Invalid credentials');

    //Erase the message from the password field
    await page.locator('input[name="password"]').clear();
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    const dashboardTitle = await page.locator('span[class="oxd-topbar-header-breadcrumb"]>h6').textContent();

    console.log("Dashboard Title is: " + dashboardTitle);
    expect(dashboardTitle).toBe('Dashboard');
});

test.only('Handle Multiple elements', async ({page }) => {

    // Navigate to the specified URL
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Insert credential and login
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click(); 
    const allText= await page.locator('[class="oxd-main-menu"]>li').allTextContents();
    console.log(allText);
    await page.locator('[class="oxd-main-menu"]>li').nth(1).click();
    //Wait until network is made
    await page.waitForLoadState('networkidle');
    //Wait for the h6 element to be visible and also will be working with single element
    await page.locator('h6').waitFor();
    const h6Text = await page.locator('h6').textContent();
    console.log("H6 Text is: " + h6Text);
    expect(h6Text).toBe('PIM');
});