// 2027.04.20–04.26 九州佐賀 × 福岡住宿討論資料
// 所有價格與資訊皆為 2026/12/11 實測抓取結果；匯率參考行程表設定 1 JPY = 0.2065 TWD

window.TRIP_DATA = {
  title: '佐賀 × 福岡 7天6夜住宿討論小本本',
  subtitle: '佐賀偶像是傳奇聖地巡禮 ＋ 法蘭秀秀 Live Viewing ＋ 福岡 Roselia 演唱會',
  dateRange: '2027.04.20（二）～ 2027.04.26（一）',
  guests: 2,
  exchangeRate: 0.2065, // 1 JPY = 0.2065 TWD

  // 重要提醒橫幅資料（航班／演唱會／行李／預算決策實用錨點）
  alerts: [
    {
      id: 'trip-anchors',
      type: 'info',
      title: '🗓️ 航班・自駕・演唱會時間錨點（決定住哪裡）',
      body: '• 4/20 11:20 抵福岡機場（約 14:00 到佐賀）｜4/26 12:20 起飛返台（福岡建議選機場線沿線）。\n• 租車：4/22 09:00 佐賀取車 ～ 4/24 13:00 還車（僅 D3 嬉野、D4 唐津需車位）。\n• 4/24 佐賀法蘭秀秀散場＋鳥栖拍照後抵福岡已約 21:15 後（選福岡 #5 須留意 22:00 入住期限；#2/#3/#4 為自助密碼鎖）；4/25 16:00 太陽宮開場。'
    },
    {
      id: 'logistics-deadlines',
      type: 'warning',
      title: '🧳 行李寄放・洗衣節奏・取消與證件死線',
      body: '• 行李：D1 14:00 抵佐賀（#1 須先問能否寄放／#2 可寄放）；D5 13:00 佐賀還車建議用 ecbo cloak 預訂寄放（避開演唱會日寄物櫃客滿）。\n• 洗衣：D3 華翠苑與唐津 #2 無洗衣機，建議於佐賀或唐津 #1 先洗一次。\n• 期限：福岡 #2、#4 免費取消只到 2027/03/25；福岡 #2/#3/#4/#5 皆規定須傳護照或證件照片。'
    },
    {
      id: 'budget-combos',
      type: 'tip',
      title: '💰 6 晚總預算區間與快選搭配參考（2人合計）',
      body: '• 已含嬉野一泊二食（約 $6,932），全 6 晚總價約 $18,822 ～ $20,388 TWD（每人約 $9,411 ～ $10,194，另計現地湯稅／福岡住宿稅）。\n• 省錢高評組合：佐賀 #2 ＋ 華翠苑 ＋ 唐津 #2 ＋ 福岡 #4 ＝ 約 $18,822。\n• 獨立衛浴＋洗衣＋大空間：佐賀 #1 ＋ 華翠苑 ＋ 唐津 #1 ＋ 福岡 #3（36㎡）＝ 約 $19,834。'
    }
  ],

  // 住宿分段（依實際 7 天 6 夜行程）
  stages: [
    {
      id: 'saga',
      label: 'Day 1–2 佐賀市',
      shortLabel: '佐賀市',
      dates: '4/20（二）～ 4/22（四）',
      nights: 2,
      queryNote: '原連結查 4/21–22；實測 4/20–22（2晚）皆可預訂',
      color: '#A8D3E6',
      center: [33.2665, 130.2965],
      zoom: 14,
      iconId: 'saga'
    },
    {
      id: 'ureshino',
      label: 'Day 3 嬉野市',
      shortLabel: '嬉野市',
      dates: '4/22（四）～ 4/23（五）',
      nights: 1,
      queryNote: '行程已選定華翠苑一泊二食（4/22 入住）',
      color: '#F2A497',
      center: [33.0955, 129.9835],
      zoom: 15,
      iconId: 'ureshino'
    },
    {
      id: 'karatsu',
      label: 'Day 4 唐津市',
      shortLabel: '唐津市',
      dates: '4/23（五）～ 4/24（六）',
      nights: 1,
      queryNote: '自駕日（4/23 入住 1 晚），需留意停車位',
      color: '#F6D27A',
      center: [33.4495, 129.9765],
      zoom: 14,
      iconId: 'karatsu'
    },
    {
      id: 'fukuoka',
      label: 'Day 5–6 福岡市',
      shortLabel: '福岡市',
      dates: '4/24（六）～ 4/26（一）',
      nights: 2,
      queryNote: '5 間新候補 4/24–26（2晚）實測皆可預訂',
      color: '#B9DAA5',
      center: [33.575, 130.398],
      zoom: 12,
      iconId: 'fukuoka'
    }
  ],

  // 關鍵地標／車站／演唱會場館（地圖對照用）
  landmarks: [
    {
      id: 'lm-saga-sta',
      stageId: 'saga',
      name: 'JR 佐賀站／巴士中心',
      category: '車站交通',
      lat: 33.264155,
      lng: 130.297471,
      note: '福岡機場直達高速巴士下車站、Day 3 取車 & Day 5 還車周邊'
    },
    {
      id: 'lm-saga-hall',
      stageId: 'saga',
      name: '佐賀市文化會館（SAGAサンライズパーク）',
      category: '演唱會會場',
      lat: 33.277268,
      lng: 130.294941,
      note: '4/24（六）15:00 開場 法蘭秀秀 Live Viewing｜距佐賀站約 1.4 km'
    },
    {
      id: 'lm-ureshino-sta',
      stageId: 'ureshino',
      name: '嬉野溫泉街（溫泉公園／新湯廣場）',
      category: '聖地地標',
      lat: 33.0972,
      lng: 129.9852,
      note: '可順拍水野愛、紺野純子人孔蓋與溫泉街散步'
    },
    {
      id: 'lm-karatsu-sta',
      stageId: 'karatsu',
      name: 'JR 唐津站',
      category: '車站交通',
      lat: 33.4462,
      lng: 129.9677,
      note: '唐津市區中心、赤獅子像、唐津漢堡周邊'
    },
    {
      id: 'lm-karatsu-bus',
      stageId: 'karatsu',
      name: '唐津大手口巴士中心',
      category: '車站交通',
      lat: 33.449377,
      lng: 129.969348,
      note: '五福通、唐津市區商業中心'
    },
    {
      id: 'lm-karatsu-castle',
      stageId: 'karatsu',
      name: '唐津城（舞鶴公園）',
      category: '聖地地標',
      lat: 33.4535,
      lng: 129.9782,
      note: '佐賀偶像是傳奇核心聖地、俯瞰虹之松原'
    },
    {
      id: 'lm-watada-sta',
      stageId: 'karatsu',
      name: 'JR 和多田站',
      category: '車站交通',
      lat: 33.4371,
      lng: 129.9802,
      note: 'JR 筑肥線車站（距唐津 #2 較近）'
    },
    {
      id: 'lm-sunpalace',
      stageId: 'fukuoka',
      name: '福岡太陽宮（福岡サンパレス）',
      category: '演唱會會場',
      lat: 33.603445,
      lng: 130.402727,
      note: '4/25（日）16:00 開場／17:00 開演 Roselia 10th LIVE 會場'
    },
    {
      id: 'lm-hakata-sta',
      stageId: 'fukuoka',
      name: 'JR 博多站',
      category: '車站交通',
      lat: 33.589806,
      lng: 130.420652,
      note: 'JR 轉乘核心、西鐵公車往太陽宮約 15 分、往福岡機場地鐵 2 站'
    },
    {
      id: 'lm-tenjin',
      stageId: 'fukuoka',
      name: '地鐵 天神站／西鐵福岡',
      category: '車站交通',
      lat: 33.591489,
      lng: 130.399358,
      note: '福岡逛街核心，轉西鐵公車至太陽宮約 10–12 分'
    },
    {
      id: 'lm-fujisaki',
      stageId: 'fukuoka',
      name: '地鐵 藤崎站（機場線）',
      category: '車站交通',
      lat: 33.5814,
      lng: 130.3482,
      note: '直達天神約 10 分、博多約 15 分、福岡機場約 21 分'
    },
    {
      id: 'lm-tojinmachi',
      stageId: 'fukuoka',
      name: '地鐵 唐人町站（機場線）',
      category: '車站交通',
      lat: 33.5903,
      lng: 130.3705,
      note: '直達天神約 5 分、博多約 11 分、福岡機場約 17 分'
    },
    {
      id: 'lm-ijiri',
      stageId: 'fukuoka',
      name: '西鐵 井尻站（大牟田線）',
      category: '車站交通',
      lat: 33.552,
      lng: 130.4434,
      note: '西鐵至天神約 15 分、往博多約 18–20 分（藥院轉七隈線）'
    },
    {
      id: 'lm-sasabaru',
      stageId: 'fukuoka',
      name: 'JR 笹原站（鹿兒島本線）',
      category: '車站交通',
      lat: 33.5533,
      lng: 130.4486,
      note: 'JR 普通／快速約 7–8 分直達 JR 博多站'
    },
    {
      id: 'lm-fuk-airport',
      stageId: 'fukuoka',
      name: '福岡機場（國內線地鐵站方向）',
      category: '車站交通',
      lat: 33.58444,
      lng: 130.45167,
      note: 'Day 7 12:20 返程起飛（國內線轉免費接駁巴士往國際線航廈）'
    }
  ],

  // 10 間住宿候選完整資料（每間含 0–10 分四維評比）
  accommodations: [
    {
      id: 'saga-1',
      stageId: 'saga',
      code: '佐賀 #1',
      name: '【從佐賀站步行 5 分鐘】公寓私人房間（雙人床 1 張 + 沙發床 1 張）2F-3F',
      shortName: '佐賀站步行5分公寓（2F-3F）',
      platform: 'Airbnb',
      propertyType: '公寓獨立房間（附獨立衛浴）',
      host: 'ゲストハウスhagakure2（3 年待客經驗）',
      registration: '旅館及旅社商業法｜佐賀県指令 5佐保福 第 489 号',
      originalUrl: 'https://www.airbnb.com.tw/rooms/1572288752441016018?check_in=2027-04-21&check_out=2027-04-22&guests=2&adults=2&s=67&unique_share_id=4d8deed4-2a2a-456e-a026-78c4dc84addb',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/1572288752441016018?check_in=2027-04-20&check_out=2027-04-22&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/miso/Hosting-969344524379324746/original/03e61fc6-6207-4696-9374-d7a9a772b1db.jpeg',
      rating: 4.72,
      reviewCount: 50,

      scores: {
        price: 7.8,
        transit: 9.0,
        facilities: 7.8,
        reviews: 8.2,
        total: 8.2,
        summary: '步行佐賀站 5 分且獨立衛浴＋完整廚房，性價比均衡；扣分在未顯示電梯與未列基本備品。'
      },

      availabilityStatus: 'available_2n',
      availabilityLabel: '4/20–22 連住兩晚可訂',
      singleNightQueryDate: '2027/04/21–04/22',
      singleNightPriceTwd: 2660,
      stayNights: 2,
      actualStayDate: '2027/04/20–04/22（2 晚）',
      actualTotalTwd: 5320,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '價格已包含所有費用（無額外清潔費或服務費）；2 晚明細總計 $5,319.43 TWD。',
      localTaxNote: '頁面未顯示額外現地稅金。',

      area: '佐賀市（JR 佐賀站北側）',
      lat: 33.2668,
      lng: 130.2957,
      coordSource: 'Airbnb Google Map 標記座標',
      transitSummary: [
        { target: 'JR 佐賀站', detail: '步行約 5 分鐘（距站北側約 350m）', mode: 'walk' },
        { target: '福岡機場高速巴士', detail: '佐賀站巴士中心步行約 5–7 分鐘，車程約 75 分', mode: 'bus' },
        { target: '佐賀市文化會館（D5）', detail: '步行約 16–20 分鐘或搭市營／昭和巴士約 5–10 分', mode: 'bus' },
        { target: '停車資訊', detail: '建築物內有收費停車位（D3 上午才取車）', mode: 'car' }
      ],

      capacity: '最多 4 位過夜客人',
      roomConfig: '1 張雙人床 + 1 張沙發床｜房內獨立衛浴',
      checkIn: '16:00 – 21:00（線上 Check-in ＋ 手機智慧鎖）',
      checkOut: '10:00',
      checkInRules: {
        window: '16:00 – 21:00',
        checkOut: '10:00',
        method: '線上 Check-in ＋ 手機智慧門鎖解鎖（不需實體鑰匙）',
        notes: '安靜時段 22:00–08:00｜禁菸禁寵禁開趴｜Airbnb 頁面未寫明逾時規定、護照事前填報或可寄放行李（可前往同團隊 1 號館接待處交流，建議行前向房東確認是否可先寄放行李）。'
      },
      bikeRental: {
        inHouse: '本房源 Airbnb 設施欄未列出自行車；但房源介紹提及同團隊「1 號館（HAGAKURE）接待處」，官網公告 1 號館提供租借（1 小時 ¥100／1 日 ¥500），能否跨館借用建議事前詢問房東。',
        nearby: [
          'Charichari 共享單車（佐賀站周邊多站點，24H App 解鎖）：一般單車 ¥6.5/分（30分約 ¥195）、電動輔助 ¥20.5/分（30分約 ¥615）。',
          'サイクルセンター七田（佐賀站北口旁）：¥600/次（09:00–19:00，18:30 前歸還），⚠️ 週三公休（Day 2 4/21 遇公休）。'
        ]
      },
      cancellation: '2027/04/15 前可免費取消（4/20 入住基準）；之後不可退款',

      facilities: {
        privateBath: { status: true, label: '房內獨立衛浴' },
        bathtub: { status: true, label: '有浴缸＋坐浴桶' },
        wifi: { status: true, label: '有免費 Wi-Fi' },
        kitchen: { status: true, label: '完整廚房（冰箱/微波爐/電鍋）' },
        washer: { status: true, label: '有洗衣機（附近另有自助洗衣）' },
        dryer: { status: false, label: '無烘衣機' },
        elevator: { status: null, label: '未顯示電梯（2F-3F 需留意樓梯）' },
        parking: { status: 'paid', label: '建築內有收費停車位' },
        luggage: { status: null, label: '寄放行李未顯示' },
        selfCheckIn: { status: true, label: '智慧手機線上解鎖' },
        ac: { status: true, label: '空調＋暖氣' }
      },
      highlights: [
        '與 #2 相比擁有房內獨立衛浴與浴缸，兩人使用隱私與舒適度高',
        '完整廚房設備齊全（冰箱、冷凍庫、微波爐、電鍋、餐桌）',
        '智慧鎖線上入住，不需擔心 14:00–21:00 間延誤見面'
      ],
      cautions: [
        '位於 2F–3F 且頁面未顯示有電梯，大型行李搬運需留意',
        '設施列表註明未提供「基本必需品」（未列出毛巾／衛生紙，入住前需向房東確認或自備）',
        '未提供烘衣機、未安裝一氧化碳警報器；每層樓梯與走廊設有監視器'
      ]
    },

    {
      id: 'saga-2',
      stageId: 'saga',
      code: '佐賀 #2',
      name: '【包場使用】和室 3 人房（客用住房 HAGAKURE）',
      shortName: '和室 3 人房（Guest House HAGAKURE）',
      platform: 'Airbnb',
      propertyType: '青年旅館中的私人和室（共用衛浴）',
      host: 'ゲストハウスhagakure（10 年待客經驗）',
      registration: '旅館及旅社商業法｜佐賀県指令 29 佐保福 第 1 号',
      originalUrl: 'https://www.airbnb.com.tw/rooms/17950027?check_in=2027-04-21&check_out=2027-04-22&guests=2&adults=2&s=67&unique_share_id=e5830b39-b3a0-4fed-9994-9cb71b11ea1f',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/17950027?check_in=2027-04-20&check_out=2027-04-22&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/8430170c-fe0a-4fb5-9dd5-3f47980230d0.jpg',
      rating: 4.64,
      reviewCount: 33,

      scores: {
        price: 8.3,
        transit: 8.8,
        facilities: 6.5,
        reviews: 7.6,
        total: 7.8,
        summary: '價格比 #1 省 $409 且可寄放行李與借腳踏車；主要扣分在共用衛浴與房東迎接時間限制。'
      },

      availabilityStatus: 'available_2n',
      availabilityLabel: '4/20–22 連住兩晚可訂',
      singleNightQueryDate: '2027/04/21–04/22',
      singleNightPriceTwd: 2456,
      stayNights: 2,
      actualStayDate: '2027/04/20–04/22（2 晚）',
      actualTotalTwd: 4911,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '價格已包含所有費用；2 晚明細總計 $4,910.24 TWD（兩晚比 #1 省 $409 TWD）。',
      localTaxNote: '頁面未顯示額外現地稅金。',

      area: '佐賀市（JR 佐賀站西側市中心）',
      lat: 33.26424,
      lng: 130.2939,
      coordSource: 'Airbnb Google Map 標記座標',
      transitSummary: [
        { target: 'JR 佐賀站', detail: '步行約 5 分鐘（距站西側約 330m）', mode: 'walk' },
        { target: '佐賀市文化會館（D5）', detail: '步行約 18–22 分鐘或車站轉公車', mode: 'bus' },
        { target: '館內自行車租借', detail: 'HAGAKURE 館內提供腳踏車租借（官網價：1 小時 ¥100／1 日 ¥500），洽現場人員辦理', mode: 'bike' },
        { target: '停車資訊', detail: '無私人停車場，需停附近投幣停車場', mode: 'car' }
      ],

      capacity: '最多 3 位旅客',
      roomConfig: '1 間和室（3 張地板床墊）｜2 間共用衛浴',
      checkIn: '16:00 – 21:00（房東迎接）',
      checkOut: '10:00',
      checkInRules: {
        window: '16:00 – 21:00',
        checkOut: '10:00',
        method: '非自助入住（房東迎接；16:00 前可能無工作人員駐守，欲寄放行李建議事前聯絡）',
        notes: '無門禁（門限なし），但 23:00 熄燈並鎖大門、停止使用 1F 公共區，23:00 後外出／回館須用暗証番号（PIN 碼）｜22:00–07:00 禁止使用 2F 吹風機（1F 淋浴間吹風機 24H 可用）｜安靜時段 22:00–07:00｜室內禁止穿鞋。'
      },
      bikeRental: {
        inHouse: 'Airbnb 設施欄列有「腳踏車」（未寫價格）；依 HAGAKURE 官方網站公告收費：1 小時 ¥100、1 日（24 小時）¥500，請洽詢現場工作人員辦理租借。',
        nearby: [
          'Charichari 共享單車（24H App 隨借隨還）：一般單車 ¥6.5/分、電動輔助 ¥20.5/分（可異地還車，Day 1 騎去駿河屋超方便）。',
          'サイクルセンター七田（佐賀站北口旁）：¥600/次（09:00–19:00，18:30 前歸還），⚠️ 週三公休（Day 2 4/21 遇公休）。'
        ]
      },
      cancellation: '2027/04/15 前可免費取消（4/20 入住基準）；之後不可退款',

      facilities: {
        privateBath: { status: false, label: '2 間共用衛浴' },
        bathtub: { status: null, label: '未顯示浴缸' },
        wifi: { status: true, label: '有免費 Wi-Fi' },
        kitchen: { status: 'mini', label: '小廚房（微波爐/電鍋/冰箱/餐具）' },
        washer: { status: true, label: '有洗衣機' },
        dryer: { status: null, label: '烘衣機未顯示' },
        elevator: { status: null, label: '未顯示電梯' },
        parking: { status: false, label: '無私人停車（附近投幣）' },
        luggage: { status: true, label: '可寄放行李（入住前/退房後）' },
        selfCheckIn: { status: false, label: '房東迎接（23:00後PIN碼）' },
        ac: { status: true, label: '空調＋暖氣' }
      },
      highlights: [
        '明確提供「入住前／退房後可寄放行李」（16:00 前無人時建議先通知），符合 Day 1 下午輕裝跑聖地需求',
        'HAGAKURE 館內可租借腳踏車（官網價 ¥100/時、¥500/日），無門禁（23:00 後用 PIN 碼進出）',
        '有提供生活必需品（毛巾、床單、香皂、衛生紙），兩晚省 $409 TWD'
      ],
      cautions: [
        '需與館內其他房客共用 2 間衛浴（較受彼此作息影響）',
        '入住時段為 16:00–21:00（房東迎接），Day 1 若逛駿河屋到 21:30 須先於下午或傍晚完成 Check-in',
        '22:00 後禁吹 2 樓吹風機、23:00 鎖 1 樓公共區；無電視、無一氧化碳警報器、無私人停車位'
      ]
    },

    {
      id: 'ureshino-1',
      stageId: 'ureshino',
      code: '嬉野 #1（已訂）',
      name: 'ホテル 華翠苑（Hotel Kasuien）｜早得30 佐賀牛付和會席（一泊二食）',
      shortName: '嬉野溫泉 華翠苑（一泊二食已選方案）',
      platform: '一休.com',
      propertyType: '日式溫泉旅館（總客房 62 室｜和室 12.5 帖禁煙）',
      host: 'ホテル 華翠苑（現地老字號溫泉飯店）',
      registration: '日本溫泉旅館・一休精選',
      originalUrl: 'https://www.ikyu.com/00001693/?adc=1&cid=20270422&discsort=1&lc=1&pln=10160095&ppc=2&rc=1&rm=10048735&si=1&st=1&top=plans',
      actualCheckUrl: 'https://www.ikyu.com/00001693/?adc=1&cid=20270422&discsort=1&lc=1&pln=10160095&ppc=2&rc=1&rm=10048735&si=1&st=1&top=plans',
      photoUrl: 'https://www.img-ikyu.com/contents/dg/guide/acc3/00001693/img/a_ss_05_240318.jpg?auto=compress,format&fit=crop&lossless=0&w=1920&h=600&q=30',
      rating: 4.27,
      reviewCount: 73,

      scores: {
        price: 7.2,
        transit: 8.5,
        facilities: 8.8,
        reviews: 8.0,
        total: 8.1,
        summary: '含佐賀牛和會席一泊二食＋空中露天風呂＋80台免費停車，自駕體驗極佳。'
      },

      availabilityStatus: 'confirmed',
      availabilityLabel: '4/22（四）1 晚可訂・行程已確認',
      singleNightQueryDate: '2027/04/22–04/23',
      singleNightPriceJpy: 34254,
      discountedPriceJpy: 33569,
      singleNightPriceTwd: Math.round(33569 * 0.2065),
      stayNights: 1,
      actualStayDate: '2027/04/22–04/23（1 晚）',
      actualTotalJpy: 33569,
      actualTotalTwd: Math.round(33569 * 0.2065),
      actualTotalIsEstimated: true,
      nativeCurrency: 'JPY',
      priceNote: '方案「早得30～佐賀牛付～」原價含稅 34,254 円／即時折抵 2% 一休點數後 33,569 円（含早晚餐）。註：4/23–25 已滿房顯示空室待ち。',
      localTaxNote: '入湯稅（日本溫泉稅）需於現地另行支付；亦可能另有住宿稅。',

      area: '佐賀縣嬉野市嬉野町岩屋川内甲333番地',
      lat: 33.093835,
      lng: 129.981996,
      coordSource: '一休官方 Google Maps 嵌入座標',
      transitSummary: [
        { target: 'Day 3 自駕抵達', detail: '太良大魚神社海中鳥居開車約 45–50 分；長崎道「嬉野 IC」約 5 分', mode: 'car' },
        { target: '免費停車', detail: '住客免費停車 80 台（室內／室外皆有，無車高寬限制）', mode: 'car' },
        { target: '嬉野溫泉街人孔蓋', detail: '步行可逛嬉野溫泉公園（水野愛）與新湯廣場（紺野純子）', mode: 'walk' },
        { target: '車站接駁', detail: '嬉野巴士中心步行 5 分／嬉野溫泉站車程 10 分（當日致電免費接送）', mode: 'bus' }
      ],

      capacity: '定員 1–6 名',
      roomConfig: 'スタンダード和室（禁煙）12.5 帖（3–7F）｜獨立浴室＋免治馬桶',
      checkIn: '15:00 – 19:30（晚餐最晚 19:30 入席）',
      checkOut: '10:00',
      checkInRules: {
        window: '15:00 – 19:30',
        checkOut: '10:00',
        method: '溫泉飯店櫃檯辦理入住（需當日免費接駁請抵達車站／IC 後致電聯繫）',
        notes: '⚠️ 一泊二食方案晚餐最晚須於 19:30 入席｜早餐 07:30–08:00（視情況 07:00）｜9F 露天風呂 10:30–24:30、06:00–09:00；B1 大浴場 12:00–24:30、06:00–10:30｜現地另付入湯稅。'
      },
      cancellation: '2027/04/18 為止免費取消；3 日前 30%、前日 50%、當日 100%',

      facilities: {
        privateBath: { status: true, label: '房內獨立浴室＋免治馬桶' },
        bathtub: { status: true, label: '9F 空中露天風呂＋B1 溫泉大浴場' },
        wifi: { status: true, label: '全客房免費 Wi-Fi' },
        kitchen: { status: false, label: '一泊二食（房內有冰箱/熱水壺）' },
        washer: { status: false, label: '房內無洗衣機' },
        dryer: { status: false, label: '無烘衣機' },
        elevator: { status: null, label: '館內設 B1–9F（標記非無障礙）' },
        parking: { status: true, label: '免費停車 80 台' },
        luggage: { status: true, label: '溫泉飯店櫃檯服務' },
        selfCheckIn: { status: false, label: '櫃檯辦理入住（最晚 19:30）' },
        ac: { status: true, label: '空氣清淨機／空調／浴衣完備' }
      },
      highlights: [
        '包含「佐賀牛陶板燒和會席」晚餐＋嬉野名物「溫泉湯豆腐」和定食早餐',
        '擁有 9 樓空中露天風呂與 B1 大浴場（女性區附 9 種洗髮精吧），亦可加購貸切包廂湯（3,300 円/50分）',
        '80 個免費停車位，完全免煩惱 Day 3 自駕停車問題'
      ],
      cautions: [
        '晚餐最晚入席時間為 19:30，Day 3 在太良海中鳥居建議最晚 16:15 前出發',
        '館方公告有接待修學旅行團（不同樓層與用餐區，但 B1 大浴場可能設學生包場時段，9F 露天風呂隨時可用）',
        '房內熱水為一般水非溫泉，且無洗衣機（隔天可留意唐津住宿洗衣安排）'
      ]
    },

    {
      id: 'karatsu-1',
      stageId: 'karatsu',
      code: '唐津 #1',
      name: 'R1 [客用獨立房間] AKARIYA HOME & HOSTEL（免費停車・近車站與唐津城）',
      shortName: 'AKARIYA 獨立雙床房（免費停車）',
      platform: 'Airbnb',
      propertyType: '獨棟房屋內的客用獨立房間（共用衛浴）',
      host: 'Shizuka（超讚房東・4 年待客經驗）',
      registration: 'M410031281',
      originalUrl: 'https://www.airbnb.com.tw/rooms/690399204357149953?check_in=2027-04-23&check_out=2027-04-24&guests=2&adults=2&s=67&unique_share_id=8df825ea-566c-41f1-921b-4504cd276026',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/690399204357149953?check_in=2027-04-23&check_out=2027-04-24&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NjkwMzk5MjA0MzU3MTQ5OTUz/original/1ca11d00-ee9d-4ce7-a081-b8a54c7acadc.jpeg?im_w=720',
      rating: 4.71,
      reviewCount: 17,

      scores: {
        price: 7.0,
        transit: 9.0,
        facilities: 7.2,
        reviews: 8.3,
        total: 7.9,
        summary: '步行 5 分達唐津城＆商圈、有 Wi-Fi/洗衣機與免費停車（需預約）；唯一小缺點是共用衛浴。'
      },

      availabilityStatus: 'available_1n',
      availabilityLabel: '4/23–24（1 晚）可預訂',
      singleNightQueryDate: '2027/04/23–04/24',
      singleNightPriceTwd: 3281,
      stayNights: 1,
      actualStayDate: '2027/04/23–04/24（1 晚）',
      actualTotalTwd: 3281,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '頁面標示價格已包含所有費用（$3,281 TWD / 1 晚）。',
      localTaxNote: '頁面未顯示額外現地稅金。',

      area: '佐賀縣唐津市中心（近唐津城與河口）',
      lat: 33.452,
      lng: 129.9719,
      coordSource: 'Airbnb Google Map 標記座標',
      transitSummary: [
        { target: '自駕免費停車', detail: '建築物內免費停車（照片特別註明：需事前預約！）', mode: 'car' },
        { target: '唐津城／大手口中心', detail: '皆步行約 5 分鐘（超市、超商、酒吧街亦在步行 5 分內）', mode: 'walk' },
        { target: 'JR 唐津站', detail: '步行約 10 分鐘（順路逛五福通、舊唐津銀行）', mode: 'walk' }
      ],

      capacity: '最多 2 位旅客',
      roomConfig: '1 間臥室（2 張傳統單人床）｜共用衛浴',
      checkIn: '16:00 – 22:00（房東迎接）',
      checkOut: '11:00',
      checkInRules: {
        window: '16:00 – 22:00',
        checkOut: '11:00',
        method: '非自助入住（房東 Shizuka 親自迎接，須於 22:00 前抵達）',
        notes: '可於入住前／退房後寄放行李｜⚠️ 免費停車位須事前向房東預約保留｜退房 11:00 較充裕。'
      },
      cancellation: '2027/04/18 前可免費取消；之後不可退款',

      facilities: {
        privateBath: { status: false, label: '共用衛浴' },
        bathtub: { status: true, label: '有浴缸＋坐浴桶' },
        wifi: { status: true, label: '有免費 Wi-Fi（含工作桌）' },
        kitchen: { status: true, label: '完整廚房（咖啡機/電鍋/烤麵包機）' },
        washer: { status: true, label: '有洗衣機（附近有自助洗衣）' },
        dryer: { status: false, label: '無烘衣機' },
        elevator: { status: null, label: '未顯示電梯（獨棟房屋）' },
        parking: { status: true, label: '免費停車（須事前預約）' },
        luggage: { status: true, label: '可寄放行李（入住前/退房後）' },
        selfCheckIn: { status: false, label: '非自助入住（房東迎接）' },
        ac: { status: true, label: '空調＋暖氣＋風扇' }
      },
      highlights: [
        '地點極佳！步行 5 分即達唐津城、大手口商業街與便利商店，晚上散步或吃呼子烏賊不必再開車',
        '具備 Wi-Fi 與洗衣機（嬉野華翠苑沒有洗衣機，可在唐津這晚洗衣服！）',
        '可寄放行李、提供免費停車（須事前向房東預約車位）、退房時間較晚（11:00）'
      ],
      cautions: [
        '為獨棟房屋中的獨立房間，衛浴需與其他住客共用（與 #2 價差僅 $7 TWD）',
        '停車位雖然免費但照片註明「須事前預約」，訂房後務必聯繫房東保留車位',
        '非自助入住，房東迎接至 22:00'
      ]
    },

    {
      id: 'karatsu-2',
      stageId: 'karatsu',
      code: '唐津 #2',
      name: '松原海岸民宿 PINE GROVE SEASIDE GUEST HOUSE（2LDK 整套獨棟・近唐津城）',
      shortName: '松原海岸 2LDK 整棟包場',
      platform: 'Airbnb',
      propertyType: '整套獨棟房屋出租（獨立衛浴・兩層樓）',
      host: 'Hiroyuki（超讚房東・會說中文/英文/日文）',
      registration: 'M410057978',
      originalUrl: 'https://www.airbnb.com.tw/rooms/1562959814622831662?check_in=2027-04-23&check_out=2027-04-24&guests=2&adults=2&s=67&unique_share_id=e516abad-8352-43a1-a520-dfed8b1b2c6a',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/1562959814622831662?check_in=2027-04-23&check_out=2027-04-24&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1562959814622831662/original/74750ce9-db0d-4f23-a829-6108c87678de.png?im_w=720',
      rating: 4.71,
      reviewCount: 21,

      scores: {
        price: 8.0,
        transit: 7.2,
        facilities: 6.4,
        reviews: 8.3,
        total: 7.5,
        summary: '同價位能 2LDK 整棟包場＋中文房東＋寬敞停車；但無 Wi-Fi 與無洗衣機是硬傷。'
      },

      availabilityStatus: 'available_1n',
      availabilityLabel: '4/23–24（1 晚）可預訂',
      singleNightQueryDate: '2027/04/23–04/24',
      singleNightPriceTwd: 3274,
      stayNights: 1,
      actualStayDate: '2027/04/23–04/24（1 晚）',
      actualTotalTwd: 3274,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '頁面顯示 $3,274 TWD / 1 晚（另提示可領取「度假即享 $640 TWD 優惠」）。',
      localTaxNote: '頁面未顯示額外現地稅金。',

      area: '佐賀縣唐津市（西之松原海岸／近和多田站）',
      lat: 33.4506,
      lng: 129.986,
      coordSource: 'Airbnb Google Map 標記座標',
      transitSummary: [
        { target: '自駕免費停車', detail: '建築物內免費停車（評論提及停車場寬敞）', mode: 'car' },
        { target: '唐津市區／唐津城', detail: '位於唐津灣東側松原海岸，自駕開車至市中心約 5–8 分鐘', mode: 'car' },
        { target: 'JR 和多田站', detail: '靠近和多田站（房東亦提供車站/巴士站免費接駁）', mode: 'train' }
      ],

      capacity: '最多 5 位旅客',
      roomConfig: '2 間臥室（1 雙人床 + 3 日式床墊）｜獨立衛浴',
      checkIn: '15:00 – 22:00（房東迎接）',
      checkOut: '11:00',
      checkInRules: {
        window: '15:00 – 22:00',
        checkOut: '11:00',
        method: '非自助入住（房東 Hiroyuki 親自迎接，可中文溝通，須於 22:00 前抵達）',
        notes: '未顯示寄放行李服務｜提供免費停車與車站／巴士站免費接駁（需事前聯繫房東協調）。'
      },
      cancellation: '2027/04/18 前可免費取消；之後不可退款',

      facilities: {
        privateBath: { status: true, label: '整棟獨立浴室＆衛生間' },
        bathtub: { status: true, label: '有浴缸＋戶外淋浴' },
        wifi: { status: false, label: '⚠️ 無提供 Wi-Fi' },
        kitchen: { status: true, label: '完整廚房（電磁爐/微波爐/烤盤）' },
        washer: { status: false, label: '⚠️ 無洗衣機（附近有自助洗衣）' },
        dryer: { status: false, label: '無烘衣機' },
        elevator: { status: null, label: '兩層樓獨棟（1F 起居／2F 就寢）' },
        parking: { status: true, label: '免費寬敞停車位' },
        luggage: { status: null, label: '寄放行李未顯示' },
        selfCheckIn: { status: false, label: '非自助入住（房東迎接）' },
        ac: { status: true, label: '空調＋吊扇' }
      },
      highlights: [
        '同價位（$3,274 TWD）即可「2LDK 整棟包場」，兩位旅客各有獨立臥室且完全享有獨立衛浴與寬敞客廳',
        '房東會說中文、英文、日文，溝通無障礙；且配有寬敞免費停車位與一氧化碳警報器',
        '毗鄰西之松原海灘，一早看海風景極佳'
      ],
      cautions: [
        '⚠️ 設施彈窗明確標註「無提供 Wi-Fi」與「無洗衣機／烘衣機」（需仰賴手機漫遊／eSIM，洗衣服需找附近自助洗衣店）',
        '距離唐津站與晚上居酒屋街較唐津 #1 遠（自駕方便，但若想喝酒不開車需搭計程車或步行較遠）',
        '1 樓客廳、2 樓睡覺，搬大行李上樓需考量'
      ]
    },

    // ==================== 全新 5 間福岡 4/24–4/26 實測房源 ====================
    {
      id: 'fukuoka-1',
      stageId: 'fukuoka',
      code: '福岡 #1',
      name: 'Ai 先生的公寓（選定房型：日式公寓 1K 15㎡）',
      shortName: '早良藤崎 Ai 日式公寓（15㎡）',
      platform: 'Airbnb',
      propertyType: '多房型兩層樓公寓（1K 整套空間，2 間中僅此間可訂）',
      host: 'Ai（2 年待客經驗，搭檔 Sakura）',
      registration: 'M400045054',
      originalUrl: 'https://www.airbnb.com.tw/properties/1715245556689858517?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2&anchor_room_id=1315081223130824670&s=67&unique_share_id=23b8e31a-c7c9-4989-b1c3-15e9e8da4644',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/1315081223130824670?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1315081223130824670/original/8e918804-5e1b-4d34-8be4-a34215ee2e8d.jpeg?im_w=480',
      rating: 4.51,
      reviewCount: 76,

      scores: {
        price: 8.0,
        transit: 7.3,
        facilities: 5.8,
        reviews: 5.2,
        total: 6.6,
        summary: '4/24–26 雖可訂且分床睡，但有 Airbnb 倒數 10% 警示、15㎡ 極小且住客反映行李難放。'
      },

      availabilityStatus: 'available_2n',
      availabilityLabel: '4/24–26 連住兩晚可訂',
      singleNightQueryDate: '2027/04/24–04/26 均價',
      singleNightPriceTwd: 2302,
      stayNights: 2,
      actualStayDate: '2027/04/24–04/26（2 晚）',
      actualTotalTwd: 4604,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '2 晚實測總價 $4,604 TWD（原價 $5,012.53 － 早鳥折扣 $409.18），已含所有費用。',
      localTaxNote: '頁面未顯示是否另收福岡市住宿稅（建議預留 ¥200/人/晚）。',

      area: '福岡市早良區（近地鐵藤崎站）',
      lat: 33.577675,
      lng: 130.350754,
      coordSource: 'Airbnb Google Map 連結座標',
      transitSummary: [
        { target: '地鐵 藤崎站（機場線）', detail: '步行約 8 分鐘；搭機場線直達天神約 10 分、博多約 15 分、福岡機場約 21 分', mode: 'train' },
        { target: '福岡太陽宮（Roselia）', detail: '地鐵至天神轉西鐵公車，或至吳服町站步行，全程約 30–35 分鐘', mode: 'bus' },
        { target: 'Day 7 往福岡機場', detail: '藤崎站地鐵機場線一線直達福岡機場站（約 21 分）', mode: 'train' }
      ],

      capacity: '最多 2 位旅客',
      roomConfig: '1K（15㎡）｜2 張單人床｜1 間獨立衛浴',
      checkIn: '16:00（無法提前入住）',
      checkOut: '10:00（無法延遲退房）',
      checkInRules: {
        window: '16:00 起（無提供提前入住）',
        checkOut: '10:00（無提供延遲退房）',
        method: '無人看管設施（頁面未詳列具體開門／鑰匙領取方式，須訂房後向房東確認）',
        notes: '⚠️ 明確不可提前放行李或延後退房，且住客評價反映規定大行李無法入房，需多加確認。'
      },
      cancellation: '2027/04/19 前免費取消；4/24 前可拿回部分退款',

      facilities: {
        privateBath: { status: true, label: '房內獨立衛浴' },
        bathtub: { status: true, label: '有浴缸' },
        wifi: { status: true, label: '有免費 Wi-Fi' },
        kitchen: { status: true, label: '有廚房（含電鍋/微波爐/爐具）' },
        washer: { status: 'mini', label: '洗衣機安裝在室外' },
        dryer: { status: false, label: '無烘乾機' },
        elevator: { status: null, label: '電梯未顯示（兩層樓公寓）' },
        parking: { status: null, label: '未顯示停車位' },
        luggage: { status: false, label: '不可提前入住・評價提及行李難放' },
        selfCheckIn: { status: null, label: '自助入住未明確顯示（無人看管）' },
        ac: { status: true, label: '空調＋暖氣' }
      },
      highlights: [
        '2 張單人床可各自獨立睡眠，且地鐵機場線藤崎站直達天神、博多與福岡機場免轉車',
        '含早鳥折扣後兩晚 $4,604 TWD，含獨立衛浴浴缸與完整廚房設備'
      ],
      cautions: [
        '⚠️ Airbnb 明確警示：「根據評分、評價與可靠性分析，此房源排名倒數 10%」（4.51 分）',
        '⚠️ 空間僅 15㎡！住客評價反映「兩個大行李可能略顯狹小，且規定行李無法進入房間」，且無法提前放行李或延後退房（10:00 退房較早）',
        '洗衣機安裝於室外且無烘衣機'
      ]
    },

    {
      id: 'fukuoka-2',
      stageId: 'fukuoka',
      code: '福岡 #2',
      name: 'F303 靠近地鐵藤崎站（前往福岡 PayPay 巨蛋很方便）',
      shortName: '藤崎站 F303 高分套房（4.90分）',
      platform: 'Airbnb',
      propertyType: '整套出租套房公寓（3F）',
      host: 'Masaru（超讚房東・10 年待客經驗）',
      registration: '福早保環第513002号',
      originalUrl: 'https://www.airbnb.com.tw/rooms/1117654429149438023?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2&s=67&unique_share_id=4f1ed53a-1f65-4bd0-bc5c-af1ec8ece1d3',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/1117654429149438023?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1117654429149438023/original/094e425f-5157-4a11-b020-95b076508b16.jpeg?im_w=720',
      rating: 4.9,
      reviewCount: 82,

      scores: {
        price: 7.6,
        transit: 7.5,
        facilities: 7.6,
        reviews: 9.4,
        total: 8.0,
        summary: '五間福岡口碑第一（4.90 分旅客精選）、12:00 退房＋93Mbps 網路；價格最高且房東提醒 2 人略擠。'
      },

      availabilityStatus: 'available_2n',
      availabilityLabel: '4/24–26 連住兩晚可訂',
      singleNightQueryDate: '2027/04/24–04/26 均價',
      singleNightPriceTwd: 2428,
      stayNights: 2,
      actualStayDate: '2027/04/24–04/26（2 晚）',
      actualTotalTwd: 4855,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '2 晚實測總價 $4,855 TWD（原價 $5,120.34 － 早鳥折扣 $265.36），已含所有費用。',
      localTaxNote: '頁面未顯示額外現地稅金。',

      area: '福岡市早良區（靠近地鐵藤崎站）',
      lat: 33.5775,
      lng: 130.3469,
      coordSource: 'Airbnb Google Map 連結＆JSON-LD 座標',
      transitSummary: [
        { target: '地鐵 藤崎站（機場線）', detail: '鄰近藤崎站（直線約 450m），直達天神約 10 分、博多約 15 分', mode: 'train' },
        { target: '福岡太陽宮（Roselia）', detail: '機場線至天神轉公車，或至吳服町步行，全程約 30–35 分鐘', mode: 'bus' },
        { target: 'Day 7 往福岡機場', detail: '機場線直達福岡機場站約 21 分，退房至 12:00 時間從容', mode: 'train' }
      ],

      capacity: '最多 2 位旅客',
      roomConfig: '套房公寓｜2 張日式床墊＋地板床墊（無床架）｜1 間獨立衛浴',
      checkIn: '16:00（密碼／鍵盤鎖自助入住）',
      checkOut: '12:00（超晚退房）',
      checkInRules: {
        window: '16:00 起',
        checkOut: '12:00（可睡到中午超晚退房！）',
        method: '密碼／鍵盤鎖自助入住',
        notes: '⚠️ 規定最遲須於「入住前一天」主動提供代表人資訊與所有房客證件／護照影本｜未標示可寄放行李｜免費取消期限僅至 3/25。'
      },
      cancellation: '2027/03/25 前免費取消（4/17 前部分退款）— 免費取消期限較早！',

      facilities: {
        privateBath: { status: true, label: '房內獨立衛浴' },
        bathtub: { status: true, label: '有浴缸' },
        wifi: { status: true, label: '高速 Wi-Fi (93 Mbps)' },
        kitchen: { status: true, label: '廚房（瓦斯爐/電鍋/微波爐，無調味料）' },
        washer: { status: true, label: '有洗衣機' },
        dryer: { status: false, label: '無烘乾機' },
        elevator: { status: null, label: '電梯未顯示（房號 F303）' },
        parking: { status: 'paid', label: '周圍有室外收費停車場' },
        luggage: { status: null, label: '寄放行李未顯示' },
        selfCheckIn: { status: true, label: '密碼鎖自助入住（前一天須傳證件）' },
        ac: { status: true, label: '空調＋暖氣＋陽台' }
      },
      highlights: [
        '五間福岡候補評價最高！高達 4.90 分（82 則，「旅客精選」），10 年超讚房東 Masaru 品質穩定',
        '退房時間到中午 12:00、高速 93 Mbps Wi-Fi、密碼鎖自助入住、具陽台與生活必需品',
        '地鐵機場線直達博多與福岡機場，去機場不必轉線'
      ],
      cautions: [
        '房東主動註記「對於 2 人入住來說可能會有點擁擠」，且為無床架的地板床墊',
        '免費取消期限僅至 2027/03/25（比其他間早一個月），且前一天須回傳護照影本',
        '位於 3 樓未顯示電梯，兩晚總價 $4,855 為福岡 5 間中最高'
      ]
    },

    {
      id: 'fukuoka-3',
      stageId: 'fukuoka',
      code: '福岡 #3',
      name: '距西鐵井尻站步行 4 分鐘／36㎡ 一室一客廳／最多 5 人',
      shortName: '南區井尻 36㎡ 一室一廳（1.5衛浴）',
      platform: 'Airbnb',
      propertyType: '住宅區 2F 整套一室一廳（36㎡・1.5 間衛浴）',
      host: 'Hitomi（2 年待客經驗）',
      registration: '福南保環第713008号',
      originalUrl: 'https://www.airbnb.com.tw/rooms/1425805609173375305?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2&s=67&unique_share_id=562b45cb-6a11-41f1-a786-c9682d86d11e',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/1425805609173375305?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1425805609173375305/original/ada9d43c-00a7-40e3-8ea2-9e25772db2a2.jpeg?im_w=720',
      rating: 4.74,
      reviewCount: 68,

      scores: {
        price: 8.5,
        transit: 7.6,
        facilities: 7.7,
        reviews: 8.2,
        total: 8.0,
        summary: '36㎡ 空間最大＋1.5 衛浴＋4 分到西鐵井尻站；須留意鐵道沿線列車聲與 2F 搬行李。'
      },

      availabilityStatus: 'available_2n',
      availabilityLabel: '4/24–26 連住兩晚可訂',
      singleNightQueryDate: '2027/04/24–04/26 均價',
      singleNightPriceTwd: 2151,
      stayNights: 2,
      actualStayDate: '2027/04/24–04/26（2 晚）',
      actualTotalTwd: 4301,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '2 晚實測總價 $4,301 TWD（原價 $4,520.30 － 早鳥折扣 $220.15），已含所有費用。',
      localTaxNote: '⚠️ 房源介紹明載依福岡市條例另收住宿稅（每人每晚 ¥200）。',

      area: '福岡市南區（近西鐵井尻站＆站前商店街）',
      lat: 33.55407,
      lng: 130.44271,
      coordSource: 'Airbnb JSON-LD 座標',
      transitSummary: [
        { target: '西鐵 井尻站', detail: '步行約 4 分鐘（旁有商店街）；西鐵約 15 分到天神、藥院轉七隈線約 20 分到博多', mode: 'train' },
        { target: '福岡太陽宮（Roselia）', detail: '西鐵至天神轉公車，或搭巴士往博多轉乘，全程約 30–35 分鐘', mode: 'bus' },
        { target: 'Day 7 往福岡機場', detail: '房源說明提及計程車至福岡機場約 20 分鐘（或電車轉線）', mode: 'car' }
      ],

      capacity: '最多 5 位旅客',
      roomConfig: '36㎡｜1 臥室（特大雙人床+沙發床）+ 客廳沙發床｜1.5 間衛浴',
      checkIn: '15:00（密碼鑰匙盒自助入住，須傳證件）',
      checkOut: '11:00',
      checkInRules: {
        window: '15:00 起（較早可入住）',
        checkOut: '11:00',
        method: '密碼鑰匙盒自助入住',
        notes: '⚠️ 預訂後須提交所有住客證件／護照與照片｜洗衣機限 07:00–21:00 使用｜須留意夜間隔音與 05:25–23:45 列車聲｜現地另收住宿稅 ¥200/人/晚。'
      },
      cancellation: '2027/04/23 前免費取消（非常寬鬆！）',

      facilities: {
        privateBath: { status: true, label: '1.5 間衛浴＋免治馬桶' },
        bathtub: { status: true, label: '有浴缸' },
        wifi: { status: true, label: '有免費 Wi-Fi（含工作桌）' },
        kitchen: { status: 'mini', label: '小廚房（迷你冰箱/微波爐，無完整廚房）' },
        washer: { status: true, label: '有洗衣機（限 07:00–21:00 使用）' },
        dryer: { status: false, label: '無烘乾機（步行 1 分有投幣洗衣）' },
        elevator: { status: null, label: '2 樓無電梯（說明提醒搬行李留意）' },
        parking: { status: null, label: '未顯示停車位' },
        luggage: { status: null, label: '寄放行李未顯示' },
        selfCheckIn: { status: true, label: '密碼鑰匙盒自助入住' },
        ac: { status: true, label: '空調＋暖氣＋除濕機' }
      },
      highlights: [
        '36㎡ 一室一客廳＋1.5 間衛浴＋免治馬桶，五間福岡裡空間最寬敞舒適！',
        '步行 4 分鐘到井尻站與商店街，兩晚 $4,301 TWD 且 4/23 前都可免費取消（彈性最大）',
        '提供除濕機、15:00 即可入住、11:00 退房'
      ],
      cautions: [
        '⚠️ 房源位於鐵道沿線，05:25–23:45 有列車聲與振動（房東提供耳塞）且木造／一般隔音須放輕腳步',
        '標示無電視、無完整廚房（僅迷你冰箱與微波爐）、且「未提供的設備」列出不含生活必需品',
        '位於 2 樓搬行李需注意；洗衣機僅限 07:00–21:00 使用，現場另收住宿稅 ¥200/人/晚'
      ]
    },

    {
      id: 'fukuoka-4',
      stageId: 'fukuoka',
      code: '福岡 #4',
      name: 'W305 JR 笹原站或西鐵井尻站 W 交通（套房公寓）',
      shortName: '春日笹原 W305 高CP套房（4.80分）',
      platform: 'Airbnb',
      propertyType: '整套出租套房公寓（3F）',
      host: 'Masaru（超讚房東・10 年待客經驗）',
      registration: '29筑保第2399号-6',
      originalUrl: 'https://www.airbnb.com.tw/rooms/19838575?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2&s=67&unique_share_id=793f1e4c-1071-4d5c-a5c5-fe83460694b8',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/19838575?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2',
      photoUrl: '',
      rating: 4.8,
      reviewCount: 287,

      scores: {
        price: 9.4,
        transit: 7.4,
        facilities: 7.6,
        reviews: 9.1,
        total: 8.4,
        summary: '總評分冠軍！兩晚僅 $3,705 最省、287 則 4.80 分旅客精選，JR 7分直達博多且 12:00 退房。'
      },

      availabilityStatus: 'available_2n',
      availabilityLabel: '4/24–26 連住兩晚可訂',
      singleNightQueryDate: '2027/04/24–04/26 均價',
      singleNightPriceTwd: 1853,
      stayNights: 2,
      actualStayDate: '2027/04/24–04/26（2 晚）',
      actualTotalTwd: 3705,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '五間福岡最省！2 晚實測總價 $3,705 TWD（原價 $3,993.04 － 早鳥折扣 $288.89），已含所有費用。',
      localTaxNote: '頁面未顯示額外現地稅金（位於春日市 Kasuga）。',

      area: '福岡縣春日市（JR 笹原站／西鐵井尻站雙站步程 10 分）',
      lat: 33.5475,
      lng: 130.448,
      coordSource: 'Airbnb JSON-LD 座標',
      transitSummary: [
        { target: 'JR 笹原站／西鐵 井尻站', detail: '皆步行約 10 分鐘；JR 笹原站搭車 7–8 分直達 JR 博多站', mode: 'train' },
        { target: '福岡太陽宮（Roselia）', detail: 'JR 至博多站（8分）轉博多口西鐵公車（15分），連步行總計約 35–40 分', mode: 'bus' },
        { target: '周邊機能', detail: '步行圈有 24H 超商、Gusto、麥當勞、MK 餐廳與超市', mode: 'walk' }
      ],

      capacity: '最多 3 位旅客',
      roomConfig: '套房公寓｜3 張日式床墊（無床架）｜1 間獨立衛浴',
      checkIn: '16:00（鍵盤密碼鎖自助入住，前一天須傳證件）',
      checkOut: '12:00（超晚退房）',
      checkInRules: {
        window: '16:00 起',
        checkOut: '12:00（可睡到中午超晚退房！）',
        method: '鍵盤密碼鎖自助入住',
        notes: '⚠️ 最遲須於「入住前一天」提交代表人資料及所有住客護照或駕照影本｜未標示可寄放行李｜免費取消期限僅至 3/25。'
      },
      cancellation: '2027/03/25 前免費取消（4/17 前部分退款）— 免費取消期限較早！',

      facilities: {
        privateBath: { status: true, label: '房內獨立衛浴' },
        bathtub: { status: true, label: '有浴缸' },
        wifi: { status: true, label: '有免費 Wi-Fi（含工作桌）' },
        kitchen: { status: true, label: '有廚房（爐具/微波爐/冰箱/餐具）' },
        washer: { status: true, label: '免費房內洗衣機' },
        dryer: { status: false, label: '無烘乾機' },
        elevator: { status: null, label: '電梯未顯示（房號 W305）' },
        parking: { status: 'paid', label: '建築物外有收費停車位' },
        luggage: { status: null, label: '寄放行李未顯示' },
        selfCheckIn: { status: true, label: '鍵盤密碼鎖自助入住' },
        ac: { status: true, label: '分體式空調＋暖氣＋陽台' }
      },
      highlights: [
        '五間福岡價格最省（兩晚僅 $3,705 TWD，每人每晚不到 $930）且評價極穩（4.80 分、287 則、「旅客精選」）',
        '房內免費洗衣機＋廚房＋浴缸＋電視＋陽台＋12:00 退房，生活機能豐富（超商超市就在附近）',
        '可選搭 JR 笹原站 7–8 分直達博多站，或走西鐵井尻站去天神，雙線交通彈性大'
      ],
      cautions: [
        '距離市區（博多／太陽宮）最南側，去太陽宮需 JR+公車轉乘，回程步行 10 分鐘較累',
        '頁面有「可能會有噪音」安全提示，且 3 張日式床墊無床架、3 樓未標示電梯',
        '免費取消期限僅至 2027/03/25；前一天須提交住客護照或駕照影本'
      ]
    },

    {
      id: 'fukuoka-5',
      stageId: 'fukuoka',
      code: '福岡 #5',
      name: 'Kazuhiko 的公寓 2（對應房型：102 家庭公寓）',
      shortName: '草丘唐人町 102 公寓（可寄放行李）',
      platform: 'Airbnb',
      propertyType: '多房型舊式公寓（102 為 1F 家庭公寓，共有 3 間可選）',
      host: 'かずひこ（Chihiro，13 年待客經驗）',
      registration: '福中保環第613026号',
      originalUrl: 'https://www.airbnb.com.tw/properties/1715237454883440536?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2&anchor_room_id=964759270816150952&s=67&unique_share_id=f864c3d7-55bc-41ac-9fbe-8499958eb525',
      actualCheckUrl: 'https://www.airbnb.com.tw/rooms/964759270816150952?check_in=2027-04-24&check_out=2027-04-26&guests=2&adults=2',
      photoUrl: 'https://a0.muscache.com/im/pictures/4c886c16-2925-46e3-8406-3ebc49003788.jpg?im_w=480',
      rating: 4.73,
      reviewCount: 279,

      scores: {
        price: 7.7,
        transit: 8.1,
        facilities: 7.4,
        reviews: 8.4,
        total: 7.9,
        summary: '五間中位置最靠近市心（唐人町站、直達機場 17 分）、可寄放行李與 279 則旅客精選；但為舊式公寓無免治馬桶。'
      },

      availabilityStatus: 'available_2n',
      availabilityLabel: '4/24–26 連住兩晚可訂',
      singleNightQueryDate: '2027/04/24–04/26 均價',
      singleNightPriceTwd: 2349,
      stayNights: 2,
      actualStayDate: '2027/04/24–04/26（2 晚）',
      actualTotalTwd: 4698,
      actualTotalIsEstimated: false,
      nativeCurrency: 'TWD',
      priceNote: '2 晚實測總價 $4,698 TWD（2 晚 × $2,348.74 TWD），已含所有費用（201/202 房型價格可能不同）。',
      localTaxNote: '⚠️ 《房屋守則》明載退房前須另以現金支付每人每晚 ¥200 住宿稅。',

      area: '福岡市中央區草丘（近地鐵唐人町站／PayPay 巨蛋）',
      lat: 33.595547,
      lng: 130.370193,
      coordSource: 'Airbnb Google Map 連結座標',
      transitSummary: [
        { target: '地鐵 唐人町站（機場線）', detail: '靠近唐人町站；直達天神僅 5 分、博多 11 分、福岡機場 17 分', mode: 'train' },
        { target: '福岡太陽宮（Roselia）', detail: '地鐵至天神（5分）轉西鐵公車（10分），或搭都市高速巴士，總計約 25–30 分', mode: 'bus' },
        { target: '周邊地標', detail: '近 PayPay 巨蛋、MARK IS 購物中心、大濠公園與唐人町商店街', mode: 'walk' }
      ],

      capacity: '最多 2 位旅客（102 家庭公寓）',
      roomConfig: '2 張傳統單人床 + 1 張日式床墊｜1 間獨立衛浴',
      checkIn: '15:00 – 22:00（密碼鑰匙盒自助入住，入住後須傳護照照）',
      checkOut: '11:00',
      checkInRules: {
        window: '15:00 – 22:00',
        checkOut: '11:00',
        method: '密碼鑰匙盒自助入住（入住後須傳送所有房客護照相片）',
        notes: '提供入住前／退房後寄放行李｜⚠️ 退房前須另以「現金」支付住宿稅 ¥200/人/晚｜注意同時開多台家電易跳電、熱水開關及垃圾分類。'
      },
      cancellation: '2027/04/19 前免費取消（4/24 前可拿回部分退款）',

      facilities: {
        privateBath: { status: true, label: '房內獨立衛浴（無免治馬桶）' },
        bathtub: { status: true, label: '有浴缸' },
        wifi: { status: true, label: 'Wi-Fi＋有線網路' },
        kitchen: { status: true, label: '完整廚房（電磁爐/電鍋/烤麵包機）' },
        washer: { status: true, label: '免費房內洗衣機（附近有自助洗衣）' },
        dryer: { status: null, label: '烘乾機未顯示' },
        elevator: { status: null, label: '102 應位於 1F（舊式公寓無電梯）' },
        parking: { status: 'paid', label: '周圍有室外收費停車場' },
        luggage: { status: true, label: '可寄放行李（入住前/退房後）' },
        selfCheckIn: { status: true, label: '密碼鑰匙盒自助入住' },
        ac: { status: true, label: '空調＋暖氣＋電視' }
      },
      highlights: [
        '福岡 5 間裡離市中心（天神 5 分／博多 11 分）最近！且明確提供「可寄放行李」與密碼盒自助入住',
        '13 年資深房東、279 則評價（4.73 分，「旅客精選」），2 張單人床分床睡且 102 房應不須爬高樓',
        '15:00 入住／11:00 退房、附近有 MARK IS 大商場與商店街可補貨'
      ],
      cautions: [
        '屬舊式公寓，近期評價提到「房間有一點霉味」及「馬桶無免治沖洗功能」，且頁面有噪音提示',
        '守則提醒同時使用多台高耗電家電容易跳電、熱水須留意牆面開關及垃圾分類規定',
        '退房前須另以「現金」支付住宿稅 ¥200/人/晚'
      ]
    }
  ]
};
