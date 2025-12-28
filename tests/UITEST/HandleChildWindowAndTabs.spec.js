const { test, expect, describe } = require('@playwright/test');

describe('Handle Child Windows',()=>{
    test.only('Handle Child Window', async ({browser})=>{
        //Navigate to the specified URL
        //DOCS : https://playwright.dev/docs/api/class-page
        //DOSC : https://playwright.dev/docs/api/class-browser
        const context =  await browser.newContext();
        const originalPage = await context.newPage();
        await originalPage.goto('https://rahulshettyacademy.com/loginpagePractise/');
        await originalPage.locator('#username').fill('rahulshetty');
        const [childPage] = await Promise.all([context.waitForEvent('page'), originalPage.locator('body>a').click()]);
        const text  = await childPage.locator(`[class="linkWrapper blockquote-box blockquote-success clearfix"]>p`).textContent();
        console.log(text);
    });
})