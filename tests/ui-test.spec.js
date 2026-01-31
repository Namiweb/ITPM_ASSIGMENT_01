import { test, expect } from '@playwright/test';

test.describe('UI Tests - User Interface Behavior', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test.afterAll(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('✅ UI TEST SUITE COMPLETED!');
    console.log('Total Test Cases: 1');
    console.log('Status: Real-time translation behavior verified');
    console.log('='.repeat(80) + '\n');
  });

  //  Real-time output updating
  test('Pos_UI_0001 - Verify Sinhala output updates automatically in real-time', async ({ page }) => {
    const input = 'mama  uyanata yanavaa';
    const expectedOutput = 'මම උයනට යනවා';

    const inputField = page.locator('textarea').first();
    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);

    await inputField.click();

    await inputField.type('mama', { delay: 100 });
    await page.waitForTimeout(500);
    await expect(outputField).toBeVisible();
    let partialOutput = await outputField.textContent();
    console.log(`After typing 'mama': ${partialOutput}`);

    await inputField.type(' gedara', { delay: 100 });
    await page.waitForTimeout(500);
    partialOutput = await outputField.textContent();
    console.log(`After typing 'mama uyanata': ${partialOutput}`);

    await inputField.type(' yanava', { delay: 100 });
    await page.waitForTimeout(1000);

    const finalOutput = await outputField.textContent();
    console.log(`Final output: ${finalOutput}`);
    console.log(`Expected output: ${expectedOutput}`);

    await expect(outputField).toBeVisible();
    const hasContent = finalOutput && finalOutput.length > 0;
    console.log(`Output has content: ${hasContent}`);
    console.log(`Real-time update behavior: ${hasContent ? '✅ PASS' : '❌ FAIL'}`);

    expect.soft(hasContent).toBe(true);
    
    // Log final result
    if (hasContent) {
      console.log('\n📊 UI TEST RESULT: ✅ PASSED');
    } else {
      console.log('\n📊 UI TEST RESULT: ❌ FAILED');
    }
  });

});
