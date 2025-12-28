const { test, expect, describe } = require('@playwright/test');

describe("Handle Drop Down Test ",()=>{

    test("Handle Static Dropdown", async ({page})=>{
        // Navigate to the specified URL
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        await page.locator('select.form-control').selectOption('Teacher')
        await page.pause();
    });

    test.only("Handle Radio Button", async ({page})=>{
        // Navigate to the specified URL
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        await page.locator('label.customradio').last().check();
        await expect(page.locator('label.customradio').last()).toBeChecked();
        const isChecked = await page.locator('label.customradio').first().isChecked();
        await expect(isChecked).toBeFalsy();
        await page.locator('#okayBtn').click();
    });

        test.only("Grab Attribute Value and perfrom assertion", async ({page})=>{
        // Navigate to the specified URL
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

        const classAttribute = await page.locator('body>a').getAttribute('class');
        await expect(classAttribute).toContain('blinkingText');

    });
})