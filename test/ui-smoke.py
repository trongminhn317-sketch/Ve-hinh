# Kiểm thử nhanh giao diện bằng trình duyệt không giao diện (Playwright).
# Cần chạy trước (mỗi lệnh một cửa sổ):
#   node test/fake-google.mjs
#   GEMINI_API_BASE=http://127.0.0.1:7801 GEMINI_API_KEY=test-key LIMIT_PER_IP=50 node test/dev-server.mjs
# rồi:  python3 test/ui-smoke.py      (CHROME=/đường/dẫn/chrome nếu muốn dùng Chrome có sẵn trên máy)
import asyncio, os
from playwright.async_api import async_playwright

URL = os.environ.get('URL', 'http://localhost:7800/')
IDLE = "() => document.querySelector('#bStop').hidden"


async def run_and_wait(pg):
    await pg.click('#bRun')
    await pg.wait_for_timeout(300)
    await pg.wait_for_function(IDLE, timeout=60000)
    await pg.wait_for_timeout(400)


async def main():
    async with async_playwright() as p:
        opts = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}
        b = await p.chromium.launch(args=['--no-sandbox'], **opts)
        pg = await (await b.new_context(viewport={'width': 1280, 'height': 900})).new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until='domcontentloaded')
        await pg.wait_for_timeout(1500)

        # 1. máy chủ có khoá: Gemini có sẵn, không bắt dán khoá
        assert 'có sẵn' in await pg.text_content('#gemState')
        assert not await pg.eval_on_selector('#gemSet', 'e => e.open')

        # 2. đề thường: một hình, máy kiểm tra đủ điều của đề
        await pg.fill('#note', 'Cho tam giác ABC nhọn, đường cao AH, M trung điểm BC. Chứng minh MB = MC.')
        await run_and_wait(pg)
        assert 'Đã dựng' in await pg.text_content('#status')
        assert await pg.eval_on_selector('#figPick', 'e => e.hidden')

        # 3. đề nhiều hình (@HINH): hai nút chọn hình, chuyển hình được
        await pg.fill('#note', 'Cho tam giác ABC, D thuộc đường thẳng BC sao cho DB = 2DC. TEST_HINH')
        await run_and_wait(pg)
        assert await pg.eval_on_selector_all('#figList button', 'bs => bs.length') == 2
        assert 'Dilate(C, 2/3, B)' in await pg.input_value('#cmd')
        assert not await pg.eval_on_selector('#prevBar', 'e => e.hidden')
        await pg.click('#figList button[data-fig="1"]')
        await pg.wait_for_timeout(800)
        assert 'Dilate(B, -1, C)' in await pg.input_value('#cmd')
        assert (await pg.text_content('#status')).startswith('Hình 2')

        # 4. xem lại hình trước rồi hình mới
        await pg.click('#bPrev')
        await pg.wait_for_timeout(500)
        assert 'ClosestPoint' in await pg.input_value('#cmd')
        await pg.click('#bPrev')
        await pg.wait_for_timeout(500)
        assert await pg.eval_on_selector_all('#figList button', 'bs => bs.length') == 2

        # 5. tải lại trang: vẫn còn các hình
        await pg.reload(wait_until='domcontentloaded')
        await pg.wait_for_timeout(1500)
        assert await pg.eval_on_selector_all('#figList button', 'bs => bs.length') == 2

        # 6. AI hỏi lại (@HOI): giữ hình cũ, trả lời rồi vẽ
        await pg.fill('#note', 'Cho tam giác ABC, điểm E trên cạnh ... TEST_HOI')
        await run_and_wait(pg)
        assert not await pg.eval_on_selector('#hoiBox', 'e => e.hidden')
        await pg.fill('#hoiA', 'E nằm trên cạnh AC')
        await pg.click('#bHoi')
        await pg.wait_for_timeout(300)
        await pg.wait_for_function(IDLE, timeout=60000)
        await pg.wait_for_timeout(400)
        assert await pg.eval_on_selector('#hoiBox', 'e => e.hidden')
        assert 'Đã dựng' in await pg.text_content('#status')

        assert not errs, errs
        await b.close()
        print('ui-smoke: OK')


asyncio.run(main())
