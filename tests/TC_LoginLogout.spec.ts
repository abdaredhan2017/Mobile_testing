//--Loginlogout
// Mobile Testing: Application needs to be tested in mobile
// With the help of playwright we cannot automate native/mobile apps
// But, with the help of playwright we can open the application in mobile browser
// Automation Testing: Playwright: inbult feature of Emulators[Virtual Mobile Devices]

import {test, devices} from '@playwright/test';

test.use(devices['Pixel 5']);                   // Set device Emulation or set emulator

test('Login Logout', async({page}) => {
    await page.goto('https://ctcorphyd.com/SureshIT/login.php');
    await page.waitForTimeout(3000);
    console.log("Application Opened");

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    await page.waitForTimeout(3000);
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.waitForTimeout(3000);
    
    await page.locator("//input[@value='Login']").tap();
    console.log("Login Completed");
    await page.waitForTimeout(3000);

    await page.getByText("Logout").tap();
    console.log("Logout Completed");
    await page.waitForTimeout(3000);
});