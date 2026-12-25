/**
 * 林芸安 An An｜暻白淨白中心 — LINE Flex Message 3 頁電子名片轉發處理器（?share=card）
 * ----------------------------------------------------------------------------
 * - 參考架構：https://cyjonas0612.github.io/cards/share-card.js
 * - 僅於網址含 ?share=card（或透過 https://liff.line.me/<LIFF_ID>?share=card 開啟）時啟動
 * - 一般瀏覽 https://ellyteethwhiting.github.io/ 時完全不影響原本的個人介紹網站
 */
(function () {
  'use strict';

  // TODO: 完成 LINE Developers 設定後，請將下方 placeholder 替換為真實 LIFF ID
  const LIFF_ID = 'YOUR_LIFF_ID';
  const CARD_VERSION = '20261225v1';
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
      'padding:24px', 'font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif'
    ].join(';');

    overlay.innerHTML = `
      <div style="width:100%;max-width:360px;background:#FFFFFF;border:1px solid #D4B168;border-radius:22px;padding:26px 22px;box-shadow:0 18px 44px rgba(13,50,48,0.16);text-align:center;">
        <div style="display:inline-block;padding:4px 14px;border-radius:999px;background:#E6F0EF;color:#134846;font-size:12px;font-weight:700;letter-spacing:0.08em;">暻白淨白中心</div>
        <h2 style="margin:12px 0 6px;font-size:20px;font-weight:800;color:#134846;">林芸安 An An｜電子名片分享</h2>
        <p id="anan-share-status" style="margin:0 0 18px;font-size:13.5px;color:#46605F;line-height:1.65;">正在開啟 LINE 好友選擇器…</p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button id="anan-share-retry" type="button" style="height:44px;border:none;border-radius:999px;background:#06B54F;color:#FFFFFF;font-size:14.5px;font-weight:700;cursor:pointer;">選擇 LINE 好友分享名片</button>
          <button id="anan-share-close" type="button" style="height:42px;border:1px solid #C8B07C;border-radius:999px;background:#FCF9F1;color:#134846;font-size:13.5px;font-weight:700;cursor:pointer;">瀏覽個人介紹網站</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  async function runShareFlow() {
    const overlay = createOverlay();
    const statusEl = document.getElementById('anan-share-status');
    const retryBtn = document.getElementById('anan-share-retry');
    const closeBtn = document.getElementById('anan-share-close');

    closeBtn.addEventListener('click', () => {
      document.documentElement.classList.remove('share-card-mode');
      overlay.remove();
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    });

    if (!HAS_LIFF_ID) {
      statusEl.textContent = '3 頁 Flex 名片已準備完成！請先至 LINE Developers 建立 LIFF 並提供 LIFF ID，填入後即可啟用好友轉發。';
      retryBtn.textContent = '先瀏覽個人介紹網站';
      retryBtn.addEventListener('click', () => closeBtn.click());
      return;
    }

    async function invokePicker() {
      if (typeof liff === 'undefined') {
        statusEl.textContent = '請於 LINE App 內開啟此連結以使用好友轉發功能。';
        return;
      }
      if (!liff.isLoggedIn()) {
        statusEl.textContent = '正在導向 LINE 登入…';
        liff.login({ redirectUri: window.location.href });
        return;
      }
      if (!liff.isApiAvailable('shareTargetPicker')) {
        statusEl.textContent = '請使用最新版 LINE App 開啟此連結以轉發 3 頁電子名片。';
        return;
      }

      try {
        statusEl.textContent = '請選擇要分享名片的 LINE 好友或群組…';
        const res = await liff.shareTargetPicker([ANAN_CARD_FLEX_MESSAGE]);
        if (res) {
          statusEl.textContent = '✓ 已成功分享 3 頁滑動電子名片！';
          if (liff.isInClient()) {
            setTimeout(() => liff.closeWindow(), 1100);
          }
        } else {
          statusEl.textContent = '已取消分享，您可隨時點下方按鈕重新選擇好友。';
        }
      } catch (err) {
        console.error('shareTargetPicker 失敗:', err);
        statusEl.textContent = '轉發啟動失敗，請確認已於 LINE Developers 開啟 Share Target Picker，或點下方重試。';
      }
    }

    retryBtn.addEventListener('click', () => {
      if (typeof liff === 'undefined' || !liff.isInClient()) {
        window.location.href = SHARE_CARD_LIFF_URL;
        return;
      }
      invokePicker();
    });

    if (typeof liff === 'undefined') {
      statusEl.textContent = '請點下方按鈕於 LINE App 開啟並轉發 3 頁電子名片。';
      return;
    }

    try {
      await liff.init({ liffId: LIFF_ID });
      await invokePicker();
    } catch (err) {
      console.error('LIFF init 失敗:', err);
      statusEl.textContent = 'LIFF 初始化失敗，請點下方按鈕於 LINE 中重新開啟。';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runShareFlow);
  } else {
    runShareFlow();
  }
})();
