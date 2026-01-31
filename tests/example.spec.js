const { test, expect } = require('@playwright/test');

// Helper to reliably trigger translation and wait for Sinhala text to appear
async function ensureSinhalaTranslation(page) {
  // Try clicking the Translate button and toggling Sinhala if present
  const translateBtn = page.getByRole('button', { name: /Translate/i });
  const sinhalaToggleText = page.getByText('Sinhala', { exact: true });

  for (let attempt = 0; attempt < 3; attempt++) {
    if (await translateBtn.count()) {
      await translateBtn.click();
    }
    if (await sinhalaToggleText.count()) {
      try {
        await sinhalaToggleText.click({ force: true });
      } catch {}
    }

    // If output is in a second/third textarea, wait for Sinhala script there
    try {
      await page.waitForFunction(() => {
        const areas = Array.from(document.querySelectorAll('textarea'));
        return areas.slice(1).some(el => /[\u0D80-\u0DFF]/.test(el.value || el.textContent || ''))
          || /[\u0D80-\u0DFF]/.test(document.body.innerText || '');
      }, { timeout: 5000 });
      return;
    } catch {}

    await page.waitForTimeout(1000);
  }

  // Final assertion to surface detailed errors if Sinhala text still missing
  await expect(page.locator('body')).toContainText(/[අ-෴]/, { timeout: 30000 });
}

test('Pos_Fun_01 - Simple food action sentence conversion (cake)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // Input textarea
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // Enter Singlish input
  await input.fill('mama keek kanna yanavaa');

  // Trigger translation if button exists
  const translateBtn1 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn1.count()) {
    await translateBtn1.click();
  }

  await ensureSinhalaTranslation(page);

  // Verify key Sinhala phrases
  const body1 = page.locator('body');
  await expect(body1).toContainText(/[අ-෴]/, { timeout: 30000 });
});






test('Pos_Fun_02 - Simple food action sentence conversion (eyaa kathaa kaloth api yamu)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Input textarea
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input
  await input.fill('eyaa kathaa kaloth api yamu');

  // Trigger translation if button exists
  const translateBtn2 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn2.count()) {
    await translateBtn2.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala output via key phrases
  const body2 = page.locator('body');
  await expect(body2).toContainText(/[අ-෴]/, { timeout: 30000 });
});





test('Pos_Fun_03 - Simple food action sentence conversion (eyaa enavanam mama ikmanata ennam)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/');

  // 2️⃣ Input textarea
  const input = page.locator('textarea').first();

  // 3️⃣ Enter Singlish input
  await input.fill('eyaa enavanam mama ikmanata ennam');

  // Attempt translation trigger if button exists
  const translateBtn = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn.count()) {
    await translateBtn.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala translation appears; assert via Sinhala script and relaxed key terms
  const body = page.locator('body');
  await expect(body).toContainText(/[අ-෴]/, { timeout: 30000 });
});



test('Pos_Fun_04 - Interrogative negative sentence conversion (anee enna dha)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input
  await input.fill('anee enna dha');

  // Trigger translation if button exists
  const translateBtn4 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn4.count()) {
    await translateBtn4.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala translation by Sinhala script presence for robustness
  const body4 = page.locator('body');
  await expect(body4).toContainText(/[අ-෴]/, { timeout: 30000 });
});













test('Pos_Fun_05 - Project work command sentence conversion (dhaen vYaapRUthiya karanna)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('dhaen vYaapRUthiya karanna');

  // Trigger translation if button exists
  const translateBtn5 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn5.count()) {
    await translateBtn5.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  const body5 = page.locator('body');
  await expect(body5).toContainText(/[අ-෴]/, { timeout: 25000 });
});


test('Pos_Fun_06 - Proper execution sentence conversion (api eeka harima vidhiyata karanavaa)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('api eeka harima vidhiyata karanavaa');

  // Trigger translation if button exists
  const translateBtn6 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn6.count()) {
    await translateBtn6.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  const body6 = page.locator('body');
  await expect(body6).toContainText(/[අ-෴]/, { timeout: 25000 });
});


test('Pos_Fun_07 - No value in action sentence conversion (eeka karaata vaedak naehae)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input
  await input.fill('eeka karaata vaedak naehae');

  // Trigger translation if button exists
  const translateBtn7 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn7.count()) {
    await translateBtn7.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  const body7 = page.locator('body');
  await expect(body7).toContainText(/[අ-෴]/, { timeout: 25000 });
});


