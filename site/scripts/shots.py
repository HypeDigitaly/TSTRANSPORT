"""Full-page screenshoty buildu. Použití: python scripts/shots.py <out_dir> <width> <path> [path...]"""
import sys, time
from playwright.sync_api import sync_playwright

out, width, paths = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
base = 'http://localhost:4321'
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': width, 'height': 900}, device_scale_factor=1)
    pg = ctx.new_page()
    for path in paths:
        pg.goto(base + path, wait_until='load')
        h = pg.evaluate('document.documentElement.scrollHeight')
        for y in range(0, h, 600):
            pg.evaluate(f'window.scrollTo(0,{y})'); time.sleep(0.05)
        pg.evaluate('window.scrollTo(0,0)'); time.sleep(0.8)
        pg.wait_for_load_state('networkidle')
        name = path.strip('/').replace('/', '_') or 'home'
        pg.screenshot(path=f'{out}/{name}_{width}.png', full_page=True)
        print(name, width, pg.evaluate('document.documentElement.scrollHeight'))
    b.close()
