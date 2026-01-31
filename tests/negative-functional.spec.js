import { test, expect } from '@playwright/test';

test.describe('Negative Functional Tests - Singlish to Sinhala Translation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test.afterAll(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('⚠️ NEGATIVE FUNCTIONAL TESTS - EXPECTED TO FAIL');
    console.log('Total Test Cases: 10');
    console.log('Status: Edge cases that should demonstrate translation limitations');
    console.log('='.repeat(80) + '\n');
  });

 
  test('Neg_Fun_0001 - Convert joined words without proper spacing', async ({ page }) => {
    const input = 'mama pansalata yanavaa';
    const expectedOutput = 'මම පන්සලට යනවා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: System may fail to properly segment joined words');

   
    expect.soft(actualOutput?.trim()).toBe('');
  });

 
  test('Neg_Fun_0002 - Convert multiple joined words', async ({ page }) => {
    const input = 'mata biskat kannaoonee';
    const expectedOutput = ' මට බිස්කට් කන්න ඕනේ ඕනේ';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Word boundary detection failure');

    expect.soft(actualOutput?.trim()).toBe('');
  });


  test('Neg_Fun_0003 - Convert long paragraph exceeding 300 characters', async ({ page }) => {
    const input = 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka saDHahan kaLeeya.';
    const expectedOutput = 'දිව්වා සුළි කුණාටුව සමඟ ඇති වූ ගංවතුර සහ නායයෑම් හේතුවෙන් මාර්ග සංවර්ධන අධිකාරිය සතු මාර්ග කොටස් 430ක් විනාශයට පත්ව ඇති අතර, එහි සමස්ථ දිග ප්‍රමාණය කිලෝමීටර් 300ක් පමණ වන බව ප්‍රවාහන,මහාමාර්ග සහ නාගරික සංවර්ධන අමාත්‍ය බිමල් රත්නායක සඳහන් කළේය.';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(2000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input length: ${input.length} characters`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Long input may cause incomplete or incorrect conversion');

    expect.soft(actualOutput?.trim()).toBe('');
  });

  test('Neg_Fun_0004 - Convert input with multiple consecutive spaces', async ({ page }) => {
    const input = 'mama     gamata     yanavaa';
    const expectedOutput = 'මම ගමට යනවා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Extra spaces may not be handled correctly');

    expect.soft(actualOutput?.trim()).toBe('');
  });


  test('Neg_Fun_0005 - Convert multi-line input with line breaks', async ({ page }) => {
    const input = `mama gedhara yanavaa.
oyaa enavadha maath ekka yanna`;
    const expectedOutput = 'මම ගෙදර යනවා.\nඔයා එනවද මාත් එක්ක යන්න?';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Line breaks may not be preserved correctly');

    expect.soft(actualOutput?.trim()).toBe('');
  });

  
  test('Neg_Fun_0005a - Convert input with multiple line breaks and empty lines', async ({ page }) => {
    const input = `mama iiyee pansalata giyaa.

ayee api kohomadha yanee?

eeta uththara dennako`;
    const expectedOutput = 'මම ඊයේ පන්සලට  ගියා.\n\nඅයේ අපි කොහොමද යන්නේ?\n\nඒට උත්තර දෙන්නකෝ';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Multiple consecutive line breaks may not be preserved');

    expect.soft(actualOutput?.trim()).toBe('');
  });

 
  test('Neg_Fun_0006 - Convert complex slang expression', async ({ page }) => {
    const input = 'adoo vaedak baaragaththaanam eeka hariyata karapanko bQQ';
    const expectedOutput = 'අදෝ වැඩක් බාරගත්තානම් එක හරියට කරපන්කෝ බං';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Slang terms may not be recognized correctly');

    expect.soft(actualOutput?.trim()).toBe('');
  });


  test('Neg_Fun_0007 - Convert input with parentheses punctuation', async ({ page }) => {
    const input = 'api (iiyee) gedhara giyaa';
    const expectedOutput = 'අපි (ඊයේ) ගෙදර ගියා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Parentheses may not be preserved or handled correctly');

    expect.soft(actualOutput?.trim()).toBe('');
  });

  
  test('Neg_Fun_0008 - Convert input with quotation marks', async ({ page }) => {
    const input = 'eyaa kiyaavaa "mata kanna oonee" kiyalaa';
    const expectedOutput = 'එයා කියාවා "මට කන්න යන්න ඕනේ" කියලා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Quotation marks may interfere with conversion');

    expect.soft(actualOutput?.trim()).toBe('');
  });

  test('Neg_Fun_0009 - Convert input with special character combinations', async ({ page }) => {
    const input = 'api parakku vunee eyaa awee nethi nisaa';
    const expectedOutput = 'අපි පරක්කු වුණේ, එයා ඇවිත් නැති නිසා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Special character patterns (QQ, etc.) may not convert correctly');

    expect.soft(actualOutput?.trim()).toBe('');
  });

  // Test Case 10: Complex mixed language with multiple technical terms
  test('Neg_Fun_0010 - Convert complex mixed input with multiple English terms', async ({ page }) => {
    const input = 'Facebook eke message check karalaa Instagram story ganna thiyenam';
    const expectedOutput = 'Facebook එකේ message check කරලා Instagram story ගන්න තියෙනම් WhatsApp වලට හරි නැත්තම් Teams meeting එකේ link එක එවන්න';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log('Issue: Multiple English technical terms may cause context confusion');

    expect.soft(actualOutput?.trim()).toBe('');
  });

});