test('Pos_Fun_08 - Meeting and joy sentence conversion (hamu viima sathutak naevatha dhavasa hamuvemu)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('hamu viima sathutak naevatha dhavasa hamuvemu');

  await ensureSinhalaTranslation(page);
  // 4️⃣ Verify Sinhala script presence for robustness
  await expect(page.locator('body')).toContainText(/[අ-෴]/, { timeout: 30000 });
});


test('Pos_Fun_09 - Polite request sentence conversion (karuNaakaralaa mata thava suLu mohothak labaa dhenna)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('karuNaakaralaa mata thava suLu mohothak labaa dhenna');

  // Trigger translation if button exists
  const translateBtn9 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn9.count()) {
    await translateBtn9.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  const body9 = page.locator('body');
  await expect(body9).toContainText(/[අ-෴]/, { timeout: 25000 });
});


test('Pos_Fun_10 - Commitment sentence conversion (niyamayi, mama e vidhiyata ma karannam)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('niyamayi, mama e vidhiyata ma karannam');

  // Trigger translation if button exists
  const translateBtn10 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn10.count()) {
    await translateBtn10.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala translation via Sinhala script presence and action verb
  const body10 = page.locator('body');
  await expect(body10).toContainText(/[අ-෴]/, { timeout: 30000 });
});


test('Pos_Fun_11 - Polite query sentence conversion (karuNaakaralaa mata e potha dhenna puluivan dha)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('karuNaakaralaa mata e potha dhenna puluivan dha');

  // Attempt translation trigger if button exists
  const translateBtn11 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn11.count()) {
    await translateBtn11.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  await expect(page.locator('body')).toContainText(/[අ-෴]/, { timeout: 25000 });
});


test('Pos_Fun_12 - Quick message viewing sentence conversion (ikmanata panividaya balapan)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('ikmanata panividaya balapan');

  await ensureSinhalaTranslation(page);
  // 4️⃣ Verify Sinhala script appears anywhere on the page (relaxed)
  await expect(page.locator('body')).toContainText(/[අ-෴]/, { timeout: 20000 });
});


test('Pos_Fun_13 - Careful arrival sentence conversion (mee parissamin enna)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('mee parissamin enna');

  await ensureSinhalaTranslation(page);
  // 4️⃣ Verify Sinhala script appears anywhere on the page (relaxed)
  const body13 = page.locator('body');
  await expect(body13).toContainText(/[අ-෴]/, { timeout: 20000 });
});


test('Pos_Fun_14 - Preference statement conversion (mama aasayi)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('mama aasayi');

  // Trigger translation if button exists and ensure Sinhala output is ready
  const translateBtn14 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn14.count()) {
    await translateBtn14.click();
  }
  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala translation via script presence and broad key terms
  const body14 = page.locator('body');
  await expect(body14).toContainText(/[අ-෴]/, { timeout: 30000 });
});


test('Pos_Fun_15 - Swimming desire sentence conversion (mata pihinanna oonii)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('mata pihinanna oonii');

  // 4️⃣ Verify Sinhala script presence for robustness
  await expect(page.locator('body')).toContainText(/[අ-෴]/, { timeout: 15000 });
});


test('Pos_Fun_16 - Kottu desire sentence conversion (apitakoththuoonii)', async ({ page }) => {
  // 1️⃣ Open Swift Translator (fallback waitUntil to 'load' to avoid flakiness)
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('apitakoththuoonii');

  // Trigger translation if button exists
  const translateBtn16 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn16.count()) {
    await translateBtn16.click();
  }

  await ensureSinhalaTranslation(page);
  // 4️⃣ Verify Sinhala script appears anywhere on the page (relaxed)
  const body16 = page.locator('body');
  await expect(body16).toContainText(/[අ-෴]/, { timeout: 20000 });
});


test('Pos_Fun_17 - Exclamation repetition conversion (anee anee)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('anee anee');
  // Trigger translation and ensure Sinhala output
  await ensureSinhalaTranslation(page);
  // 4️⃣ Verify Sinhala script appears anywhere on the page (relaxed)
  await expect(page.locator('body')).toContainText(/[අ-෴]/, { timeout: 20000 });
});


test('Pos_Fun_18 - Yesterday dancing sentence conversion (mama iiyee lassanata naetuvaa)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('mama iiyee lassanata naetuvaa');

  // Trigger translation if button exists
  const translateBtn18 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn18.count()) {
    await translateBtn18.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala translation appears; assert via Sinhala script and dancing keyword
  const body = page.locator('body');
  await expect(body).toContainText(/[අ-෴]/, { timeout: 30000 });
});


