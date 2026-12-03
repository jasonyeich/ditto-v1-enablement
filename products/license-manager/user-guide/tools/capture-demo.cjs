// Capture the isolated demo created by seed-demo.cjs, never a production instance.
// Usage: node capture-demo.cjs http://127.0.0.1:3107 /tmp/guide-demo/demo-records.json
const fs = require('node:fs');
const path = require('node:path');
const {createRequire} = require('node:module');
let chromium;
try { ({chromium}=require('playwright')); } catch {
  ({chromium}=createRequire(path.join(require('node:os').homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/package.json'))('playwright'));
}
const [base, recordsPath] = process.argv.slice(2);
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(base || '')) throw new Error('Only isolated loopback demo URLs are allowed');
const records = JSON.parse(fs.readFileSync(recordsPath,'utf8'));
const output = path.resolve(__dirname,'../assets');
(async () => {
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:960},deviceScaleFactor:1.5});
    await page.goto(base+'/login');
    await page.locator('[name=password]').fill('GuideDemoOnly');
    await page.getByRole('button',{name:'Access Ditto',exact:true}).click();
    await page.waitForURL('**/pdls');
    async function capture(route,name) {
      await page.setViewportSize({width:1440,height:['/odls','/log'].includes(route)?680:960});
      const response = await page.goto(base+route);
      if (!response.ok()) throw new Error('Demo route failed: '+route+' HTTP '+response.status());
      await page.evaluate(()=>document.fonts.ready);
      await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())));
      if (route !== '/inspect') await page.locator('body').getByText('DEMO ONLY - Training Unit',{exact:false}).first().waitFor({state:'attached'});
      await page.addStyleTag({content:'nextjs-portal { display:none !important; }'});
      await page.evaluate(()=>{
        const banner=document.createElement('div');
        banner.textContent='DOCUMENTATION DEMO ONLY • FICTIONAL LICENSE DATA • DO NOT PROVISION';
        banner.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:99999;padding:7px;background:#fff3b0;color:#332b00;text-align:center;font:bold 12px Arial;letter-spacing:.7px';
        document.body.append(banner);
      });
      await page.screenshot({path:path.join(output,name+'.png')});
    }
    await capture('/pdls','pdl-library');
    await capture('/odls','odl-manager');
    await capture('/pdls/new','create-pdl');
    await capture('/pdls/'+encodeURIComponent(records[0].id),'pdl-detail');
    await capture('/pdls/'+encodeURIComponent(records[0].id)+'/refresh','refresh-pdl');
    await capture('/inspect','inspect-pdl');
    await capture('/log','activity');
    console.log('Captured seven labeled screenshots from the fictional demo.');
  } finally { await browser.close(); }
})();
