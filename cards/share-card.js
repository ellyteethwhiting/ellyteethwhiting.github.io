/**
 * 林芸安 An An｜暻白淨白中心 — LINE Flex Message 3 頁原生文字電子名片（?share=card）
 * ----------------------------------------------------------------------------
 * - 架構：3 張可左右滑動（carousel, size: mega）原生 LINE Flex 卡片
 *   · 第 1 張：形象照 + 姓名／職稱／電話（直撥）／地址（開啟 Google 地圖）／Email／官方 LINE
 *   · 第 2 張：美齒淨白與口腔保養服務項目（每項附圖，點擊連至官網對應頁面與案例頁）
 *   · 第 3 張：專業培訓、診所營運顧問與品牌介紹（每項附圖，點擊連至官網專頁）
 * - 全部文字皆為 LINE Flex 原生文字且設定 wrap: true，徹底解決文字被裁切或吃字問題
 * - 配色：牙齒美白醫美淨白質感（珍珠白 #FFFFFF × 深醫療玉綠 #124A47 × 冰川薄荷 #F4F9F8 × 香檳金 #B88F3E）
 * - 僅於網址含 ?share=card（或透過 https://liff.line.me/<LIFF_ID>?share=card 開啟）時啟動
 */
(function () {
  'use strict';

  // TODO: 完成 LINE Developers 建立 LIFF App 後，將下方替換為真實 LIFF ID
  const LIFF_ID = 'YOUR_LIFF_ID';
  const CARD_VERSION = '20261226v2';
  const BASE_URL = 'https://ellyteethwhiting.github.io';
  const HAS_LIFF_ID = Boolean(LIFF_ID && LIFF_ID !== 'YOUR_LIFF_ID');
  const SHARE_CARD_LIFF_URL = HAS_LIFF_ID
    ? `https://liff.line.me/${LIFF_ID}?share=card`
    : `${BASE_URL}/?share=card`;

  const PALETTE = {
    jade: '#124A47',
    jadeDeep: '#0D3836',
    jadeSoft: '#EBF4F3',
    glacierBg: '#F4F9F8',
    glacierRow: '#F7FBFB',
    glacierBorder: '#DFECEA',
    gold: '#B88F3E',
    goldBright: '#E6CFA0',
    goldSoft: '#FAF4E6',
    goldBtn: '#C49A45',
    goldSecondary: '#EFE5CF',
    jadeSecondary: '#DCEAE7',
    ink: '#16302E',
    muted: '#5A7472',
    lineGreen: '#06C755',
    lineSoft: '#E7F7EE',
    lineInk: '#0A6B33',
    white: '#FFFFFF'
  };

  function cardAssetUrl(filename) {
    return `${BASE_URL}/cards/${filename}?v=${CARD_VERSION}`;
  }

  function buildContactRow(badge, value, subHint, actionLabel, uri, isLine) {
    const textContents = [
      {
        type: 'text',
        text: value,
        size: 'xs',
        weight: 'bold',
        color: isLine ? PALETTE.lineInk : PALETTE.ink,
        wrap: true
      }
    ];

    if (subHint) {
      textContents.push({
        type: 'text',
        text: subHint,
        size: 'xxs',
        color: PALETTE.gold,
        wrap: true,
        margin: 'xs'
      });
    }

    return {
      type: 'box',
      layout: 'horizontal',
      spacing: 'sm',
      alignItems: 'center',
      paddingAll: '8px',
      backgroundColor: isLine ? '#F3FBF6' : PALETTE.glacierRow,
      borderColor: isLine ? '#CDECD9' : PALETTE.glacierBorder,
      borderWidth: '1px',
      cornerRadius: 'md',
      action: {
        type: 'uri',
        label: actionLabel,
        uri: uri
      },
      contents: [
        {
          type: 'box',
          layout: 'vertical',
          width: '44px',
          flex: 0,
          paddingTop: '3px',
          paddingBottom: '3px',
          backgroundColor: isLine ? PALETTE.lineSoft : PALETTE.jadeSoft,
          cornerRadius: 'sm',
          alignItems: 'center',
          justifyContent: 'center',
          contents: [
            {
              type: 'text',
              text: badge,
              size: 'xxs',
              weight: 'bold',
              color: isLine ? PALETTE.lineInk : PALETTE.jade,
              align: 'center',
              wrap: true
            }
          ]
        },
        {
          type: 'box',
          layout: 'vertical',
          flex: 1,
          contents: textContents
        },
        {
          type: 'text',
          text: '›',
          size: 'md',
          weight: 'bold',
          color: isLine ? PALETTE.lineGreen : PALETTE.gold,
          flex: 0,
          align: 'end'
        }
      ]
    };
  }

  function buildServiceItem(imageFile, title, subtitle, actionLabel, uri) {
    return {
      type: 'box',
      layout: 'horizontal',
      spacing: 'md',
      alignItems: 'center',
      paddingAll: '10px',
      backgroundColor: PALETTE.glacierRow,
      borderColor: PALETTE.glacierBorder,
      borderWidth: '1px',
      cornerRadius: 'md',
      action: {
        type: 'uri',
        label: actionLabel,
        uri: uri
      },
      contents: [
        {
          type: 'box',
          layout: 'vertical',
          width: '62px',
          height: '62px',
          flex: 0,
          cornerRadius: 'md',
          backgroundColor: PALETTE.jadeSoft,
          contents: [
            {
              type: 'image',
              url: cardAssetUrl(imageFile),
              size: 'full',
              aspectRatio: '1:1',
              aspectMode: 'cover'
            }
          ]
        },
        {
          type: 'box',
          layout: 'vertical',
          flex: 1,
          spacing: 'xs',
          contents: [
            {
              type: 'text',
              text: title,
              size: 'sm',
              weight: 'bold',
              color: PALETTE.jade,
              wrap: true
            },
            {
              type: 'text',
              text: subtitle,
              size: 'xxs',
              color: PALETTE.muted,
              wrap: true
            }
          ]
        },
        {
          type: 'text',
          text: '›',
          size: 'lg',
          weight: 'bold',
          color: PALETTE.gold,
          flex: 0,
          align: 'end'
        }
      ]
    };
  }

  function buildInfoNote(title, desc) {
    return {
      type: 'box',
      layout: 'vertical',
      backgroundColor: PALETTE.goldSoft,
      borderColor: '#EAD9B2',
      borderWidth: '1px',
      cornerRadius: 'md',
      paddingTop: '8px',
      paddingBottom: '8px',
      paddingStart: '12px',
      paddingEnd: '12px',
      spacing: 'xs',
      margin: 'xs',
      contents: [
        {
          type: 'text',
          text: title,
          size: 'xxs',
          weight: 'bold',
          color: '#8D6824',
          wrap: true
        },
        {
          type: 'text',
          text: desc,
          size: 'xxs',
          color: '#5C4A26',
          wrap: true
        }
      ]
    };
  }

  function buildSectionHeader(eyebrow, title, subtitle) {
    return {
      type: 'box',
      layout: 'vertical',
      backgroundColor: PALETTE.jade,
      paddingTop: '14px',
      paddingBottom: '14px',
      paddingStart: '16px',
      paddingEnd: '16px',
      spacing: 'xs',
      contents: [
        {
          type: 'text',
          text: eyebrow,
          size: 'xxs',
          weight: 'bold',
          color: PALETTE.goldBright,
          wrap: true
        },
        {
          type: 'text',
          text: title,
          size: 'lg',
          weight: 'bold',
          color: PALETTE.white,
          wrap: true
        },
        {
          type: 'text',
          text: subtitle,
          size: 'xxs',
          color: '#C7DFDD',
          wrap: true
        }
      ]
    };
  }

  // ============================================================================
  // 3 頁原生 LINE Flex Message 電子名片（全部文字皆原生 wrap: true，不裁切）
  // ============================================================================
  const ANAN_CARD_FLEX_MESSAGE = {
    type: 'flex',
    altText: '林芸安 An An｜暻白淨白中心・專業牙齒淨白電子名片',
    contents: {
      type: 'carousel',
      contents: [
        // ------------------------------------------------------------------
        // 第 1 張：形象照 + 姓名、職稱、電話、地址（Google 地圖）、Email、LINE
        // ------------------------------------------------------------------
        {
          type: 'bubble',
          size: 'mega',
          hero: {
            type: 'image',
            url: cardAssetUrl('hero-anan.jpg'),
            size: 'full',
            aspectRatio: '4:3',
            aspectMode: 'cover',
            action: {
              type: 'uri',
              label: '瀏覽個人名片',
              uri: `${BASE_URL}/`
            }
          },
          body: {
            type: 'box',
            layout: 'vertical',
            backgroundColor: PALETTE.white,
            paddingTop: '14px',
            paddingBottom: '14px',
            paddingStart: '16px',
            paddingEnd: '16px',
            spacing: 'sm',
            contents: [
              {
                type: 'box',
                layout: 'vertical',
                spacing: 'xs',
                contents: [
                  {
                    type: 'text',
                    text: '暻白淨白中心｜月澄美學牙醫附設',
                    size: 'xxs',
                    weight: 'bold',
                    color: PALETTE.gold,
                    wrap: true
                  },
                  {
                    type: 'text',
                    text: '林芸安 An An',
                    size: 'xl',
                    weight: 'bold',
                    color: PALETTE.jade,
                    wrap: true
                  },
                  {
                    type: 'text',
                    text: '執行長暨牙齒美白護理師・24年牙科臨床經驗',
                    size: 'xs',
                    color: PALETTE.muted,
                    wrap: true
                  }
                ]
              },
              {
                type: 'box',
                layout: 'vertical',
                backgroundColor: PALETTE.goldSoft,
                borderColor: '#EAD9B2',
                borderWidth: '1px',
                cornerRadius: 'sm',
                paddingTop: '6px',
                paddingBottom: '6px',
                paddingStart: '10px',
                paddingEnd: '10px',
                contents: [
                  {
                    type: 'text',
                    text: '✦ 牙齒變白白，好運貴人旺旺來',
                    size: 'xxs',
                    weight: 'bold',
                    color: '#8D6824',
                    align: 'center',
                    wrap: true
                  }
                ]
              },
              {
                type: 'box',
                layout: 'vertical',
                spacing: 'xs',
                margin: 'xs',
                contents: [
                  buildContactRow(
                    '電話',
                    '0976-662-068',
                    null,
                    '撥打電話',
                    'tel:0976662068',
                    false
                  ),
                  buildContactRow(
                    '地址',
                    '407 台中市西屯區逢大路78號',
                    '點擊開啟 Google 地圖導航',
                    '開啟 Google 地圖',
                    'https://maps.app.goo.gl/PiGYcmMK71VwbyKq7',
                    false
                  ),
                  buildContactRow(
                    '信箱',
                    'dnaturesmile@gmail.com',
                    null,
                    '聯絡我們',
                    'https://www.ellyteeth.com/contact',
                    false
                  ),
                  buildContactRow(
                    'LINE',
                    '@195ztngg（官方諮詢）',
                    null,
                    '加入官方 LINE',
                    'https://page.line.me/195ztngg',
                    true
                  )
                ]
              }
            ]
          },
          footer: {
            type: 'box',
            layout: 'vertical',
            backgroundColor: PALETTE.glacierBg,
            paddingAll: '12px',
            spacing: 'sm',
            contents: [
              {
                type: 'button',
                style: 'primary',
                color: PALETTE.lineGreen,
                height: 'sm',
                action: {
                  type: 'uri',
                  label: '加入官方 LINE 諮詢',
                  uri: 'https://page.line.me/195ztngg'
                }
              },
              {
                type: 'box',
                layout: 'horizontal',
                spacing: 'sm',
                contents: [
                  {
                    type: 'button',
                    style: 'primary',
                    color: PALETTE.jade,
                    height: 'sm',
                    flex: 1,
                    action: {
                      type: 'uri',
                      label: '個人電子名片',
                      uri: `${BASE_URL}/`
                    }
                  },
                  {
                    type: 'button',
                    style: 'secondary',
                    color: PALETTE.goldSecondary,
                    height: 'sm',
                    flex: 1,
                    action: {
                      type: 'uri',
                      label: '分享我的名片',
                      uri: SHARE_CARD_LIFF_URL
                    }
                  }
                ]
              }
            ]
          }
        },

        // ------------------------------------------------------------------
        // 第 2 張：美齒淨白與口腔保養服務項目（附圖，點擊直達官網與案例頁）
        // ------------------------------------------------------------------
        {
          type: 'bubble',
          size: 'mega',
          header: buildSectionHeader(
            'SIGNATURE WHITENING CARE',
            '美齒淨白與口腔保養服務',
            '點擊任一項目，查看官網詳細介紹與實拍評價'
          ),
          body: {
            type: 'box',
            layout: 'vertical',
            backgroundColor: PALETTE.white,
            paddingAll: '12px',
            spacing: 'sm',
            contents: [
              buildServiceItem(
                'svc-whitening.jpg',
                '三階段強化牙齒淨白保養',
                'NT$3,600／約90分・紅藍雙光波・衛福部核可',
                '牙齒淨白保養',
                'https://www.ellyteeth.com/'
              ),
              buildServiceItem(
                'svc-hygiene.jpg',
                '潔牙教學與口腔保養衛教',
                '24年護理師親授・不傷牙不敏感保養觀念',
                '口腔保養衛教',
                'https://www.ellyteeth.com/blog/post/teethwhiteningxitun'
              ),
              buildServiceItem(
                'svc-qa.jpg',
                '牙齒美白常見問題 Q&A',
                '流程、維持度、敏感評估與居家照護全解析',
                '牙齒美白 Q&A',
                'https://www.ellyteeth.com/blog/post/teethwhitening-qa'
              ),
              buildServiceItem(
                'svc-cases.jpg',
                '真實案例與 4.9★ 好評',
                '多組前後對比實拍・Google 實名五星見證',
                '真實案例與好評',
                `${BASE_URL}/#cases`
              ),
              buildInfoNote(
                '✦ 安心預約與付款說明',
                '牙醫師駐診監督・付款方式：現金／銀行轉帳'
              )
            ]
          },
          footer: {
            type: 'box',
            layout: 'vertical',
            backgroundColor: PALETTE.glacierBg,
            paddingAll: '12px',
            spacing: 'sm',
            contents: [
              {
                type: 'button',
                style: 'primary',
                color: PALETTE.jade,
                height: 'sm',
                action: {
                  type: 'uri',
                  label: '前往暻白淨白官網',
                  uri: 'https://www.ellyteeth.com/'
                }
              },
              {
                type: 'box',
                layout: 'horizontal',
                spacing: 'sm',
                contents: [
                  {
                    type: 'button',
                    style: 'primary',
                    color: PALETTE.lineGreen,
                    height: 'sm',
                    flex: 1,
                    action: {
                      type: 'uri',
                      label: '立即 LINE 預約',
                      uri: 'https://page.line.me/195ztngg'
                    }
                  },
                  {
                    type: 'button',
                    style: 'secondary',
                    color: PALETTE.goldSecondary,
                    height: 'sm',
                    flex: 1,
                    action: {
                      type: 'uri',
                      label: '分享我的名片',
                      uri: SHARE_CARD_LIFF_URL
                    }
                  }
                ]
              }
            ]
          }
        },

        // ------------------------------------------------------------------
        // 第 3 張：專業培訓、診所合作與品牌專區（附圖，點擊直達官網專頁）
        // ------------------------------------------------------------------
        {
          type: 'bubble',
          size: 'mega',
          header: buildSectionHeader(
            'TRAINING & CLINIC CONSULTING',
            '專業培訓・診所營運顧問',
            '護理師第二專長培訓・牙醫診所附設美白中心'
          ),
          body: {
            type: 'box',
            layout: 'vertical',
            backgroundColor: PALETTE.white,
            paddingAll: '12px',
            spacing: 'sm',
            contents: [
              buildServiceItem(
                'svc-training.jpg',
                '牙齒美白諮詢師培訓輔導',
                '護理師第二專長・結合診所合作降低創業風險',
                '美白諮詢師培訓',
                'https://www.ellyteeth.com/blog/post/teethwhiteningnurses'
              ),
              buildServiceItem(
                'svc-clinic.jpg',
                '診所附設美白中心顧問',
                '低風險高黏著度・提升自費業績與口碑轉介紹',
                '診所營運顧問',
                'https://www.ellyteeth.com/blog/post/dentalclinicteethwhitening'
              ),
              buildServiceItem(
                'svc-column.jpg',
                '牙助小天地・經營專欄',
                '牙科自費溝通心法、團隊品質與實務分享',
                '牙助小天地',
                'https://www.ellyteeth.com/blog/category/tee'
              ),
              buildServiceItem(
                'svc-brand.jpg',
                '關於暻白淨白中心',
                '月澄美學牙醫附設・專業、關懷、創新、價值',
                '關於暻白淨白中心',
                'https://www.ellyteeth.com/about'
              ),
              buildInfoNote(
                '✦ 歡迎異業合作與診所引薦',
                '聽到「牙齒痛」或診所附設美白需求，請想到我'
              )
            ]
          },
          footer: {
            type: 'box',
            layout: 'vertical',
            backgroundColor: PALETTE.glacierBg,
            paddingAll: '12px',
            spacing: 'sm',
            contents: [
              {
                type: 'button',
                style: 'primary',
                color: PALETTE.jade,
                height: 'sm',
                action: {
                  type: 'uri',
                  label: 'IG 限動案例實拍',
                  uri: 'https://www.instagram.com/dnaturesmile/'
                }
              },
              {
                type: 'box',
                layout: 'horizontal',
                spacing: 'sm',
                contents: [
                  {
                    type: 'button',
                    style: 'primary',
                    color: PALETTE.goldBtn,
                    height: 'sm',
                    flex: 1,
                    action: {
                      type: 'uri',
                      label: 'Google 五星評論',
                      uri: 'https://maps.app.goo.gl/PiGYcmMK71VwbyKq7'
                    }
                  },
                  {
                    type: 'button',
                    style: 'secondary',
                    color: PALETTE.jadeSecondary,
                    height: 'sm',
                    flex: 1,
                    action: {
                      type: 'uri',
                      label: 'FB 粉絲專頁',
                      uri: 'https://www.facebook.com/dnsmilecenter/?locale=zh_TW'
                    }
                  }
                ]
              }
            ]
          }
        }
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

  // 啟用分享與預覽模式
  window.__ANAN_SHARE_CARD_ACTIVE__ = true;
  document.documentElement.classList.add('share-card-mode');

  // ----------------------------------------------------------------------------
  // 輕量級原生 LINE Flex JSON 預覽渲染器（直接讀取 ANAN_CARD_FLEX_MESSAGE 呈現）
  // ----------------------------------------------------------------------------
  const SIZE_PX = {
    xxs: '11px',
    xs: '12.5px',
    sm: '13.5px',
    md: '15px',
    lg: '17px',
    xl: '21px',
    xxl: '24px'
  };
  const SPACE_PX = {
    none: '0px',
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px'
  };
  const RADIUS_PX = {
    none: '0px',
    xs: '2px',
    sm: '6px',
    md: '10px',
    lg: '14px',
    xl: '18px'
  };

  function resolvePreviewUrl(url) {
    if (!url) return '';
    // 本機開發或預覽時自動改讀相對路徑，確保離線或新圖尚未 push 時也能即時預覽
    const prefix = `${BASE_URL}/cards/`;
    if (
      url.startsWith(prefix) &&
      window.location.origin !== BASE_URL
    ) {
      return `cards/${url.slice(prefix.length)}`;
    }
    return url;
  }

  function applyAction(el, action) {
    if (!action || action.type !== 'uri' || !action.uri) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (action.uri.startsWith('tel:')) {
        window.location.href = action.uri;
      } else {
        window.open(action.uri, '_blank', 'noopener,noreferrer');
      }
    });
  }

  function renderFlexNode(node, parentLayout) {
    if (!node || !node.type) return document.createTextNode('');

    if (node.type === 'separator') {
      const hr = document.createElement('div');
      hr.style.height = '1px';
      hr.style.width = '100%';
      hr.style.backgroundColor = node.color || '#E5ECEB';
      if (node.margin) hr.style.marginTop = SPACE_PX[node.margin] || node.margin;
      return hr;
    }

    if (node.type === 'image') {
      const img = document.createElement('img');
      img.src = resolvePreviewUrl(node.url);
      img.alt = (node.action && node.action.label) || '';
      img.style.display = 'block';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = node.aspectMode === 'fit' ? 'contain' : 'cover';
      if (node.aspectRatio) {
        img.style.aspectRatio = node.aspectRatio.replace(':', ' / ');
      }
      applyAction(img, node.action);
      return img;
    }

    if (node.type === 'text') {
      const p = document.createElement('div');
      p.textContent = node.text || '';
      p.style.fontSize = SIZE_PX[node.size] || '14px';
      p.style.fontWeight = node.weight === 'bold' ? '700' : '400';
      p.style.color = node.color || PALETTE.ink;
      p.style.lineHeight = '1.45';
      p.style.wordBreak = 'break-word';
      if (node.wrap) {
        p.style.whiteSpace = 'normal';
      } else {
        p.style.whiteSpace = 'nowrap';
        p.style.overflow = 'hidden';
        p.style.textOverflow = 'ellipsis';
      }
      if (node.align) {
        p.style.textAlign = node.align === 'start' ? 'left' : node.align === 'end' ? 'right' : 'center';
      }
      if (typeof node.flex === 'number') {
        p.style.flex = node.flex === 0 ? '0 0 auto' : `${node.flex} 1 0%`;
      }
      if (node.margin) {
        const gap = SPACE_PX[node.margin] || node.margin;
        if (parentLayout === 'horizontal') p.style.marginLeft = gap;
        else p.style.marginTop = gap;
      }
      applyAction(p, node.action);
      return p;
    }

    if (node.type === 'button') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = (node.action && node.action.label) || '';
      btn.style.display = 'flex';
      btn.style.alignItems = 'center';
      btn.style.justifyContent = 'center';
      btn.style.width = parentLayout === 'horizontal' ? 'auto' : '100%';
      btn.style.height = node.height === 'sm' ? '38px' : '46px';
      btn.style.padding = '0 10px';
      btn.style.border = 'none';
      btn.style.borderRadius = '8px';
      btn.style.fontSize = '13.5px';
      btn.style.fontWeight = '700';
      btn.style.fontFamily = 'inherit';
      btn.style.cursor = 'pointer';
      btn.style.whiteSpace = 'nowrap';
      btn.style.transition = 'filter 140ms ease, transform 140ms ease';
      if (node.style === 'primary') {
        btn.style.backgroundColor = node.color || PALETTE.jade;
        btn.style.color = '#FFFFFF';
      } else if (node.style === 'secondary') {
        btn.style.backgroundColor = node.color || '#EAEAEA';
        btn.style.color = PALETTE.jadeDeep;
      } else {
        btn.style.backgroundColor = 'transparent';
        btn.style.color = node.color || PALETTE.jade;
      }
      if (typeof node.flex === 'number') {
        btn.style.flex = `${node.flex} 1 0%`;
      }
      btn.addEventListener('mouseenter', () => { btn.style.filter = 'brightness(0.96)'; });
      btn.addEventListener('mouseleave', () => { btn.style.filter = ''; });
      applyAction(btn, node.action);
      return btn;
    }

    if (node.type === 'box') {
      const box = document.createElement('div');
      box.style.display = 'flex';
      box.style.flexDirection = node.layout === 'horizontal' || node.layout === 'baseline' ? 'row' : 'column';
      box.style.boxSizing = 'border-box';
      if (node.spacing) box.style.gap = SPACE_PX[node.spacing] || node.spacing;
      if (node.paddingAll) box.style.padding = SPACE_PX[node.paddingAll] || node.paddingAll;
      if (node.paddingTop) box.style.paddingTop = SPACE_PX[node.paddingTop] || node.paddingTop;
      if (node.paddingBottom) box.style.paddingBottom = SPACE_PX[node.paddingBottom] || node.paddingBottom;
      if (node.paddingStart) box.style.paddingLeft = SPACE_PX[node.paddingStart] || node.paddingStart;
      if (node.paddingEnd) box.style.paddingRight = SPACE_PX[node.paddingEnd] || node.paddingEnd;
      if (node.backgroundColor) box.style.backgroundColor = node.backgroundColor;
      if (node.borderColor && node.borderWidth && node.borderWidth !== 'none') {
        const bw = node.borderWidth === 'light' ? '1px' : node.borderWidth;
        box.style.border = `${bw} solid ${node.borderColor}`;
      }
      if (node.cornerRadius) {
        box.style.borderRadius = RADIUS_PX[node.cornerRadius] || node.cornerRadius;
        box.style.overflow = 'hidden';
      }
      if (node.width) box.style.width = node.width;
      if (node.height) box.style.height = node.height;
      if (typeof node.flex === 'number') {
        box.style.flex = node.flex === 0 ? '0 0 auto' : `${node.flex} 1 0%`;
        if (node.flex > 0) box.style.minWidth = '0';
      }
      if (node.alignItems) {
        box.style.alignItems = node.alignItems === 'center' ? 'center' : node.alignItems === 'flex-end' ? 'flex-end' : 'flex-start';
      }
      if (node.justifyContent) {
        box.style.justifyContent = node.justifyContent;
      }
      if (node.margin) {
        const gap = SPACE_PX[node.margin] || node.margin;
        if (parentLayout === 'horizontal') box.style.marginLeft = gap;
        else box.style.marginTop = gap;
      }
      if (Array.isArray(node.contents)) {
        node.contents.forEach((child) => box.appendChild(renderFlexNode(child, node.layout)));
      }
      if (node.action) {
        box.style.transition = 'background-color 140ms ease, border-color 140ms ease';
        box.addEventListener('mouseenter', () => { box.style.borderColor = PALETTE.gold; });
        box.addEventListener('mouseleave', () => { box.style.borderColor = node.borderColor || 'transparent'; });
        applyAction(box, node.action);
      }
      return box;
    }

    return document.createTextNode('');
  }

  function renderBubbleCard(bubble) {
    const card = document.createElement('article');
    card.style.cssText = [
      'flex:0 0 300px',
      'width:300px',
      'scroll-snap-align:center',
      'display:flex',
      'flex-direction:column',
      'background:#FFFFFF',
      'border-radius:18px',
      'overflow:hidden',
      'box-shadow:0 16px 38px -12px rgba(13,56,54,0.22),0 2px 10px rgba(13,56,54,0.08)',
      'border:1px solid rgba(184,143,62,0.28)'
    ].join(';');

    if (bubble.header) {
      card.appendChild(renderFlexNode(bubble.header, 'vertical'));
    }
    if (bubble.hero) {
      const heroWrap = document.createElement('div');
      heroWrap.style.width = '100%';
      heroWrap.style.overflow = 'hidden';
      heroWrap.appendChild(renderFlexNode(bubble.hero, 'vertical'));
      card.appendChild(heroWrap);
    }
    if (bubble.body) {
      const bodyEl = renderFlexNode(bubble.body, 'vertical');
      bodyEl.style.flex = '1 1 auto';
      card.appendChild(bodyEl);
    }
    if (bubble.footer) {
      card.appendChild(renderFlexNode(bubble.footer, 'vertical'));
    }
    return card;
  }

  function createOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'anan-share-overlay';
    overlay.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:99999',
      'overflow-y:auto',
      '-webkit-overflow-scrolling:touch',
      'background:radial-gradient(ellipse 85% 50% at 15% 5%,rgba(230,207,160,0.24),transparent 60%),linear-gradient(160deg,#F5FAF9 0%,#E9F2F0 58%,#DFECEA 100%)',
      'font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif',
      'color:#16302E'
    ].join(';');

    overlay.innerHTML = `
      <div style="min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px 14px 32px;gap:14px;box-sizing:border-box;">
        <div style="text-align:center;max-width:420px;">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:#FFFFFF;border:1px solid rgba(184,143,62,0.38);color:#124A47;font-size:11.5px;font-weight:700;letter-spacing:0.08em;box-shadow:0 2px 8px rgba(18,74,71,0.06);">
            <span>✦</span><span>暻白淨白中心・LINE 3 頁滑動名片</span>
          </div>
          <p id="anan-share-status" style="margin:8px 0 0;font-size:13px;color:#46605F;line-height:1.6;">
            左右滑動預覽 3 頁原生文字名片，所有電話、地圖與官網連結皆可直接點擊。
          </p>
        </div>

        <div id="anan-flex-carousel" style="display:flex;align-items:stretch;gap:14px;width:100%;max-width:960px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 16px 10px;box-sizing:border-box;scrollbar-width:none;-webkit-overflow-scrolling:touch;"></div>

        <div id="anan-carousel-dots" style="display:flex;align-items:center;justify-content:center;gap:8px;"></div>

        <div style="width:100%;max-width:340px;display:flex;flex-direction:column;gap:9px;margin-top:2px;">
          <button id="anan-share-retry" type="button" style="height:44px;border:none;border-radius:12px;background:#06C755;color:#FFFFFF;font-size:14.5px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px -6px rgba(6,199,85,0.45);">選擇 LINE 好友分享名片</button>
          <div style="display:flex;gap:8px;">
            <button id="anan-copy-json" type="button" style="flex:1;height:40px;border:1px solid #C9D9D6;border-radius:12px;background:#FFFFFF;color:#124A47;font-size:12.5px;font-weight:700;cursor:pointer;">複製 Flex JSON</button>
            <button id="anan-share-close" type="button" style="flex:1;height:40px;border:1px solid #D4B97B;border-radius:12px;background:#FCF8EE;color:#5B4114;font-size:12.5px;font-weight:700;cursor:pointer;">瀏覽完整名片網站</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const carouselEl = document.getElementById('anan-flex-carousel');
    const dotsEl = document.getElementById('anan-carousel-dots');
    const bubbles = ANAN_CARD_FLEX_MESSAGE.contents.contents;

    bubbles.forEach((bubble, idx) => {
      carouselEl.appendChild(renderBubbleCard(bubble));
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `切換到第 ${idx + 1} 張名片`);
      dot.style.cssText = `width:${idx === 0 ? '22px' : '8px'};height:8px;border-radius:999px;border:none;padding:0;cursor:pointer;transition:all 200ms ease;background:${idx === 0 ? '#124A47' : '#BDD0CD'};`;
      dot.addEventListener('click', () => {
        const targetCard = carouselEl.children[idx];
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
      dotsEl.appendChild(dot);
    });

    // 桌面寬螢幕置中排列三張卡片
    function syncCarouselAlign() {
      carouselEl.style.justifyContent = carouselEl.scrollWidth <= carouselEl.clientWidth + 4 ? 'center' : 'flex-start';
    }
    syncCarouselAlign();
    window.addEventListener('resize', syncCarouselAlign);

    carouselEl.addEventListener('scroll', () => {
      const cardStep = 314;
      const activeIdx = Math.max(0, Math.min(bubbles.length - 1, Math.round(carouselEl.scrollLeft / cardStep)));
      Array.from(dotsEl.children).forEach((dot, i) => {
        dot.style.width = i === activeIdx ? '22px' : '8px';
        dot.style.background = i === activeIdx ? '#124A47' : '#BDD0CD';
      });
    }, { passive: true });

    return overlay;
  }

  async function runShareFlow() {
    const overlay = createOverlay();
    const statusEl = document.getElementById('anan-share-status');
    const retryBtn = document.getElementById('anan-share-retry');
    const copyJsonBtn = document.getElementById('anan-copy-json');
    const closeBtn = document.getElementById('anan-share-close');

    closeBtn.addEventListener('click', () => {
      document.documentElement.classList.remove('share-card-mode');
      overlay.remove();
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    });

    copyJsonBtn.addEventListener('click', async () => {
      const payload = JSON.stringify(ANAN_CARD_FLEX_MESSAGE.contents, null, 2);
      try {
        await navigator.clipboard.writeText(payload);
        copyJsonBtn.textContent = '✓ 已複製 Flex JSON';
        setTimeout(() => { copyJsonBtn.textContent = '複製 Flex JSON'; }, 2000);
      } catch (_) {
        window.prompt('複製下方 Flex Message JSON（可直接貼入 LINE Flex Simulator）', payload);
      }
    });

    if (!HAS_LIFF_ID) {
      statusEl.textContent = '新版 3 頁原生文字 Flex 名片已就緒！左右滑動即可預覽，填入真實 LIFF ID 後即啟用一鍵轉發。';
      retryBtn.textContent = '填入 LIFF ID 後啟用 LINE 轉發';
      retryBtn.style.background = PALETTE.jade;
      retryBtn.addEventListener('click', () => {
        statusEl.textContent = '請將 LINE Developers 建立的 LIFF ID 填入 cards/share-card.js 的 LIFF_ID，即可在 LINE 中一鍵分享給好友！';
      });
      return;
    }

    async function invokePicker() {
      if (typeof liff === 'undefined') {
        statusEl.textContent = '請於 LINE App 內開啟此連結，即可直接選擇好友轉發 3 頁滑動名片。';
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
          statusEl.textContent = '已取消分享，您可預覽卡片或點擊下方按鈕重新選擇好友。';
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
