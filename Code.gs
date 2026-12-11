/**
 * 佐賀 × 福岡 7天6夜住宿討論小本本 — Google 試算表雙向同步腳本
 * 部署方式：Google 試算表 → 擴充功能 → Apps Script → 貼上此程式碼 → 部署為「網頁應用程式」
 * 執行身分：我 ｜ 誰可以存取：所有人
 */

var SHEET_STAYS = '住宿討論總表';
var SHEET_STAGES = '行程最終決定';

function escapeSheetFormula_(val) {
  var s = val == null ? '' : String(val);
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function voteToText_(v) {
  if (v === 'like') return '❤️ 想選';
  if (v === 'maybe') return '👍 備案';
  if (v === 'skip') return '❌ 跳過';
  return '尚未表態';
}

function textToVote_(txt) {
  var s = String(txt || '');
  if (s.indexOf('想選') !== -1 || s === 'like') return 'like';
  if (s.indexOf('備案') !== -1 || s === 'maybe') return 'maybe';
  if (s.indexOf('跳過') !== -1 || s === 'skip') return 'skip';
  return null;
}

function formatTs_(ts) {
  var n = Number(ts) || 0;
  if (!n) return '';
  return Utilities.formatDate(new Date(n), 'Asia/Taipei', 'yyyy/MM/dd HH:mm:ss');
}

function ensureSheets_(ss) {
  var staysSheet = ss.getSheetByName(SHEET_STAYS);
  if (!staysSheet) {
    staysSheet = ss.insertSheet(SHEET_STAYS);
  }
  if (staysSheet.getLastRow() === 0) {
    staysSheet.appendRow([
      '住宿ID', '城市天數', '代號', '住宿名稱', '實住總價(TWD)',
      '綜合評分(0-10)', '旅伴A投票', '旅伴B投票', '最終決定', '討論備註',
      '原訂房網址', 'A_ts', 'B_ts', 'note_ts'
    ]);
    staysSheet.setFrozenRows(1);
    staysSheet.getRange(1, 1, 1, 14).setBackground('#F6D27A').setFontWeight('bold');
    staysSheet.hideColumns(12, 3); // 隱藏時間戳記欄位，保持版面乾淨
  }

  var stagesSheet = ss.getSheetByName(SHEET_STAGES);
  if (!stagesSheet) {
    stagesSheet = ss.insertSheet(SHEET_STAGES);
  }
  if (stagesSheet.getLastRow() === 0) {
    stagesSheet.appendRow([
      '分段ID', '城市天數', '已選住宿ID', '已選住宿名稱', '預估費用(TWD)', '更新時間', 'stage_ts'
    ]);
    stagesSheet.setFrozenRows(1);
    stagesSheet.getRange(1, 1, 1, 7).setBackground('#A8D3E6').setFontWeight('bold');
    stagesSheet.hideColumns(7, 1);
  }

  return { staysSheet: staysSheet, stagesSheet: stagesSheet };
}

function readExistingState_(staysSheet, stagesSheet) {
  var stays = {};
  var staysMeta = {};
  var stayRows = staysSheet.getDataRange().getValues();
  for (var i = 1; i < stayRows.length; i++) {
    var row = stayRows[i];
    var id = String(row[0] || '').trim();
    if (!id) continue;
    stays[id] = {
      A: textToVote_(row[6]),
      A_ts: Number(row[11]) || 0,
      B: textToVote_(row[7]),
      B_ts: Number(row[12]) || 0,
      note: String(row[9] || ''),
      note_ts: Number(row[13]) || 0
    };
    staysMeta[id] = {
      stageLabel: String(row[1] || ''),
      code: String(row[2] || ''),
      name: String(row[3] || ''),
      totalTwd: Number(row[4]) || 0,
      score: Number(row[5]) || 0,
      url: String(row[10] || '')
    };
  }

  var stages = {};
  var stageMeta = {};
  var stageRows = stagesSheet.getDataRange().getValues();
  for (var j = 1; j < stageRows.length; j++) {
    var srow = stageRows[j];
    var sid = String(srow[0] || '').trim();
    if (!sid) continue;
    stages[sid] = {
      stayId: String(srow[2] || '').trim() || null,
      ts: Number(srow[6]) || 0
    };
    stageMeta[sid] = {
      label: String(srow[1] || '')
    };
  }

  return { stays: stays, staysMeta: staysMeta, stages: stages, stageMeta: stageMeta };
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheets = ensureSheets_(ss);
    var data = readExistingState_(sheets.staysSheet, sheets.stagesSheet);
    return jsonOut_({
      ok: true,
      serverTime: Date.now(),
      stays: data.stays,
      stages: data.stages
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheets = ensureSheets_(ss);
    var existing = readExistingState_(sheets.staysSheet, sheets.stagesSheet);

    var incomingStays = payload.stays || {};
    var incomingStages = payload.stages || {};
    var catalog = payload.catalog || {};
    var catStays = catalog.stays || [];
    var catStages = catalog.stages || [];

    // 1. 逐欄位以最新時間戳合併分段最終決定
    var mergedStages = {};
    var stageOrder = [];
    catStages.forEach(function (st) {
      stageOrder.push(st.id);
      existing.stageMeta[st.id] = { label: st.label };
    });
    Object.keys(existing.stages).forEach(function (sid) {
      if (stageOrder.indexOf(sid) === -1) stageOrder.push(sid);
    });
    Object.keys(incomingStages).forEach(function (sid) {
      if (stageOrder.indexOf(sid) === -1) stageOrder.push(sid);
    });

    stageOrder.forEach(function (sid) {
      var cur = existing.stages[sid] || { stayId: null, ts: 0 };
      var inc = incomingStages[sid] || { stayId: null, ts: 0 };
      if ((Number(inc.ts) || 0) > (Number(cur.ts) || 0)) {
        mergedStages[sid] = { stayId: inc.stayId || null, ts: Number(inc.ts) || 0 };
      } else {
        mergedStages[sid] = cur;
      }
    });

    // 2. 逐欄位合併各住宿之 A 投票、B 投票與備註
    var mergedStays = {};
    var stayOrder = [];
    var stayLookup = {};
    catStays.forEach(function (s) {
      stayOrder.push(s.id);
      stayLookup[s.id] = s;
      existing.staysMeta[s.id] = {
        stageLabel: s.stageLabel,
        code: s.code,
        name: s.name,
        totalTwd: s.totalTwd,
        score: s.score,
        url: s.url
      };
    });
    Object.keys(existing.stays).forEach(function (id) {
      if (stayOrder.indexOf(id) === -1) stayOrder.push(id);
    });
    Object.keys(incomingStays).forEach(function (id) {
      if (stayOrder.indexOf(id) === -1) stayOrder.push(id);
    });

    stayOrder.forEach(function (id) {
      var cur = existing.stays[id] || { A: null, A_ts: 0, B: null, B_ts: 0, note: '', note_ts: 0 };
      var inc = incomingStays[id] || { A: null, A_ts: 0, B: null, B_ts: 0, note: '', note_ts: 0 };

      var useIncA = (Number(inc.A_ts) || 0) > (Number(cur.A_ts) || 0);
      var useIncB = (Number(inc.B_ts) || 0) > (Number(cur.B_ts) || 0);
      var useIncN = (Number(inc.note_ts) || 0) > (Number(cur.note_ts) || 0);

      mergedStays[id] = {
        A: useIncA ? (inc.A || null) : cur.A,
        A_ts: useIncA ? (Number(inc.A_ts) || 0) : cur.A_ts,
        B: useIncB ? (inc.B || null) : cur.B,
        B_ts: useIncB ? (Number(inc.B_ts) || 0) : cur.B_ts,
        note: useIncN ? String(inc.note || '') : cur.note,
        note_ts: useIncN ? (Number(inc.note_ts) || 0) : cur.note_ts
      };
    });

    // 整理目前被選為最終決定的 stayId 集合
    var chosenSet = {};
    Object.keys(mergedStages).forEach(function (sid) {
      if (mergedStages[sid] && mergedStages[sid].stayId) {
        chosenSet[mergedStages[sid].stayId] = true;
      }
    });

    // 3. 回寫 Tab 1: 住宿討論總表
    var stayTableRows = [
      [
        '住宿ID', '城市天數', '代號', '住宿名稱', '實住總價(TWD)',
        '綜合評分(0-10)', '旅伴A投票', '旅伴B投票', '最終決定', '討論備註',
        '原訂房網址', 'A_ts', 'B_ts', 'note_ts'
      ]
    ];
    stayOrder.forEach(function (id) {
      var meta = existing.staysMeta[id] || {};
      var st = mergedStays[id];
      stayTableRows.push([
        id,
        meta.stageLabel || '',
        meta.code || id,
        meta.name || '',
        meta.totalTwd || 0,
        meta.score || 0,
        voteToText_(st.A),
        voteToText_(st.B),
        chosenSet[id] ? '✅ 已選定' : '',
        escapeSheetFormula_(st.note),
        meta.url || '',
        st.A_ts || 0,
        st.B_ts || 0,
        st.note_ts || 0
      ]);
    });

    sheets.staysSheet.clearContents();
    sheets.staysSheet.getRange(1, 1, stayTableRows.length, 14).setValues(stayTableRows);
    sheets.staysSheet.getRange(1, 1, 1, 14).setBackground('#F6D27A').setFontWeight('bold');
    sheets.staysSheet.setFrozenRows(1);
    sheets.staysSheet.hideColumns(12, 3);

    // 4. 回寫 Tab 2: 行程最終決定
    var stageTableRows = [
      ['分段ID', '城市天數', '已選住宿ID', '已選住宿名稱', '預估費用(TWD)', '最後更新時間', 'stage_ts']
    ];
    stageOrder.forEach(function (sid) {
      var sm = existing.stageMeta[sid] || {};
      var st = mergedStages[sid];
      var chosenMeta = st.stayId ? (existing.staysMeta[st.stayId] || {}) : {};
      stageTableRows.push([
        sid,
        sm.label || sid,
        st.stayId || '',
        chosenMeta.name || (st.stayId || '尚未決定'),
        st.stayId ? (chosenMeta.totalTwd || 0) : 0,
        formatTs_(st.ts),
        st.ts || 0
      ]);
    });

    sheets.stagesSheet.clearContents();
    sheets.stagesSheet.getRange(1, 1, stageTableRows.length, 7).setValues(stageTableRows);
    sheets.stagesSheet.getRange(1, 1, 1, 7).setBackground('#A8D3E6').setFontWeight('bold');
    sheets.stagesSheet.setFrozenRows(1);
    sheets.stagesSheet.hideColumns(7, 1);

    return jsonOut_({
      ok: true,
      serverTime: Date.now(),
      stays: mergedStays,
      stages: mergedStages
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
