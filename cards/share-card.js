/**
 * 林芸安 An An｜暻白淨白中心 — LINE Flex Message 3 頁海報電子名片轉發處理器（?share=card）
 * ----------------------------------------------------------------------------
 * - 參考架構：https://cyjonas0612.github.io/cards/share-card.js
 * - 3 張 816×1296 px 海報大圖（size: mega, aspectRatio: 17:27）＋ 透明點擊熱區
 * - 精簡等待／分享小卡片：狀態提示緊貼於兩顆按鈕上方，非 LINE 環境跳轉無效時明確提示
 * - 僅於網址含 ?share=card（或透過 https://liff.line.me/<LIFF_ID>?share=card 開啟）時啟動
 */
(function () {
  'use strict';

  const LIFF_ID = '2013465351-aDHv9q4h';
  const CARD_VERSION = '20261229v4';
  const BASE_URL = 'https://ellyteethwhiting.github.io';
  const HAS_LIFF_ID = Boolean(LIFF_ID && LIFF_ID !== 'YOUR_LIFF_ID');
  const SHARE_CARD_LIFF_URL = HAS_LIFF_ID
    ? `https://liff.line.me/${LIFF_ID}?share=card`
    : `${BASE_URL}/?share=card`;

  function buildHotspot(topPct, leftPct, widthPct, heightPct, label, uri) {
    return {
      type: 'box',
      layout: 'vertical',
      position: 'absolute',
      offsetTop: topPct,
      offsetStart: leftPct,
      width: widthPct,
      height: heightPct,
      action: {
        type: 'uri',
        label: label,
        uri: uri
      },
      contents: []
    };
  }

  function buildPosterBubble(imageFile, hotspots) {
    return {
      type: 'bubble',
      size: 'mega',
      body: {
        type: 'box',
        layout: 'vertical',
        paddingAll: '0px',
        contents: [
          {
            type: 'image',
            url: `${BASE_URL}/cards/${imageFile}?v=${CARD_VERSION}`,
            size: 'full',
            aspectRatio: '17:27',
            aspectMode: 'cover'
          },
          ...hotspots
        ]
      }
    };
  }

  // 所有熱區百分比皆與 816×1296 px 海報圖之按鈕座標精準對齊
  const ANAN_CARD_FLEX_MESSAGE = {
    type: 'flex',
    altText: '林芸安 An An｜暻白淨白中心 電子名片',
    contents: {
      type: 'carousel',
      contents: [
        // 第 1 頁：個人形象、24 年資歷亮點、撥打電話、個人網站、分享名片
        buildPosterBubble('card-1.jpg', [
          buildHotspot('27.62%', '45.83%', '47.79%', '6.64%', '撥打電話', 'tel:0976662068'),
          buildHotspot('87.19%', '3.92%', '44.61%', '9.72%', '個人網站', `${BASE_URL}/`),
          buildHotspot('87.19%', '51.47%', '44.61%', '9.72%', '分享名片', SHARE_CARD_LIFF_URL)
        ]),
        // 第 2 頁：牙齒淨白核心服務／特色、預約諮詢（官方 LINE @195ztngg）、分享名片
        buildPosterBubble('card-2.jpg', [
          buildHotspot('87.19%', '3.92%', '44.61%', '9.72%', '預約諮詢', 'https://page.line.me/195ztngg'),
          buildHotspot('87.19%', '51.47%', '44.61%', '9.72%', '分享名片', SHARE_CARD_LIFF_URL)
        ]),
        // 第 3 頁：真實案例好評／品牌理念、IG 限動案例／Google 評論／FB 粉專
        buildPosterBubble('card-3.jpg', [
          buildHotspot('87.19%', '3.92%', '29.41%', '9.72%', 'IG 限動案例', 'https://www.instagram.com/dnaturesmile/'),
          buildHotspot('87.19%', '35.29%', '29.41%', '9.72%', 'Google 評論', 'https://maps.app.goo.gl/PiGYcmMK71VwbyKq7'),
          buildHotspot('87.19%', '66.67%', '29.41%', '9.72%', 'FB 粉專', 'https://www.facebook.com/dnsmilecenter/?locale=zh_TW')
        ])
      ]
    }
  };

  window.ANAN_CARD_FLEX_MESSAGE = ANAN_CARD_FLEX_MESSAGE;

  function isShareCardRequested() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('share') === 'card') return true;
      const liffState = params.get('liff.state') || '';
      if (liffState.includes('share=card')) return true;
    } catch (_) {}
    return false;
  }

  if (!isShareCardRequested()) {
    return;
  }

  // 啟用零閃現分享遮罩模式
  window.__ANAN_SHARE_CARD_ACTIVE__ = true;
  document.documentElement.classList.add('share-card-mode');

  function createOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'anan-share-overlay';
    overlay.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:99999',
      'background:linear-gradient(155deg,#F4F8F7 0%,#E8F0EE 58%,#DFEAE7 100%)',
      'display:flex', 'align-items:center', 'justify-content:center',
      'padding:24px', 'overflow-y:auto',
      'font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif'
    ].join(';');

    overlay.innerHTML = `
      <div style="width:100%;max-width:360px;background:#FFFFFF;border:1px solid #D4B168;border-radius:22px;padding:26px 22px;box-shadow:0 18px 44px rgba(13,50,48,0.16);text-align:center;">
        <div style="display:inline-block;padding:4px 14px;border-radius:999px;background:#E6F0EF;color:#134846;font-size:12px;font-weight:700;letter-spacing:0.08em;">暻白淨白中心</div>
        <h2 style="margin:12px 0 14px;font-size:20px;font-weight:800;color:#134846;line-height:1.35;">林芸安 An An｜電子名片分享</h2>
        <div id="anan-share-status" role="status" aria-live="polite" style="margin:0 0 16px;padding:11px 14px;border-radius:12px;background:#F2F7F6;border:1px solid #D7E5E3;font-size:13.5px;color:#355250;line-height:1.6;">正在開啟 LINE 好友選擇器…</div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button id="anan-share-retry" type="button" style="height:46px;border:none;border-radius:999px;background:#06C755;color:#FFFFFF;font-size:14.5px;font-weight:700;cursor:pointer;box-shadow:0 8px 18px -6px rgba(6,199,85,0.45);">選擇 LINE 好友分享名片</button>
          <button id="anan-share-close" type="button" style="height:44px;border:1px solid #C8B07C;border-radius:999px;background:#FCF9F1;color:#134846;font-size:13.5px;font-weight:700;cursor:pointer;">瀏覽完整名片網站</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  const STATUS_TONES = {
    info: { bg: '#F2F7F6', border: '#D7E5E3', color: '#355250' },
    success: { bg: '#EBF9F0', border: '#B5E6C7', color: '#0E6B34' },
    warn: { bg: '#FFF8EA', border: '#E7C883', color: '#7D5310' },
    error: { bg: '#FEF2F2', border: '#F5C2C2', color: '#9B1C1C' }
  };

  async function runShareFlow() {
    const overlay = createOverlay();
    const statusEl = document.getElementById('anan-share-status');
    const retryBtn = document.getElementById('anan-share-retry');
    const closeBtn = document.getElementById('anan-share-close');

    let liffReady = false;
    let triedExternalRedirect = false;
    let redirectTimer = null;

    function setStatus(message, tone) {
      const style = STATUS_TONES[tone] || STATUS_TONES.info;
      statusEl.textContent = message;
      statusEl.style.background = style.bg;
      statusEl.style.borderColor = style.border;
      statusEl.style.color = style.color;
    }

    async function showOpenInLineFallback() {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(SHARE_CARD_LIFF_URL);
          copied = true;
        }
      } catch (_) {}
      setStatus(
        copied
          ? '請複製連結到 LINE App 內開啟（已自動為您複製分享連結）'
          : '請複製連結到 LINE App 內開啟',
        'warn'
      );
    }

    closeBtn.addEventListener('click', () => {
      if (redirectTimer) clearTimeout(redirectTimer);
      document.documentElement.classList.remove('share-card-mode');
      overlay.remove();
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    });

    if (!HAS_LIFF_ID) {
      setStatus('3 頁 Flex 名片已準備完成，請先填入正式 LIFF ID 以啟用好友轉發。', 'warn');
      retryBtn.textContent = '先瀏覽完整名片網站';
      retryBtn.addEventListener('click', () => closeBtn.click());
      return;
    }

    async function invokePicker() {
      if (typeof liff === 'undefined') {
        await showOpenInLineFallback();
        return;
      }
      if (!liff.isLoggedIn()) {
        setStatus('正在導向 LINE 登入…', 'info');
        liff.login({ redirectUri: window.location.href });
        return;
      }
      if (!liff.isApiAvailable('shareTargetPicker')) {
        setStatus('此環境不支援好友轉發，請複製連結到 LINE App 內開啟。', 'warn');
        return;
      }

      try {
        setStatus('請選擇要分享名片的 LINE 好友或群組…', 'info');
        const res = await liff.shareTargetPicker([ANAN_CARD_FLEX_MESSAGE]);
        if (res) {
          setStatus('✓ 已成功分享 3 頁滑動電子名片！', 'success');
          if (liff.isInClient()) {
            setTimeout(() => liff.closeWindow(), 1100);
          }
        } else {
          setStatus('已取消分享，您可隨時點下方按鈕重新選擇好友。', 'info');
        }
      } catch (err) {
        console.error('shareTargetPicker 失敗:', err);
        const detail = err && err.message ? `（${err.message}）` : '';
        setStatus(`轉發啟動失敗${detail}，請確認 LINE Developers 已開啟 Share Target Picker 且 Channel 為 Published。`, 'error');
      }
    }

    retryBtn.addEventListener('click', async () => {
      if (redirectTimer) {
        clearTimeout(redirectTimer);
        redirectTimer = null;
      }

      const inLineClient = liffReady && typeof liff !== 'undefined' && liff.isInClient();
      if (inLineClient) {
        await invokePicker();
        return;
      }

      // 若外部瀏覽器已完成 LINE 登入且支援 shareTargetPicker，直接呼叫
      if (
        liffReady &&
        typeof liff !== 'undefined' &&
        liff.isLoggedIn() &&
        liff.isApiAvailable('shareTargetPicker')
      ) {
        await invokePicker();
        return;
      }

      // 非 LINE 環境：手機首次嘗試跳轉至 LIFF 連結，若跳轉無效（900ms 仍停留在頁面）或桌機環境則直接提示
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
      if (isMobile && !triedExternalRedirect) {
        triedExternalRedirect = true;
        setStatus('正在嘗試開啟 LINE App…', 'info');
        window.location.href = SHARE_CARD_LIFF_URL;
        redirectTimer = setTimeout(() => {
          if (document.visibilityState === 'visible') {
            showOpenInLineFallback();
          }
        }, 900);
      } else {
        await showOpenInLineFallback();
      }
    });

    if (typeof liff === 'undefined') {
      setStatus('請複製連結到 LINE App 內開啟', 'warn');
      return;
    }

    try {
      await liff.init({ liffId: LIFF_ID });
      liffReady = true;
      if (liff.isInClient()) {
        await invokePicker();
      } else if (liff.isLoggedIn() && liff.isApiAvailable('shareTargetPicker')) {
        await invokePicker();
      } else {
        setStatus('請點下方按鈕於 LINE App 開啟；若無法跳轉，請複製連結到 LINE App 內開啟。', 'info');
      }
    } catch (err) {
      console.error('LIFF init 失敗:', err);
      setStatus('LIFF 初始化失敗，請複製連結到 LINE App 內開啟，或點下方按鈕重試。', 'error');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runShareFlow);
  } else {
    runShareFlow();
  }
})();