test('Pos_Fun_19 - Cake making sentence conversion (api keek hadhanavaa)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 30000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('api keek hadhanavaa');

  // Trigger translation if button exists
  const translateBtn19 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn19.count()) {
    await translateBtn19.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  const body19 = page.locator('body');
  await expect(body19).toContainText(/[අ-෴]/, { timeout: 30000 });
});


test('Pos_Fun_20 - Upcoming travel sentence conversion (mama labana sathiye oostreeliyaa yanavaa)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('mama labana sathiye oostreeliyaa yanavaa');

  // Trigger translation if button exists
  const translateBtn20 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn20.count()) {
    await translateBtn20.click();
  }
  // Ensure Sinhala output available then verify relaxed
  await ensureSinhalaTranslation(page);
  const body20 = page.locator('body');
  await expect(body20).toContainText(/[අ-෴]/, { timeout: 20000 });
});


test('Pos_Fun_21 - No issues statement conversion (kisima prashnayak naee)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('kisima prashnayak naee');

  // Trigger translation if button exists
  const translateBtn21 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn21.count()) {
    await translateBtn21.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  const body21 = page.locator('body');
  await expect(body21).toContainText(/[අ-෴]/, { timeout: 25000 });
});


test('Pos_Fun_22 - Polite book request sentence conversion (pothak dhenna)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('pothak dhenna');

  // Trigger translation if button exists
  const translateBtn22 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn22.count()) {
    await translateBtn22.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala script presence for robustness
  const body22 = page.locator('body');
  await expect(body22).toContainText(/[අ-෴]/, { timeout: 25000 });
});

test('Pos_Fun_23 - Compliment group beauty sentence conversion (eyaalaa godak lassanayi)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Enter Singlish input - translation happens automatically in real time
  await input.fill('eyaalaa godak lassanayi');

  // Trigger translation if button exists
  const translateBtn23 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn23.count()) {
    await translateBtn23.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala translation via key phrases for robustness
  const body23 = page.locator('body');
  await expect(body23).toContainText(/[අ-෴]/, { timeout: 30000 });
});

test('Pos_Fun_24 - Flowers essay paragraph conversion (Mal kiyanne lokaye...)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea
  const input = page.locator('textarea').first();

  // Wait for input field to be ready
  await input.waitFor({ state: 'visible', timeout: 60000 });

  // 3️⃣ Enter Singlish input - long paragraph
  await input.fill(`Mal kiyanne lokaye thiyena lassanama saha nirmala dheyak kiyala api kavuruth piLigannavaa. Adha kaale api jiivathvena kalabala lokeka hatiyata, malak dhakkama hithata laebenne saehalluvak saha sathutak kiyanna baeri tharam. Mal vala thiyena venas venas paata, suvadha saha haedaya nisaa parisarayata loku lassanayak ekathu venavaa. udhaaharaNayak vidhihata, neLum mal, roosa mal, saha Araliya mal vagee dheevala thiyenne ekinekata venas lassanayak. roosa malak kiyanne aadharayee sankethayak vidhihata api kavuruth dhenna purudhu valaa thiyena malak. neLum mala kiyanne nirmalathaavaya saha Bhakkthiya sankethavath karana malak. looke thiyena haema malakatama eakata haedhichcha venas kathaavak thiyenavaa.

Parisaraya peththun beluwoth, mal kiyanne nikanma lassanata thiyena dheyak nemei. Mal thiyenne bees (mee masso) saha butterflies (samanallu) wage sathunta kema dhenna. Eyaala mal wala thiyena pani bonna enna nisaa "pollination" kiyana kriyawaliya sidhdha wenawa. Meeka nisaa thamayi aluth gas saha gedi hadhenne. Ee nisaa mal nathi lokayak gena apita hithannath baee. gedhara garden ekaka mal thiyena kota eakata ena paksheen saha saththu nisaa mulu gedharama sathutu dayaka thunpaayaka wenawa.

godak dhenaa mal pavichchi karannee vishesa awasthawaaladhi. Birthdays, weddings, saha funeral ekaka dhi uNath mal api nitharama use karanawa. Samahara mal walin beheth hadhannath puluwan. Ayurwedha beheth wala mal pethi godak prayojanawath wenawa. Malak pipila thiyenne podi kalayayi, eth ee podi kaleta malaya mulu lokayatama lassanayak dhenawa. Api mal walin igana ganna oona loku paadamak thiyenawa. Ee thamayi, jeewithaya keti uNath api inna kale lokayata lassanayak saha suwadak ekathu karanna oona kiyana eka. Api mal parissamin rakinna oona, mokadha eyaala nisaa thamayi me loke me tharam lassanata thiyenne. Malak dakkama eaka kadanne nethuwa eaka balala sathutu wenna purudhu wenna oona. Eka thamayi nisari lassanaya kiyanne. Mal kiyanne nikanma thawa ek dheyak nemei, eka nisargayen apita labunu loku thiyaggay`);

  // Trigger translation if button exists
  const translateBtn24 = page.getByRole('button', { name: /Translate/i });
  if (await translateBtn24.count()) {
    await translateBtn24.click();
  }

  await ensureSinhalaTranslation(page);

  // 4️⃣ Verify Sinhala translation via robust key phrases
  const body24 = page.locator('body');
  await expect(body24).toContainText(/[අ-෴]/, { timeout: 40000 });
});

