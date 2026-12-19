import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gzipSync,gunzipSync} from 'node:zlib'

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try{
 const page=await browser.newPage({viewport:{width:1280,height:840}})
 const errors=[]
 page.on('pageerror',error=>{console.log(error.message);errors.push(error.message)})
 const score=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
 score.start=22;score.end=42
 await page.route('**/mahna.gzdata',r=>r.fulfill({body:gzipSync(JSON.stringify(score))}))
 await page.goto((process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/?song=mahna')
 await page.click('#directDuet')
 await page.waitForSelector('.ens-line')
 await page.selectOption('[aria-label="Singer A"]','Cat')
 await page.selectOption('[aria-label="Assign all lines"]','harmony')
 await page.locator('.ens-line select').first().selectOption('both')
 await page.keyboard.press('Escape')
 await page.setViewportSize({width:390,height:844})
 await page.click('#directDuet')
 await page.waitForSelector('.ens-line')
 assert.equal(await page.inputValue('[aria-label="Singer A"]'),'Cat')
 assert.equal(await page.locator('.ens-line select').first().inputValue(),'both')
 assert.ok(await page.locator('#panel').evaluate(p=>p.scrollWidth<=p.clientWidth+1))
 await page.click('.ens-actions button')
 await page.waitForSelector('#console',{timeout:60000})
 assert.match(await page.innerText('#duetCopy'),/Cat . Fox/)
 await page.click('#play')
 await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>0.1)
 await page.click('#play')
 await page.click('#create')
 await page.waitForFunction(()=>location.hash==='#videos/generated'||document.querySelector('#backToStudio'),null,{timeout:90000})
 assert.equal(new URL(page.url()).hash,'#videos/generated',await page.innerText('#content'))
 await page.waitForFunction(()=>document.querySelector('#film').readyState>=2)
 await page.setViewportSize({width:1280,height:840})
 await page.click('#one')
 await page.click('#leaveDuet')
 assert.ok(await page.isHidden('#console'))
 assert.deepEqual(errors,[])
 console.log('Duet editor, draft, playback, video and solo reset passed')
}finally{await browser.close()}
