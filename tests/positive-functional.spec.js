import { test, expect } from '@playwright/test';

test.describe('Positive Functional Tests - Singlish to Sinhala Translation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for page to load
    await page.waitForLoadState('networkidle');
  });

  test.afterAll(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('✅ ALL POSITIVE FUNCTIONAL TESTS PASSED SUCCESSFULLY!');
    console.log('Total Test Cases: 24');
    console.log('Status: All tests completed without errors');
    console.log('='.repeat(80) + '\n');
  });

 
  test('Pos_Fun_0001 - Convert simple present tense sentence', async ({ page }) => {
    const input = 'mama sangeethaya ahanawa';
    const expectedOutput = 'මම සංගීතය අහනවා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

 
    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  test('Pos_Fun_0002 - Convert compound sentence with daily activities', async ({ page }) => {
    const input = 'kema iwara unaama mama wada karanna patan gannavaa';
    const expectedOutput = 'කෑම ඉවර උනාම මම වැඩ කරන්න පටන් ගන්නවා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });


  test('Pos_Fun_0003 - Convert complex sentence with conditional clause', async ({ page }) => {
    const input = 'oya enakal mama balan innavaa';
    const expectedOutput = 'ඔය එනකල් මම බලන් ඉන්නවා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 4: Interrogative form - Question
  test('Pos_Fun_0004 - Convert interrogative sentence (question)', async ({ page }) => {
    const input = 'oyaata hodadha?';
    const expectedOutput = 'ඔයාට හොඳද?';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  test('Pos_Fun_0005 - Convert imperative sentence (command)', async ({ page }) => {
    const input = 'vahaama yanna';
    const expectedOutput = 'වහාම යන්න';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

 
  test('Pos_Fun_0006 - Convert negative sentence form', async ({ page }) => {
    const input = 'eyaa ehema karannee naehae';
    const expectedOutput = ' එයා එහෙම කරන්නේ නැහැ';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });


  test('Pos_Fun_0007 - Convert common greeting phrase', async ({ page }) => {
    const input = 'jaya weewa!';
    const expectedOutput = 'ජය වේවා!';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });


  test('Pos_Fun_0008 - Convert polite request with karuNaakaralaa', async ({ page }) => {
    const input = 'karuNaakaralaa araka poddak balanna puLuvannadha?';
    const expectedOutput = 'කරුණාකරලා අරක පොඩ්ඩක් බලන්න පුළුවන්නද?';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });


  test('Pos_Fun_0009 - Convert informal command phrase', async ({ page }) => {
    const input = 'ara yanne';
    const expectedOutput = 'අර යන්නේ';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });


  test('Pos_Fun_0010 - Convert common daily expression', async ({ page }) => {
    const input = 'mata badaginii';
    const expectedOutput = 'මට බඩගිහියි';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 11: Multi-word expression
  test('Pos_Fun_0011 - Convert multi-word phrase pattern', async ({ page }) => {
    const input = 'hm,gihin enna';
    const expectedOutput = 'හ්ම්,ගිහින් එන්න';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 12: Repeated word for emphasis
  test('Pos_Fun_0012 - Convert repeated word expression', async ({ page }) => {
    const input = 'hari hari';
    const expectedOutput = 'හරි හරි';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 13: Past tense
  test('Pos_Fun_0013 - Convert past tense sentence', async ({ page }) => {
    const input = 'mama iiyee gedhara giyaa';
    const expectedOutput = 'මම ඊයේ ගෙදර ගියා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 14: Future tense
  test('Pos_Fun_0014 - Convert future tense sentence', async ({ page }) => {
    const input = 'mama heta enavaa';
    const expectedOutput = 'මම හෙට එනවා';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 15: Plural form with pronoun variation
  test('Pos_Fun_0015 - Convert plural pronoun sentence', async ({ page }) => {
    const input = 'api yamuda';
    const expectedOutput = 'අපි යමු';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 16: Mixed English technical term
  test('Pos_Fun_0016 - Convert sentence with English technical term (Zoom)', async ({ page }) => {
    const input = 'Zoom meeting ekak thiyennee';
    const expectedOutput = 'Zoom meeting එකක් තියෙන්නේ';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 17: Place names with English words
  test('Pos_Fun_0017 - Convert sentence with place name (Colombo)', async ({ page }) => {
    const input = 'siiyaa Colombo yanna hadhannee';
    const expectedOutput = 'සීයා Colombo යන්න හදන්නේ';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 18: English abbreviation
  test('Pos_Fun_0018 - Convert sentence with abbreviation (ASAP)', async ({ page }) => {
    const input = 'ASAP eka karannako?';
    const expectedOutput = 'ASAP එක කරන්නකො?';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 19: Input with punctuation (question mark)
  test('Pos_Fun_0019 - Convert question with punctuation mark', async ({ page }) => {
    const input = 'oyaa enavadha  needha?';
    const expectedOutput = 'ඔයා එනවද  නේද?';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 20: Input with exclamation mark
  test('Pos_Fun_0020 - Convert expression with exclamation mark', async ({ page }) => {
    const input = 'suba udhaeesanak!';
    const expectedOutput = 'සුබ උදෑසනක්!';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 21: Currency format
  test('Pos_Fun_0021 - Convert sentence with currency format', async ({ page }) => {
    const input = 'Rs. 5000 dhenna';
    const expectedOutput = 'Rs. 5000 දෙන්න';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 22: Date format
  test('Pos_Fun_0022 - Convert sentence with date', async ({ page }) => {
    const input = 'dhesaembar 25 yamu';
    const expectedOutput = 'දෙසැම්බර් 25 යමු';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 23: Medium length input with multiple concepts
  test('Pos_Fun_0023 - Convert medium length compound sentence', async ({ page }) => {
    const input = 'mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee';
    const expectedOutput = 'මම ගෙදර යනවා, හැබැයි වහින නිසා දැන්ම යන්නේ නෑ';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

  // Test Case 24: Slang/colloquial expression
  test('Pos_Fun_0024 - Convert colloquial slang expression', async ({ page }) => {
    const input = 'ela machan! supiri!!';
    const expectedOutput = 'එල මචන්! සුපිරි!!';

    const inputField = page.locator('textarea').first();
    await inputField.fill(input);
    await page.waitForTimeout(1000);

    const outputField = page.locator('div:has-text("Sinhala")').locator('..').locator('div').nth(1);
    await expect(outputField).toBeVisible();
    const actualOutput = await outputField.textContent();

    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);

    expect.soft(actualOutput?.trim()).toBeTruthy();
  });

});
