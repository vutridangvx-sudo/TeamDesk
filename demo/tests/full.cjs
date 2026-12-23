const {chromium} = require(process.env.PW || 'playwright');
const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const cadRoot = process.argv[2] || path.resolve(rootDir, '..');
const wwwDir = process.env.TEAMDESK_WWW || path.join(rootDir, 'www');
const chromePath = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml'
};

function startStaticServer(dir) {
  return new Promise((resolve, reject) => {
    const srv = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const full = path.resolve(dir, rel);
      if (!full.startsWith(path.resolve(dir)) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, {'Content-Type': MIME[path.extname(full).toLowerCase()] || 'application/octet-stream'});
      fs.createReadStream(full).pipe(res);
    });
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

(async () => {
  const server = await startStaticServer(wwwDir);
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}/index.html`;
  const browser = await chromium.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--enable-unsafe-swiftshader']
  });
  const errors = [];

  try {
    const context = await browser.newContext({
      viewport: {width: 390, height: 844},
      deviceScaleFactor: 2.5,
      isMobile: true,
      hasTouch: true,
      userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
    });

    const p = await context.newPage();
    p.on('pageerror', e => errors.push('mobile pageerror: ' + e.message));
    p.on('dialog', d => d.accept());

    // Inject mock Android native bridge before load to verify Capacitor/WebView export & share bridge
    await p.addInitScript(() => {
      window.__androidExports = {};
      window.MechLensAndroid = {
        beginExport(id, name, mime) {
          window.__androidExports[id] = {name, mime, chunks: [], shared: 0, opened: 0};
        },
        appendExportChunk(id, b64) {
          if (window.__androidExports[id]) window.__androidExports[id].chunks.push(b64);
        },
        finishExportSave(id) {
          const item = window.__androidExports[id];
          if (!item) return '';
          item.saved = true;
          return 'Downloads/MechLens/' + item.name;
        },
        shareExport(id) {
          if (window.__androidExports[id]) window.__androidExports[id].shared++;
        },
        openExport(id) {
          if (window.__androidExports[id]) window.__androidExports[id].opened++;
        }
      };
    });

    await p.goto(baseUrl);
    for (const name of ['libredwg.wasm','occt-import-js.wasm']) {
      const res=await p.request.get(new URL('./vendor/'+name,baseUrl).href);
      assert.strictEqual(res.status(),200);
      assert.strictEqual(res.headers()['content-type'],'application/wasm');
      assert(WebAssembly.validate(await res.body()));
    }
    const manifest=await p.request.get(new URL('./manifest.webmanifest',baseUrl).href);
    assert.strictEqual((await manifest.json()).start_url,'./index.html');
    console.log('WASM x2 HTTP 200 application/wasm validate OK, manifest JSON OK');

    // 1. Verify Mobile Touchscreen App-Shell Layout
    const layoutAudit = await p.evaluate(() => ({
      isMobileClass: document.body.classList.contains('ml-mobile'),
      isNoDirClass: document.body.classList.contains('ml-no-dir'),
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      stageHeight: document.getElementById('stage').getBoundingClientRect().height,
      bottomNavVisible: getComputedStyle(document.getElementById('mlBottomNav')).display !== 'none',
      floatZoomVisible: getComputedStyle(document.getElementById('mlFloatZoom')).display !== 'none',
      autoLabel: document.getElementById('kAuto')?.textContent
    }));
    console.log('[Mobile 1/4] App-Shell Layout (390x844):', JSON.stringify(layoutAudit));
    assert(layoutAudit.isMobileClass, 'Phải bật chế độ giao diện điện thoại ml-mobile');
    assert(layoutAudit.isNoDirClass, 'Phải tự bật ml-no-dir trên Android');
    assert(layoutAudit.scrollWidth <= layoutAudit.innerWidth + 1, 'Không được tràn chiều ngang màn hình điện thoại: ' + layoutAudit.scrollWidth);
    assert(layoutAudit.stageHeight >= 450, 'Khung vẽ #stage phải chiếm diện tích lớn trên điện thoại: ' + layoutAudit.stageHeight);
    assert(layoutAudit.bottomNavVisible && layoutAudit.floatZoomVisible, 'Phải hiển thị thanh điều hướng dưới và cụm nút zoom nổi');
    assert.strictEqual(layoutAudit.autoLabel, 'ZIP / Tệp → PDF', 'Nút tự động trên Android phải đổi sang ZIP / Tệp → PDF');

    // 2. Verify Touch Aim-and-Lift Measurement, Long-Press Action Sheet & Bottom Sheet Drawer
    const dxf = [
      '0','SECTION','2','HEADER','9','$INSUNITS','70','4','0','ENDSEC',
      '0','SECTION','2','ENTITIES',
      '0','LWPOLYLINE','8','0','90','4','70','1',
      '10','0','20','0','10','120','20','0','10','120','20','60','10','0','20','60',
      '0','CIRCLE','8','0','10','35','20','25','40','8',
      '0','ENDSEC','0','EOF',''
    ].join('\n');
    await p.evaluate(content => {
      const dt = new DataTransfer();
      dt.items.add(new File([content], 'Plate-touch.dxf'));
      const inp = document.getElementById('file');
      inp.files = dt.files;
      inp.dispatchEvent(new Event('change'));
    }, dxf);
    await p.waitForFunction(() => document.getElementById('status').innerText.includes('DXF'), null, {timeout: 15000});

    await p.tap('#measure');
    // Dispatch touch aim-and-lift on top edge -> locks Mốc A, then bottom edge -> completes 60 mm perpendicular!
    const touchRes = await p.evaluate(() => {
      const cv = document.getElementById('flat');
      const r = cv.getBoundingClientRect();
      const touchGesture = (fx0, fy0, fx1, fy1, pid = 11) => {
        const mk = (type, fx, fy) => new PointerEvent(type, {
          bubbles: true, cancelable: true, pointerId: pid, pointerType: 'touch', isPrimary: true, button: 0,
          clientX: r.left + r.width * fx, clientY: r.top + r.height * fy
        });
        cv.dispatchEvent(mk('pointerdown', fx0, fy0));
        cv.dispatchEvent(mk('pointermove', fx1, fy1));
        cv.dispatchEvent(mk('pointerup', fx1, fy1));
      };
      // Plate is 120x60 centered in portrait canvas (aspect 2:1 -> rendered height ~ 0.94 * r.width / 2)
      const plateH = (r.width * 0.94) / 2;
      const topY = (r.height / 2 - plateH / 2) / r.height;
      const botY = (r.height / 2 + plateH / 2) / r.height;
      // Aim & slide finger near top wall -> lift to lock Mốc A
      touchGesture(0.25, topY - 0.04, 0.35, topY + 0.01, 11);
      const afterA = document.getElementById('result').innerText;
      // Aim & slide finger near bottom wall -> lift to lock Mốc B
      touchGesture(0.62, botY + 0.04, 0.70, botY - 0.01, 12);
      const afterB = document.getElementById('result').innerText;
      return {afterA, afterB, chips: document.querySelectorAll('#measureTray .mChip').length};
    });
    console.log('[Mobile 2/4] Đo cảm ứng Ngắm-rồi-thả:', JSON.stringify(touchRes));
    assert(touchRes.afterA.includes('Đã chốt mốc A'), 'Chạm & rê lần 1 rồi thả phải chốt Mốc A (không tạo đoạn nhầm): ' + touchRes.afterA);
    assert(touchRes.afterB.includes('⊥ Thành – thành 60'), 'Chạm & rê lần 2 rồi thả phải đo vuông góc 60 mm: ' + touchRes.afterB);
    assert.strictEqual(touchRes.chips, 1, 'Phải ghi nhận đúng 1 thẻ số đo');

    // Test 1-finger stationary Long-Press (500ms) opens mobile Bottom Action Sheet (#ctxMenu)
    await p.tap('#pan');
    await p.evaluate(() => {
      const cv = document.getElementById('flat');
      const r = cv.getBoundingClientRect();
      cv.dispatchEvent(new PointerEvent('pointerdown', {
        bubbles: true, cancelable: true, pointerId: 21, pointerType: 'touch', isPrimary: true, button: 0,
        clientX: r.left + r.width * 0.5, clientY: r.top + r.height * 0.5
      }));
    });
    await p.waitForTimeout(530);
    await p.evaluate(() => {
      const cv = document.getElementById('flat');
      const r = cv.getBoundingClientRect();
      cv.dispatchEvent(new PointerEvent('pointerup', {
        bubbles: true, cancelable: true, pointerId: 21, pointerType: 'touch', isPrimary: true, button: 0,
        clientX: r.left + r.width * 0.5, clientY: r.top + r.height * 0.5
      }));
    });
    const ctxOpen = await p.evaluate(() => !document.getElementById('ctxMenu').hidden);
    assert(ctxOpen, 'Nhấn giữ 1 ngón trên bản vẽ cảm ứng phải mở bảng menu tính năng phụ');
    // Android Back button closes #ctxMenu first
    assert.strictEqual(await p.evaluate(() => window.__mechLensBack()), true, 'Nút Back Android phải đóng menu ngữ cảnh trước');
    assert(await p.evaluate(() => document.getElementById('ctxMenu').hidden), 'Menu ngữ cảnh phải đóng sau nút Back');

    // Test Bottom Sheet open & auto-collapse on item tap
    await p.tap('button[data-ml-nav="obj"]');
    assert(await p.evaluate(() => document.querySelector('aside').classList.contains('ml-sheet-open')), 'Bấm tab Chi tiết phải mở ngăn kéo dưới');
    await p.tap('#list button:first-child');
    await p.waitForTimeout(120);
    assert(!(await p.evaluate(() => document.querySelector('aside').classList.contains('ml-sheet-open'))), 'Chọn đối tượng trong ngăn kéo phải tự thu gọn ngăn kéo để xem bản vẽ');

    // 3. Test Real DWG Binary WASM Load + Batch Scan + Android Native PDF Export Bridge
    const sampleDir = path.resolve(process.env.TEAMDESK_DWG || 'D:/cad/dev-v20/test');
    assert(fs.existsSync(sampleDir)); {
      await p.setInputFiles('#kBatch', sampleDir); await p.waitForTimeout(4000); console.log(await p.evaluate(()=>[document.querySelector('#kBatch').files.length,document.querySelector('#kMsg').innerText.slice(0,140)]));
      await p.waitForFunction(() => document.getElementById('kMsg').innerText.match(/Đã tạo|Không hoàn|Chưa xác|Lỗi PDF/), null, {timeout: 180000});
      await p.waitForFunction(() => document.getElementById('mlToast')?.innerText.includes('Đã lưu'), null, {timeout: 15000});
      const androidPdfAudit = await p.evaluate(() => {
        const exports = Object.values(window.__androidExports);
        const pdfExp = exports.find(e => e.name.endsWith('.pdf'));
        let totalB64Len = 0, header = '';
        if (pdfExp && pdfExp.chunks.length) {
          totalB64Len = pdfExp.chunks.reduce((s, c) => s + c.length, 0);
          header = atob(pdfExp.chunks[0].slice(0, 16)).slice(0, 8);
        }
        return {
          kitTab: document.getElementById('kit').dataset.mlTab,
          workTabLabel: document.getElementById('mlKitWorkBtn')?.textContent,
          toastVisible: document.getElementById('mlToast').classList.contains('show'),
          toastText: document.getElementById('mlToast').innerText,
          savedPdf: !!pdfExp?.saved,
          pdfChunks: pdfExp?.chunks.length || 0,
          totalB64Len,
          header
        };
      });
      console.log('[Mobile 3/4] Quét DWG bằng Binary WASM & Xuất PDF qua Android Bridge:', JSON.stringify(androidPdfAudit));
      assert.strictEqual(androidPdfAudit.kitTab, 'work', 'Sau khi quét phải tự chuyển sang tab 2 (Phiếu cây)');
      assert(androidPdfAudit.workTabLabel.includes('('), 'Tab 2 phải hiện số lượng thẻ cây: ' + androidPdfAudit.workTabLabel);
      assert(androidPdfAudit.savedPdf && androidPdfAudit.header.startsWith('%PDF-1.4') && androidPdfAudit.totalB64Len > 100000, 'Cầu nối Android phải nhận đủ dữ liệu PDF hợp lệ');
      assert(androidPdfAudit.toastVisible && androidPdfAudit.toastText.includes('Chia sẻ'), 'Phải hiện thanh thông báo Chia sẻ / Mở tệp trên Android');

      await p.screenshot({path: path.join(cadRoot, 'MechLens-android-kit.png')});

      // Tap "Phóng trên bản lắp" on first card -> switches straight to 2D mobile canvas with spotlight!
      await p.evaluate(() => {
        const btn = [...document.querySelectorAll('#kList .card button')].find(b => b.textContent.includes('Phóng trên bản lắp'));
        btn?.click();
      });
      await p.waitForFunction(() => !document.getElementById('partSpotlight').hidden, null, {timeout: 30000});
      await p.waitForTimeout(300);
      await p.screenshot({path: path.join(cadRoot, 'MechLens-android-canvas.png')});
    }

    // 4. Verify Android Back Navigation Hierarchy
    await p.tap('#kitStart');
    assert(await p.evaluate(() => document.getElementById('kit').open), '#kit phải đang mở');
    assert.strictEqual(await p.evaluate(() => window.__mechLensBack()), true, 'Back lần 1 phải đóng #kit');
    assert(!(await p.evaluate(() => document.getElementById('kit').open)), '#kit phải đóng sau Back');
    console.log('[Mobile 4/4] Điều hướng nút Back Android & ảnh xem trước hoàn tất!');

    assert.strictEqual(errors.length, 0, 'Có lỗi JS trên bản di động: ' + errors.join('; '));
    console.log('✓ TẤT CẢ KIỂM THỬ CẢM ỨNG ANDROID ĐẠT 100%!');
  } finally {
    await browser.close();
    server.close();
  }
})();