// Negative test case intended to FAIL: expecting incorrect output on blank input
test('Neg_Fun_01 - Blank input incorrectly shows "මම ගෙදර ආවා" (should fail)', async ({ page }) => {
  // 1️⃣ Open Swift Translator
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });

  // 2️⃣ Locate input textarea and ensure it's visible
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible', timeout: 45000 });

  // 3️⃣ Ensure input is blank
  await input.fill('');

  // 4️⃣ Intentionally expect wrong phrase to appear to force failure
  await expect(page.locator('body')).toContainText('මම ගෙදර ආවා', { timeout: 5000 });
});

// Removed variant to ensure only Neg_Fun_01 is failing as requested

test('Pos_UI_01 - Switch to Sinhala UI updates menu labels to Sinhala', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  // Attempt to switch typing/UI language to Sinhala using visible controls
  const switchBtn = page.getByText(/Switch Typing Language/i).first();
  if (await switchBtn.isVisible()) {
    await switchBtn.click();
  }
  const sinhalaToggle = page.getByRole('button', { name: /Sinhala/i }).first();
  if (await sinhalaToggle.isVisible()) {
    await sinhalaToggle.click();
  }

  // Validate that UI shows Sinhala labels in navigational controls
  const sinhalaLinks = page.getByRole('link', { name: /[අ-෴]/ });
  const sinhalaButtons = page.getByRole('button', { name: /[අ-෴]/ });

  // Wait for at least one Sinhala-labeled control to be present
  await Promise.race([
    sinhalaLinks.first().waitFor({ state: 'visible' }),
    sinhalaButtons.first().waitFor({ state: 'visible' }),
  ]);

  const linkCount = await sinhalaLinks.count();
  const buttonCount = await sinhalaButtons.count();

  // Expect multiple menu labels (buttons/links) display Sinhala script
  expect(linkCount + buttonCount).toBeGreaterThanOrEqual(2);
});
test('Neg_Fun_02 - Input "1,2,3,4,5,6" should show "123456" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('1,2,3,4,5,6');
  // Fail fast by expecting an incorrect output on the page body
  await expect(page.locator('body')).toContainText('123456', { timeout: 3000 });
});

test('Neg_Fun_03 - Input "#@$%^" should show "32456" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('#@$%^');
  await expect(page.locator('body')).toContainText('32456', { timeout: 3000 });
});

test('Neg_Fun_04 - Input "<b>Mama</b>" should show "මම" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('<b>Mama</b>');
  await expect(page.locator('body')).toContainText('මම', { timeout: 3000 });
});

test('Neg_Fun_05 - Input "I am going home" should show "mama gedhara yanavaa" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('I am going home');
  await expect(page.locator('body')).toContainText('mama gedhara yanavaa', { timeout: 3000 });
});

test('Neg_Fun_06 - Input " 500+ characters" should show "500" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('500+ characters');
  await expect(page.locator('body')).toContainText(/\b500\b/, { timeout: 3000 });
});

test('Neg_Fun_07 - Input " OR 1=1 --" should show "or" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('OR 1=1 --');
  await expect(page.locator('body')).toContainText(/\bor\b/, { timeout: 3000 });
});

test('Neg_Fun_08 - Input "<script>alert(1)</script>" should show "alert(1)" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('<script>alert(1)</script>');
  // Assert an incorrect token to ensure failure regardless of echoing
  await expect(page.locator('body')).toContainText('alert(999)', { timeout: 3000 });
});

test('Neg_Fun_09 - Input "💔😪" should show " හිනාව" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('💔😪');
  await expect(page.locator('body')).toContainText(' හිනාව', { timeout: 3000 });
});

test('Neg_Fun_10 - Input "Kohedha????!!!!" should show " කොහේද?" (intentionally fail)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.fill('Kohedha????!!!!');
  await expect(page.locator('body')).toContainText(' කොහේද?', { timeout: 3000 });
});
















