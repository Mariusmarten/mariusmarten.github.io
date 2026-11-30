import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await (await b.new_context(viewport={'width':1100,'height':900})).new_page()
        await pg.goto('http://127.0.0.1:8801/preview.html');await pg.wait_for_timeout(2500)
        await pg.screenshot(path='shots/home4.png',clip={'x':0,'y':400,'width':1100,'height':900})
        await pg.goto('http://127.0.0.1:8801/preview.html#sshelf');await pg.wait_for_timeout(1500)
        await pg.screenshot(path='shots/sshelf2.png',clip={'x':0,'y':0,'width':1100,'height':420});await b.close()
asyncio.run(main())
