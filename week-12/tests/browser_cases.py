"""Run from week-12 with both local servers running and Python Playwright installed."""
from playwright.sync_api import sync_playwright
from time import monotonic

cases = [
    ('11:30','60',False,'available'), ('10:30','60',False,'overlap'),
    ('11:30','60',True,'room_blocked'), ('11:30','0',False,'invalid_time'),
    ('11:30','121',False,'too_long'), ('08:00','30',False,'past_time'),
    ('13:00','60',False,'available'),
]

def run(browser, name, url):
    began = monotonic()
    page = browser.new_page(viewport={'width':1100,'height':820})
    page.set_default_timeout(3000)
    page.goto(url)
    schedule = page.locator('#bookings')
    before = schedule.inner_text()
    print(name, before)
    def submit(start, duration, blocked):
        for key, value in [('start',start), ('now','09:00'), ('durationMinutes',duration)]:
            page.locator(f'[name="{key}"]').fill(value)
        page.locator('[name=roomBlocked]').set_checked(blocked)
        page.locator('button').click()
        return page.locator('section code').inner_text()

    for i,(s,d,b,expected) in enumerate(cases,1):
        actual = submit(s,d,b)
        status = page.locator('section').inner_text()
        print(f'T{i}', status.replace('\n',' '))
        assert actual == expected
        assert 'isAvailable: '+str(expected=='available').lower() in status
        assert page.locator('section p').inner_text()
        if i == 1:
            page.screenshot(path=f'evidence/{name}-desktop.png', full_page=True)
        if i == 2:
            page.set_viewport_size({'width':375,'height':812})
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            page.screenshot(path=f'evidence/{name}-narrow.png',full_page=True)
    assert schedule.inner_text() == before and schedule.locator('span').count() == 2
    print('T8 unchanged', schedule.inner_text())
    for value in ['abc','-5','<img src=x onerror=alert(1)>','1.5','']:
        assert submit('11:30',value,False) == 'invalid_time'
        assert page.locator('img').count() == 0
        print(repr(value),'invalid_time, no image')
    assert submit('23:00','60',False)=='available'
    assert submit('23:00','61',False)=='invalid_time'
    assert submit('', '60',False)=='invalid_time'
    print('midnight boundary passed',round(monotonic()-began,2),'seconds')
    page.close()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    run(browser,'code','http://localhost:5182/')
    run(browser,'lowcode','http://127.0.0.1:1892/room')
    browser.close()
