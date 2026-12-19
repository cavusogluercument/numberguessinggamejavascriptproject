const {test,expect}=require('@playwright/test');
test('game loads without runtime errors and accepts guesses',async({page})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await expect(page.locator('#remaining')).toHaveText('7');await page.locator('#guess').fill('50');await page.locator('#submit').click();await expect(page.locator('#history li')).toHaveCount(1);expect(errors).toEqual([]);});
test('custom mode and saved profile',async({page})=>{await page.goto('/');await page.locator('#mode').selectOption('custom');await expect(page.locator('#custom-settings')).toBeVisible();await page.locator('#player-name').fill('Tester');await page.locator('#player-name').blur();await page.reload();await expect(page.locator('#player-name')).toHaveValue('Tester');});
test('reverse mode can finish',async({page})=>{await page.goto('/');await page.locator('#mode').selectOption('reverse');await page.getByRole('button',{name:'Correct',exact:true}).click();await expect(page.locator('#xp-status')).toContainText('100 XP');});

test('PWA manifest references available PNG icons',async({request})=>{
 const response=await request.get('/manifest.webmanifest');expect(response.ok()).toBeTruthy();
 const manifest=await response.json();
 for(const size of [192,512]){
  const icon=manifest.icons.find(i=>i.sizes===size+'x'+size);
  expect(icon).toBeTruthy();
  const png=await request.get('/'+icon.src);expect(png.ok()).toBeTruthy();
  const bytes=await png.body();expect(bytes.readUInt32BE(16)).toBe(size);expect(bytes.readUInt32BE(20)).toBe(size);
 }
});
test('installed service worker serves game offline',async({page,context})=>{
 await page.goto('/');
 await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await page.reload();
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 await page.reload();
 await expect(page.locator('#guess')).toBeVisible();
 await page.locator('#guess').fill('50');
 await page.locator('#submit').click();
 await expect(page.locator('#history li')).toHaveCount(1);
});
