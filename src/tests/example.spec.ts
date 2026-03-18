import {test, expect} from '@playwright/test';

test('Go to irctc and search', async({page})=> {
    await page.goto('https://www.irctc.co.in/');

    await page.waitForTimeout(5000);
    await page.locator('[class="text-center col-xs-12"]').getByRole('button', {name: 'OK'}).click();


    await page.locator('[aria-label="Enter From station. Input is Mandatory."]').fill('YPR');
    await page.getByText(' YESVANTPUR JN - YPR ').click();

    await page.locator('[aria-label="Enter To station. Input is Mandatory."]').fill('KLBG');
    await page.getByText(' KALABURAGI - KLBG ').click();

    await page.locator('[class="ng-tns-c69-9 ui-calendar"]').click();
    await page.locator('tbody').locator('tr[class="ng-tns-c69-9 ng-star-inserted"]').nth(1).getByText('12').click();

    await page.locator('[id="journeyClass"]').click();
    await page.locator('[aria-label="AC First Class (1A) "]').click();

    await page.locator('[id="journeyQuota"]').click();
    await page.locator('[aria-label="LADIES"]').click();

    await page.getByRole('button', {name: ' Search Trains '}).click();



})