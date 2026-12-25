(() => {
  'use strict';

  const STORAGE_KEY = 'loggertrack_my_state_v1';
  const SHEET_CFG_KEY = 'loggertrack_my_sheet_cfg_v1';

  const STATUS_META = {
    rosak: { label: 'Rosak / Gangguan', short: 'Rosak', badge: 'badge-rosak', dot: 'dot-red', color: '#dc2626', priority: 1 },
    diambil: { label: 'Diambil (Servis)', short: 'Diambil', badge: 'badge-diambil', dot: 'dot-amber', color: '#d97706', priority: 2 },
    pembaikan: { label: 'Dalam Pembaikan', short: 'Pembaikan', badge: 'badge-pembaikan', dot: 'dot-blue', color: '#0284c7', priority: 3 },
    normal: { label: 'Normal / Aktif', short: 'Normal', badge: 'badge-normal', dot: 'dot-ok', color: '#059669', priority: 4 },
    selesai: { label: 'Selesai Pembaikan', short: 'Selesai', badge: 'badge-selesai', dot: 'dot-ok', color: '#059669', priority: 5 },
  };

  const RETRIEVAL_LABELS = {
    belum: 'Belum diambil',
    ya: 'Ya — Lengkap',
    sebahagian: 'Sebahagian (ada jurang)',
    gagal: 'Gagal diambil',
  };

  const VERIFIED_LABELS = {
    belum: 'Belum diuji',
    normal: 'Normal & Lengkap',
    pantau: 'Perlu Pemantauan',
    ralat: 'Ralat Masih Berlaku',
  };

  const UNIT_REMOVED_LABELS = {
    kekal: 'Kekal di tapak',
    diambil: 'Ditanggalkan untuk pembaikan',
    diganti: 'Diganti unit sementara',
  };

  const VIEW_META = {
    dashboard: { title: 'Papan Pemuka', subtitle: 'Ringkasan status terkini & keutamaan kerosakan data logger' },
    faults: { title: 'Rekod Kerosakan', subtitle: 'Urus kerosakan, pengambilan data semasa rosak & data setelah pembaikan' },
    loggers: { title: 'Senarai Data Logger', subtitle: 'Status terkini, carian, penapis dan lokasi setiap unit' },
    locations: { title: 'Lokasi & Peta Stesen', subtitle: 'Taburan koordinat GPS & pautan navigasi ke tapak' },
    reports: { title: 'Laporan & Eksport Data', subtitle: 'Muat turun CSV/JSON, sandaran data dan cetakan laporan' },
  };

  function createDemoState() {
    return {
      isDemo: true,
      lastSaved: '2026-12-25T16:15:00+08:00',
      loggers: [
        {
          id: 'DMA-PJ01',
          name: 'Xilog+ — Stesen Sungai Klang',
          category: 'Xilog+',
          serialNo: 'CR1K-88412',
          status: 'rosak',
          location: {
            name: 'WTGH1',
            lat: '3.0147',
            lng: '101.6085',
            accessNotes: 'Pintu pagar berkunci sebelah pondok pam. Hubungi penyelia zon sebelum masuk.',
          },
          lastUpdated: '2026-12-25T10:20',
          records: [
            {
              id: 'REC-1001',
              createdAt: '2026-12-25T10:20',
              status: 'rosak',
              severity: 'Kritikal',
              faultDate: '2026-12-25T08:15',
              faultType: 'Tiada Isyarat / Offline',
              faultDescription: 'Tiada penghantaran data ke pelayan sejak jam 08:15 pagi selepas ribut petir malam tadi. Perlu turun tapak untuk pengambilan data manual & semakan solar.',
              reportedBy: 'Ahmad Faizal',
              locationName: 'Jambatan Puchong Prima, Sg. Klang',
              lat: '3.0147',
              lng: '101.6085',
              retrieved: 'belum',
              retrievalDate: '',
              retrievalBy: '',
              unitRemoved: 'kekal',
              loggerType: 'Xilog+',
              dmaId: 'DMA-PJ01',
              dataFormat: '',
              retrievalLat: '',
              retrievalLng: '',
              retrievalNotes: '',
              postDataVerified: 'belum',
              repairDate: '',
              repairedBy: '',
              repairCost: '',
              repairAction: '',
              partsReplaced: '',
              postDataStartDate: '',
              postReadingValue: '',
              postInterval: '',
              repairNotes: '',
              faultPhotos: [],
              repairPhotos: [],
            },
          ],
        },
        {
          id: 'DMA-KL04',
          name: 'Xilog 4G — Stesen Sg. Gombak',
          category: 'Xilog 4G',
          serialNo: 'OTT-44109',
          status: 'diambil',
          location: {
            name: 'WTGH2',
            lat: '3.1684',
            lng: '101.7012',
            accessNotes: 'Akses melalui laluan pejalan kaki tepi jambatan. Parkir di bahu jalan bertanda.',
          },
          lastUpdated: '2026-12-24T15:40',
          records: [
            {
              id: 'REC-1002',
              createdAt: '2026-12-24T09:05',
              status: 'diambil',
              severity: 'Tinggi',
              faultDate: '2026-12-24T07:30',
              faultType: 'Sensor Rosak / Bacaan Ralat',
              faultDescription: 'Bacaan paras air melompat tidak munasabah (0.00m ke 9.99m berulang kali). Disyaki kelembapan masuk pada sambungan kabel transducer.',
              reportedBy: 'Nurul Huda',
              locationName: 'Stesen Jalan Tun Razak, Sg. Gombak',
              lat: '3.1684',
              lng: '101.7012',
              retrieved: 'ya',
              retrievalDate: '2026-12-24T14:30',
              retrievalBy: 'Mohd Syafiq',
              unitRemoved: 'diganti',
              loggerType: 'Xilog 4G',
              dmaId: 'DMA-KL04',
              dataFormat: 'CSV',
              retrievalLat: '3.1684',
              retrievalLng: '101.7012',
              retrievalNotes: 'Data dimuat turun melalui kabel USB di tapak. Unit asal dibawa ke bengkel dan diganti unit sementara.',
              postDataVerified: 'belum',
              repairDate: '',
              repairedBy: '',
              repairCost: '',
              repairAction: '',
              partsReplaced: '',
              postDataStartDate: '',
              postReadingValue: '',
              postInterval: '',
              repairNotes: '',
              faultPhotos: [],
              repairPhotos: [],
            },
          ],
        },
        {
          id: 'DMA-HL12',
          name: 'Cello — Stesen Bangi',
          category: 'Cello',
          serialNo: 'DVP-77301',
          status: 'pembaikan',
          location: {
            name: 'W.Selatan',
            lat: '2.9278',
            lng: '101.7783',
            accessNotes: 'Atas bumbung blok C. Kunci pintu bumbung di kaunter keselamatan.',
          },
          lastUpdated: '2026-12-23T17:10',
          records: [
            {
              id: 'REC-1003',
              createdAt: '2026-12-22T11:45',
              status: 'pembaikan',
              severity: 'Sederhana',
              faultDate: '2026-12-22T06:00',
              faultType: 'Masalah Bateri / Panel Solar',
              faultDescription: 'Voltan bateri jatuh bawah 11.2V setiap waktu malam menyebabkan logger terpadam dan gagal merekod data hujan awal pagi.',
              reportedBy: 'Hafizuddin Rahman',
              locationName: 'Kompleks Kajian Cuaca, Bandar Baru Bangi',
              lat: '2.9278',
              lng: '101.7783',
              retrieved: 'sebahagian',
              retrievalDate: '2026-12-22T16:15',
              retrievalBy: 'Hafizuddin Rahman',
              unitRemoved: 'diambil',
              loggerType: 'Cello',
              dmaId: 'DMA-HL12',
              dataFormat: 'DAT / TOA5',
              retrievalLat: '2.9278',
              retrievalLng: '101.7783',
              retrievalNotes: 'Fail berjaya ditarik dari kad SD. Bateri SLA didapati kembung dan sedang menunggu alat ganti.',
              postDataVerified: 'belum',
              repairDate: '',
              repairedBy: 'Team Teknikal Pusat',
              repairCost: '320.00',
              repairAction: 'Tempahan bateri SLA 12V 9Ah baharu dan pembersihan panel solar sedang dijalankan.',
              partsReplaced: 'Bateri SLA 12V 9Ah (dalam proses)',
              postDataStartDate: '',
              postReadingValue: '',
              postInterval: '15 minit',
              repairNotes: 'Dijangka pasang semula selepas ujian beban 24 jam.',
              faultPhotos: [],
              repairPhotos: [],
            },
          ],
        },
        {
          id: 'DMA-SP07',
          name: 'i20 — Stesen Sg. Langat',
          category: 'i20',
          serialNo: 'YSI-61022',
          status: 'normal',
          location: {
            name: 'W.Selatan',
            lat: '2.8661',
            lng: '101.6789',
            accessNotes: 'Dalam kawasan berpagar stesen rawatan air. Daftar di pondok pengawal.',
          },
          lastUpdated: '2026-12-21T16:00',
          records: [
            {
              id: 'REC-1004',
              createdAt: '2026-12-18T10:00',
              status: 'selesai',
              severity: 'Tinggi',
              faultDate: '2026-12-18T08:40',
              faultType: 'Memori Penuh / Fail Korup',
              faultDescription: 'Logger berhenti menulis fail log baharu kerana memori dalaman penuh 100%.',
              reportedBy: 'Siti Aisyah',
              locationName: 'Muka Sauk Bukit Tampoi, Sg. Langat',
              lat: '2.8661',
              lng: '101.6789',
              retrieved: 'ya',
              retrievalDate: '2026-12-18T13:20',
              retrievalBy: 'Siti Aisyah',
              unitRemoved: 'kekal',
              loggerType: 'i20',
              dmaId: 'DMA-SP07',
              dataFormat: 'XLSX',
              retrievalLat: '2.8661',
              retrievalLng: '101.6789',
              retrievalNotes: 'Semua data bersejarah berjaya disandarkan ke storan awan dan cakera keras pejabat.',
              postDataVerified: 'normal',
              repairDate: '2026-12-18T15:30',
              repairedBy: 'Siti Aisyah',
              repairCost: '85.00',
              repairAction: 'Memformat memori dalaman, memasang kad SD industri baharu 32GB & mengaktifkan fungsi auto-overwrite.',
              partsReplaced: 'Kad SD Industri 32GB',
              postDataStartDate: '2026-12-18T15:45',
              postReadingValue: 'pH: 6.92 | DO: 5.8 mg/L | Kekeruhan: 14 NTU | Bateri: 12.8V',
              postInterval: '15 minit',
              repairNotes: 'Pemantauan 3 hari berturut-turut menunjukkan bacaan stabil tanpa ralat.',
              faultPhotos: [],
              repairPhotos: [],
            },
          ],
        },
        {
          id: 'DMA-SA13',
          name: 'Cello — Stesen Shah Alam',
          category: 'Cello',
          serialNo: 'HOB-99104',
          status: 'normal',
          location: {
            name: 'W.Barat',
            lat: '3.0819',
            lng: '101.5523',
            accessNotes: 'Tiang keluli bersebelahan laluan jogging tasik.',
          },
          lastUpdated: '2026-12-20T09:15',
          records: [],
        },
        {
          id: 'DMA-ML02',
          name: 'Xilog 4G — Loji Melaka',
          category: 'Xilog 4G',
          serialNo: 'CR3-22019',
          status: 'rosak',
          location: {
            name: 'W.Utara',
            lat: '2.2754',
            lng: '102.2886',
            accessNotes: 'Bilik suis utama tingkat bawah. Pakai PPE & sarung tangan penebat.',
          },
          lastUpdated: '2026-12-25T13:05',
          records: [
            {
              id: 'REC-1006',
              createdAt: '2026-12-25T13:05',
              status: 'rosak',
              severity: 'Tinggi',
              faultDate: '2026-12-25T11:20',
              faultType: 'Kerosakan Fizikal / Vandalisme',
              faultDescription: 'Pintu enclosure terkopak akibat angin kencang dan kabel antena modem putus. Bacaan kuasa masih menyala.',
              reportedBy: 'Azlan Ismail',
              locationName: 'Loji Ayer Keroh, Melaka Tengah',
              lat: '2.2754',
              lng: '102.2886',
              retrieved: 'belum',
              retrievalDate: '',
              retrievalBy: '',
              unitRemoved: 'kekal',
              loggerType: 'Xilog 4G',
              dmaId: 'DMA-ML02',
              dataFormat: '',
              retrievalLat: '',
              retrievalLng: '',
              retrievalNotes: '',
              postDataVerified: 'belum',
              repairDate: '',
              repairedBy: '',
              repairCost: '',
              repairAction: '',
              partsReplaced: '',
              postDataStartDate: '',
              postReadingValue: '',
              postInterval: '',
              repairNotes: '',
              faultPhotos: [],
              repairPhotos: [],
            },
          ],
        },
      ],
    };
  }

  // State
  let state = loadState();
  let sheetConfig = loadSheetConfig();
  let sheetSyncState = sheetConfig.url ? 'connected' : 'disconnected';
  let currentView = 'dashboard';
  let loggerStatusFilter = 'all';
  let loggerViewMode = 'cards';
  let faultFilter = 'active';
  let selectedPinId = null;
  let currentTabIndex = 0;
  let pendingPhotos = { faultPhotos: [], repairPhotos: [] };
  let confirmCallback = null;

  const TAB_IDS = ['tab-retrieval', 'tab-fault', 'tab-repair'];

  // Utilities
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.loggers)) return parsed;
      }
    } catch (e) {
      console.warn('Gagal membaca localStorage:', e);
    }
    const demo = createDemoState();
    saveStateObj(demo);
    return demo;
  }

  function saveStateObj(obj) {
    obj.lastSaved = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
      updateStorageIndicator(true);
      return true;
    } catch (e) {
      console.error('Storan penuh:', e);
      updateStorageIndicator(false);
      showToast('Storan pelayar penuh! Cuba padam sebahagian gambar atau eksport JSON.', 'error');
      return false;
    }
  }

  function saveState() {
    const ok = saveStateObj(state);
    updateLastSavedText();
    return ok;
  }

  function loadSheetConfig() {
    try {
      const raw = localStorage.getItem(SHEET_CFG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            url: String(parsed.url || '').trim(),
            token: String(parsed.token || ''),
            autoSync: parsed.autoSync !== false,
            lastSync: parsed.lastSync || '',
            sheetName: parsed.sheetName || '',
          };
        }
      }
    } catch (e) { /* ignore */ }
    return { url: '', token: '', autoSync: true, lastSync: '', sheetName: '' };
  }

  function saveSheetConfig() {
    try {
      localStorage.setItem(SHEET_CFG_KEY, JSON.stringify(sheetConfig));
    } catch (e) { /* ignore */ }
  }

  function stripPhotosForSheet(obj) {
    if (!obj) return obj;
    if (Array.isArray(obj.records)) {
      return {
        ...obj,
        records: obj.records.map((r) => ({ ...r, faultPhotos: [], repairPhotos: [] })),
      };
    }
    return { ...obj, faultPhotos: [], repairPhotos: [] };
  }

  function setSheetSyncUi(status, message) {
    sheetSyncState = status;
    const sidebarEl = document.getElementById('storageIndicator');
    const badgeEl = document.getElementById('sheetStatusBadge');
    const metaEl = document.getElementById('sheetLastSyncInfo');

    const map = {
      disconnected: { dot: 'dot-amber', badgeCls: 'badge-diambil', label: 'Belum Disambung', sideText: 'Data disimpan secara tempatan' },
      connected: { dot: 'dot-ok', badgeCls: 'badge-normal', label: 'Disambung', sideText: 'Google Sheets: Disambung' },
      syncing: { dot: 'dot-blue', badgeCls: 'badge-pembaikan', label: 'Menyegerak...', sideText: 'Menyegerak Google Sheets...' },
      error: { dot: 'dot-red', badgeCls: 'badge-rosak', label: 'Ralat Segerak', sideText: 'Google Sheets: Ralat sambungan' },
    };
    const m = map[status] || map.disconnected;
    if (sidebarEl) sidebarEl.innerHTML = `<span class="dot ${m.dot}"></span><span>${escapeHtml(m.sideText)}</span>`;
    if (badgeEl) {
      badgeEl.className = `badge ${m.badgeCls}`;
      badgeEl.innerHTML = `<span class="dot ${m.dot}"></span>${escapeHtml(m.label)}`;
    }
    if (metaEl && message) metaEl.textContent = message;
  }

  function renderSheetConfigInputs() {
    const urlEl = document.getElementById('sheetUrlInput');
    const tokEl = document.getElementById('sheetTokenInput');
    const autoEl = document.getElementById('sheetAutoSyncInput');
    if (urlEl && urlEl !== document.activeElement) urlEl.value = sheetConfig.url || '';
    if (tokEl && tokEl !== document.activeElement) tokEl.value = sheetConfig.token || '';
    if (autoEl) autoEl.checked = sheetConfig.autoSync !== false;

    if (!sheetConfig.url) {
      setSheetSyncUi('disconnected', 'Status: Data hanya disimpan secara tempatan pada peranti ini.');
    } else if (sheetSyncState === 'error') {
      setSheetSyncUi('error', 'Status: Ralat semasa menyambung ke Google Sheets. Semak URL/kebenaran Web App.');
    } else if (sheetSyncState === 'syncing') {
      setSheetSyncUi('syncing', 'Sedang menyegerak dengan Google Sheets...');
    } else {
      const sheetInfo = sheetConfig.sheetName ? ` (${sheetConfig.sheetName})` : '';
      const lastTxt = sheetConfig.lastSync ? formatDateTime(sheetConfig.lastSync) : '—';
      setSheetSyncUi('connected', `Disambung${sheetInfo} · Segerak terakhir: ${lastTxt}`);
    }
  }

  async function sheetPull(silent = false) {
    if (!sheetConfig.url) {
      if (!silent) showToast('Sila masukkan URL Web App Google Apps Script dahulu.', 'error');
      return false;
    }
    setSheetSyncUi('syncing', 'Sedang menarik data dari Google Sheets...');
    try {
      const sep = sheetConfig.url.includes('?') ? '&' : '?';
      const query = sheetConfig.token ? `${sep}token=${encodeURIComponent(sheetConfig.token)}` : '';
      const res = await fetch(`${sheetConfig.url}${query}`, { method: 'GET' });
      const data = await res.json();
      if (!data || !data.ok) throw new Error(data?.error || 'Respons Google Sheets tidak sah.');

      sheetConfig.sheetName = data.sheetName || '';
      sheetConfig.lastSync = new Date().toISOString();
      saveSheetConfig();

      if (Array.isArray(data.loggers) && (data.loggers.length > 0 || !silent)) {
        state = { isDemo: false, lastSaved: sheetConfig.lastSync, loggers: data.loggers };
        saveState();
        renderAll();
      }
      setSheetSyncUi('connected', `Disambung${sheetConfig.sheetName ? ` (${sheetConfig.sheetName})` : ''} · Segerak terakhir: ${formatDateTime(sheetConfig.lastSync)}`);
      if (!silent) showToast(`Berjaya tarik ${data.loggers.length} rekod data logger dari Google Sheets!`, 'success');
      return true;
    } catch (err) {
      setSheetSyncUi('error', `Ralat sambungan: ${err.message}`);
      if (!silent) showToast(`Gagal tarik dari Google Sheets: ${err.message}`, 'error');
      return false;
    }
  }

  async function sheetPost(payload, silent = true) {
    if (!sheetConfig.url) return false;
    setSheetSyncUi('syncing', 'Menghantar perubahan ke Google Sheets...');
    try {
      const body = { ...payload, token: sheetConfig.token || '' };
      const res = await fetch(sheetConfig.url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!data || !data.ok) throw new Error(data?.error || 'Gagal mengemaskini Google Sheets.');
      sheetConfig.lastSync = new Date().toISOString();
      saveSheetConfig();
      setSheetSyncUi('connected', `Disambung${sheetConfig.sheetName ? ` (${sheetConfig.sheetName})` : ''} · Segerak terakhir: ${formatDateTime(sheetConfig.lastSync)}`);
      return true;
    } catch (err) {
      setSheetSyncUi('error', `Ralat hantar ke Sheet: ${err.message} (data kekal selamat di peranti)`);
      if (!silent) showToast(`Gagal hantar ke Google Sheets: ${err.message}`, 'error');
      else showToast('Data disimpan di peranti, tetapi gagal segerak ke Google Sheets.', 'error');
      return false;
    }
  }

  function autoPushSheet(payload) {
    if (sheetConfig.url && sheetConfig.autoSync !== false) {
      sheetPost(payload, true);
    }
  }

  function updateStorageIndicator(ok) {
    if (sheetConfig?.url) return;
    const el = document.getElementById('storageIndicator');
    if (!el) return;
    el.innerHTML = ok
      ? '<span class="dot dot-ok"></span><span>Data disimpan secara tempatan</span>'
      : '<span class="dot dot-red"></span><span>Storan tempatan hampir penuh</span>';
  }

  function updateLastSavedText() {
    const el = document.getElementById('lastSyncText');
    if (!el) return;
    el.textContent = 'Kemaskini terakhir: ' + formatDateTime(state.lastSaved);
  }

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function nowLocalInput() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatDateTime(val) {
    if (!val) return '—';
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return val;
    return d.toLocaleString('ms-MY', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function formatDate(val) {
    if (!val) return '—';
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return val;
    return d.toLocaleDateString('ms-MY', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  function mapsUrl(lat, lng, fallbackQuery) {
    const la = parseFloat(lat);
    const ln = parseFloat(lng);
    if (!Number.isNaN(la) && !Number.isNaN(ln)) {
      return `https://www.google.com/maps?q=${encodeURIComponent(`${la},${ln}`)}`;
    }
    if (fallbackQuery) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackQuery)}`;
    }
    return '';
  }

  function statusBadge(status) {
    const m = STATUS_META[status] || STATUS_META.normal;
    return `<span class="badge ${m.badge}"><span class="dot ${m.dot}"></span>${escapeHtml(m.label)}</span>`;
  }

  function severityChip(sev) {
    const cls = `chip-${String(sev || 'sederhana').toLowerCase()}`;
    return `<span class="chip ${cls}">${escapeHtml(sev || 'Sederhana')}</span>`;
  }

  function getAllFaultRecords() {
    const list = [];
    state.loggers.forEach((logger) => {
      (logger.records || []).forEach((rec) => {
        list.push({ logger, rec });
      });
    });
    list.sort((a, b) => {
      const pa = a.rec.status === 'selesai' ? 99 : (STATUS_META[a.rec.status]?.priority || 5);
      const pb = b.rec.status === 'selesai' ? 99 : (STATUS_META[b.rec.status]?.priority || 5);
      if (pa !== pb) return pa - pb;
      return String(b.rec.faultDate || b.rec.createdAt).localeCompare(String(a.rec.faultDate || a.rec.createdAt));
    });
    return list;
  }

  function syncLoggerStatus(logger) {
    const activeRecords = (logger.records || []).filter((r) => r.status !== 'selesai');
    if (activeRecords.length === 0) {
      logger.status = 'normal';
    } else {
      activeRecords.sort((a, b) => (STATUS_META[a.status]?.priority || 9) - (STATUS_META[b.status]?.priority || 9));
      logger.status = activeRecords[0].status;
    }
    logger.lastUpdated = nowLocalInput();
  }

  function showToast(msg, type = 'default') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type !== 'default' ? `toast-${type}` : ''}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function openConfirm(title, message, onConfirm) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    confirmCallback = onConfirm;
    showModal('confirmModal');
  }

  function showModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function hideModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.modal-backdrop:not([hidden])');
    if (!anyOpen) document.body.style.overflow = '';
  }

  function switchView(viewName) {
    if (!VIEW_META[viewName]) return;
    currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');

    document.querySelectorAll('.nav-item, .bottom-nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    document.getElementById('pageTitle').textContent = VIEW_META[viewName].title;
    document.getElementById('pageSubtitle').textContent = VIEW_META[viewName].subtitle;

    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function buildStepperHtml(rec) {
    const retrievalOk = rec.retrieved === 'ya' || rec.retrieved === 'sebahagian' || rec.retrieved === 'gagal';
    const faultActive = Boolean(rec.faultDescription) || retrievalOk;
    const repairOk = rec.status === 'selesai' || rec.postDataVerified === 'normal';

    const s1 = retrievalOk ? 'done' : 'active-amber';
    const s2 = repairOk ? 'done' : (faultActive ? 'active-red' : '');
    const s3 = repairOk ? 'done' : (retrievalOk && rec.status !== 'selesai' ? 'active-blue' : '');

    return `
      <div class="stepper">
        <span class="step-pill ${s1}">${retrievalOk ? '✓' : '1'} Pengambilan Data</span>
        <span class="step-sep">›</span>
        <span class="step-pill ${s2}">${repairOk ? '✓' : (retrievalOk ? '●' : '2')} Laporan Kerosakan</span>
        <span class="step-sep">›</span>
        <span class="step-pill ${s3}">${repairOk ? '✓' : '3'} Selepas Pembaikan</span>
      </div>
    `;
  }

  // Rendering
  function renderAll() {
    document.getElementById('demoBanner').hidden = !state.isDemo;
    updateLastSavedText();

    const activeFaultCount = getAllFaultRecords().filter((x) => x.rec.status !== 'selesai').length;
    const badge = document.getElementById('navFaultBadge');
    badge.textContent = activeFaultCount;
    badge.classList.toggle('zero', activeFaultCount === 0);

    if (currentView === 'dashboard') renderDashboard();
    if (currentView === 'faults') renderFaults();
    if (currentView === 'loggers') renderLoggers();
    if (currentView === 'locations') renderLocations();
    if (currentView === 'reports') renderReports();
  }

  function renderDashboard() {
    const total = state.loggers.length;
    const counts = { rosak: 0, diambil: 0, pembaikan: 0, normal: 0 };
    state.loggers.forEach((l) => { counts[l.status] = (counts[l.status] || 0) + 1; });
    const allFaults = getAllFaultRecords();
    const needsRetrieval = allFaults.filter((x) => x.rec.status !== 'selesai' && x.rec.retrieved === 'belum').length;
    const needsRepair = allFaults.filter((x) => x.rec.status !== 'selesai' && x.rec.retrieved !== 'belum').length;

    document.getElementById('dashboardKpis').innerHTML = `
      <div class="kpi-card kpi-alert" data-kpi-action="rosak">
        <div>
          <div class="kpi-label">Kerosakan Aktif (Rosak)</div>
          <div class="kpi-value" style="color: var(--red);">${counts.rosak}</div>
          <div class="kpi-sub">${needsRetrieval} belum ambil data</div>
        </div>
        <div class="kpi-icon icon-red">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4m0 4h.01"/></svg>
        </div>
      </div>

      <div class="kpi-card" data-kpi-action="servis">
        <div>
          <div class="kpi-label">Diambil / Pembaikan</div>
          <div class="kpi-value" style="color: var(--amber);">${counts.diambil + counts.pembaikan}</div>
          <div class="kpi-sub">${needsRepair} tunggu pengesahan</div>
        </div>
        <div class="kpi-icon icon-amber">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>
        </div>
      </div>

      <div class="kpi-card" data-kpi-action="normal">
        <div>
          <div class="kpi-label">Beroperasi Normal</div>
          <div class="kpi-value" style="color: var(--green);">${counts.normal}</div>
          <div class="kpi-sub">${total ? Math.round((counts.normal / total) * 100) : 0}% kadar operasi</div>
        </div>
        <div class="kpi-icon icon-green">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
      </div>

      <div class="kpi-card" data-kpi-action="all">
        <div>
          <div class="kpi-label">Jumlah Data Logger</div>
          <div class="kpi-value">${total}</div>
          <div class="kpi-sub">${allFaults.filter((x) => x.rec.status === 'selesai').length} kes selesai dibaiki</div>
        </div>
        <div class="kpi-icon icon-slate">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h4"/></svg>
        </div>
      </div>
    `;

    document.querySelectorAll('.kpi-card').forEach((card) => {
      card.addEventListener('click', () => {
        const act = card.dataset.kpiAction;
        if (act === 'rosak') {
          faultFilter = 'active';
          switchView('faults');
        } else if (act === 'servis') {
          faultFilter = 'needs-repair';
          switchView('faults');
        } else if (act === 'normal') {
          loggerStatusFilter = 'normal';
          switchView('loggers');
        } else {
          loggerStatusFilter = 'all';
          switchView('loggers');
        }
      });
    });

    // Priority Fault Queue
    const activeFaults = allFaults.filter((x) => x.rec.status !== 'selesai');
    const pList = document.getElementById('dashboardPriorityList');
    if (activeFaults.length === 0) {
      pList.innerHTML = `
        <div class="empty-state">
          <strong>Semua data logger beroperasi normal 🎉</strong>
          <span>Tiada rekod kerosakan aktif buat masa ini.</span>
        </div>
      `;
    } else {
      pList.innerHTML = activeFaults.slice(0, 5).map(({ logger, rec }) => {
        const mapLink = mapsUrl(rec.lat || logger.location.lat, rec.lng || logger.location.lng, rec.locationName || logger.location.name);
        const needsDetailFault = !rec.faultDescription || rec.faultDescription.startsWith('Menunggu laporan kerosakan');
        const nextBtnLabel = rec.retrieved === 'belum' ? 'Rekod Pengambilan' : (needsDetailFault ? 'Laporan Kerosakan' : 'Kemaskini Pembaikan');
        const nextTab = rec.retrieved === 'belum' ? 0 : (needsDetailFault ? 1 : 2);
        return `
          <div class="priority-item status-${escapeHtml(rec.status)}">
            <div class="priority-top">
              <div>
                <div class="priority-title">
                  <span class="logger-code">${escapeHtml(logger.id)}</span>
                  ${escapeHtml(rec.faultType)}
                </div>
                <div class="priority-meta">
                  <span>📍 ${escapeHtml(rec.locationName || logger.location.name)}</span>
                  <span>🕒 ${formatDateTime(rec.faultDate)}</span>
                  ${mapLink ? `<a href="${mapLink}" target="_blank" rel="noopener">Buka Peta ↗</a>` : ''}
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                ${severityChip(rec.severity)}
                ${statusBadge(rec.status)}
              </div>
            </div>
            <p class="priority-desc">${escapeHtml(rec.faultDescription)}</p>
            <div class="priority-bottom">
              ${buildStepperHtml(rec)}
              <div class="btn-row">
                <button class="btn btn-xs btn-secondary" data-view-logger="${escapeHtml(logger.id)}" type="button">Butiran</button>
                <button class="btn btn-xs btn-primary" data-edit-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" data-open-tab="${nextTab}" type="button">${nextBtnLabel}</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // Donut Chart
    renderStatusDonut(counts, total);

    // Location Summary
    const groups = groupLoggersByDistrict();
    const locWrap = document.getElementById('dashboardLocations');
    if (groups.length === 0) {
      locWrap.innerHTML = '<div class="empty-state"><strong>Belum ada lokasi berdaftar</strong></div>';
    } else {
      locWrap.innerHTML = groups.map((g) => {
        const rosak = g.items.filter((i) => i.status === 'rosak').length;
        const servis = g.items.filter((i) => i.status === 'diambil' || i.status === 'pembaikan').length;
        const ok = g.items.filter((i) => i.status === 'normal').length;
        return `
          <div class="loc-summary-card" data-filter-district="${escapeHtml(g.district)}">
            <div class="loc-summary-name">📍 ${escapeHtml(g.district)}</div>
            <div class="loc-summary-count">${g.items.length} data logger</div>
            <div class="loc-mini-badges">
              ${rosak ? `<span class="badge badge-rosak">${rosak} Rosak</span>` : ''}
              ${servis ? `<span class="badge badge-diambil">${servis} Servis</span>` : ''}
              ${ok ? `<span class="badge badge-normal">${ok} Normal</span>` : ''}
            </div>
          </div>
        `;
      }).join('');
      locWrap.querySelectorAll('[data-filter-district]').forEach((el) => {
        el.addEventListener('click', () => {
          document.getElementById('loggerSearch').value = el.dataset.filterDistrict;
          loggerStatusFilter = 'all';
          switchView('loggers');
        });
      });
    }

    // Activity Feed
    const acts = allFaults.slice(0, 6);
    const actEl = document.getElementById('dashboardActivity');
    if (acts.length === 0) {
      actEl.innerHTML = '<div class="empty-state"><span>Tiada aktiviti lagi.</span></div>';
    } else {
      actEl.innerHTML = acts.map(({ logger, rec }) => {
        const color = STATUS_META[rec.status]?.color || '#64748b';
        let detail = `Kerosakan direkod: ${rec.faultType}`;
        if (rec.status === 'selesai') detail = `Selesai pembaikan & disahkan (${VERIFIED_LABELS[rec.postDataVerified] || ''})`;
        else if (rec.retrieved !== 'belum') detail = `Data diambil (${RETRIEVAL_LABELS[rec.retrieved]})`;
        return `
          <div class="activity-item">
            <span class="activity-dot" style="background:${color};"></span>
            <div>
              <div class="activity-title">${escapeHtml(logger.id)} — ${escapeHtml(logger.location.name)}</div>
              <div class="activity-sub">${escapeHtml(detail)}</div>
              <div class="activity-sub">${formatDateTime(rec.repairDate || rec.retrievalDate || rec.faultDate)}</div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function renderStatusDonut(counts, total) {
    const segments = [
      { key: 'rosak', label: 'Rosak / Gangguan', val: counts.rosak, color: '#dc2626' },
      { key: 'diambil', label: 'Diambil (Servis)', val: counts.diambil, color: '#d97706' },
      { key: 'pembaikan', label: 'Dalam Pembaikan', val: counts.pembaikan, color: '#0284c7' },
      { key: 'normal', label: 'Normal / Aktif', val: counts.normal, color: '#059669' },
    ];
    const r = 64;
    const c = 2 * Math.PI * r;
    let offset = 0;

    const arcs = total === 0
      ? `<circle cx="90" cy="90" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="22" />`
      : segments.map((s) => {
          if (!s.val) return '';
          const len = (s.val / total) * c;
          const html = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${s.color}" stroke-width="22" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 90 90)" />`;
          offset += len;
          return html;
        }).join('');

    document.getElementById('statusChartWrap').innerHTML = `
      <svg class="donut-svg" viewBox="0 0 180 180" role="img" aria-label="Carta status data logger">
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#f1f5f9" stroke-width="22" />
        ${arcs}
        <text x="90" y="84" text-anchor="middle" font-size="28" font-weight="800" fill="#0f172a">${total}</text>
        <text x="90" y="105" text-anchor="middle" font-size="11.5" font-weight="600" fill="#64748b">UNIT LOGGER</text>
      </svg>
      <div class="donut-legend">
        ${segments.map((s) => `
          <div class="legend-row">
            <span class="legend-left"><span class="dot" style="background:${s.color};"></span>${escapeHtml(s.label)}</span>
            <span class="legend-val">${s.val} (${total ? Math.round((s.val / total) * 100) : 0}%)</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderFaults() {
    document.querySelectorAll('#faultFilterPills .pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.faultFilter === faultFilter);
    });

    const query = (document.getElementById('faultSearch').value || '').trim().toLowerCase();
    let list = getAllFaultRecords();

    if (faultFilter === 'active') list = list.filter((x) => x.rec.status !== 'selesai');
    if (faultFilter === 'needs-retrieval') list = list.filter((x) => x.rec.status !== 'selesai' && x.rec.retrieved === 'belum');
    if (faultFilter === 'needs-repair') list = list.filter((x) => x.rec.status !== 'selesai' && x.rec.retrieved !== 'belum');
    if (faultFilter === 'selesai') list = list.filter((x) => x.rec.status === 'selesai');

    if (query) {
      list = list.filter(({ logger, rec }) =>
        [
          logger.id, logger.category, logger.location.name,
          rec.locationName, rec.faultType, rec.faultDescription,
          rec.dmaId, rec.loggerType, rec.reportedBy, rec.repairedBy,
        ].join(' ').toLowerCase().includes(query)
      );
    }

    const wrap = document.getElementById('faultsList');
    if (list.length === 0) {
      wrap.innerHTML = `
        <div class="card" style="grid-column: 1 / -1;">
          <div class="empty-state">
            <strong>Tiada rekod kerosakan ditemui</strong>
            <span>Cuba tukar penapis atau tambah rekod kerosakan baharu.</span>
            <div style="margin-top:12px;">
              <button class="btn btn-danger btn-sm" id="btnEmptyAddFault" type="button">+ Rekod Kerosakan Baharu</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('btnEmptyAddFault')?.addEventListener('click', () => openFaultModal());
      return;
    }

    wrap.innerHTML = list.map(({ logger, rec }) => {
      const mapLink = mapsUrl(rec.lat || logger.location.lat, rec.lng || logger.location.lng, rec.locationName || logger.location.name);
      const rOk = rec.retrieved !== 'belum';
      const pOk = rec.postDataVerified === 'normal' || rec.status === 'selesai';
      const totalPhotos = (rec.faultPhotos?.length || 0) + (rec.repairPhotos?.length || 0);
      const rMapLink = mapsUrl(rec.retrievalLat, rec.retrievalLng, rec.locationName || logger.location.name);

      return `
        <article class="fault-card status-${escapeHtml(rec.status)}">
          <div class="fault-card-header">
            <div>
              <div class="fault-id-line">
                <span class="logger-code">${escapeHtml(logger.id)}</span>
                ${severityChip(rec.severity)}
                ${statusBadge(rec.status)}
              </div>
              <h3 style="margin:6px 0 2px;font-size:15px;">${escapeHtml(rec.faultType)}</h3>
              <div class="priority-meta">
                <span>📍 ${escapeHtml(rec.locationName || logger.location.name)}</span>
                <span>🕒 ${formatDateTime(rec.faultDate)}</span>
                ${mapLink ? `<a href="${mapLink}" target="_blank" rel="noopener">Peta ↗</a>` : ''}
              </div>
            </div>
          </div>

          ${buildStepperHtml(rec)}

          <p class="priority-desc">${escapeHtml(rec.faultDescription)}</p>

          <div class="phase-grid">
            <div class="phase-box ${rOk ? 'phase-ok' : 'phase-warn'}">
              <div class="phase-box-title">
                <span>1. Pengambilan Data</span>
                <span>${rOk ? '✓' : '!'}</span>
              </div>
              <p><strong>Status:</strong> ${escapeHtml(RETRIEVAL_LABELS[rec.retrieved] || 'Belum diambil')}</p>
              ${rec.retrievalDate ? `<p><strong>Tarikh:</strong> ${formatDateTime(rec.retrievalDate)}</p>` : ''}
              ${rec.loggerType ? `<p><strong>Jenis Logger:</strong> <span class="chip chip-info">${escapeHtml(rec.loggerType)}</span></p>` : ''}
              ${rec.dmaId ? `<p><strong>DMA ID:</strong> <code>${escapeHtml(rec.dmaId)}</code></p>` : ''}
              ${rec.dataFormat ? `<p><strong>Format:</strong> ${escapeHtml(rec.dataFormat)}</p>` : ''}
              ${rec.unitRemoved && rec.unitRemoved !== 'kekal' ? `<p><strong>Unit:</strong> ${escapeHtml(UNIT_REMOVED_LABELS[rec.unitRemoved])}</p>` : ''}
              ${rec.retrievalLat && rec.retrievalLng ? `<p><strong>GPS:</strong> <code>${escapeHtml(rec.retrievalLat)}, ${escapeHtml(rec.retrievalLng)}</code>${rMapLink ? ` · <a href="${rMapLink}" target="_blank" rel="noopener">Peta ↗</a>` : ''}</p>` : ''}
            </div>

            <div class="phase-box ${pOk ? 'phase-ok' : ''}">
              <div class="phase-box-title">
                <span>3. Setelah Pembaikan</span>
                <span>${pOk ? '✓' : '—'}</span>
              </div>
              <p><strong>Pengesahan:</strong> ${escapeHtml(VERIFIED_LABELS[rec.postDataVerified] || 'Belum diuji')}</p>
              ${rec.repairDate ? `<p><strong>Tarikh:</strong> ${formatDateTime(rec.repairDate)}</p>` : ''}
              ${rec.postReadingValue ? `<p><strong>Bacaan:</strong> ${escapeHtml(rec.postReadingValue)}</p>` : ''}
              ${rec.partsReplaced ? `<p><strong>Alat ganti:</strong> ${escapeHtml(rec.partsReplaced)}</p>` : ''}
            </div>
          </div>

          <div class="fault-card-actions">
            <div class="btn-row">
              <button class="btn btn-xs btn-secondary" data-edit-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" data-open-tab="0" type="button">1. Pengambilan</button>
              <button class="btn btn-xs btn-secondary" data-edit-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" data-open-tab="1" type="button">2. Laporan Kerosakan</button>
              <button class="btn btn-xs btn-primary" data-edit-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" data-open-tab="2" type="button">3. Pembaikan</button>
            </div>
            <div class="btn-row" style="align-items:center;">
              ${totalPhotos ? `<span class="chip chip-neutral">📷 ${totalPhotos} foto</span>` : ''}
              <button class="btn btn-xs btn-ghost text-danger" data-delete-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" type="button">Padam</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderLoggers() {
    document.querySelectorAll('#loggerFilterPills .pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.statusFilter === loggerStatusFilter);
    });
    document.getElementById('btnViewCards').classList.toggle('active', loggerViewMode === 'cards');
    document.getElementById('btnViewTable').classList.toggle('active', loggerViewMode === 'table');

    const query = (document.getElementById('loggerSearch').value || '').trim().toLowerCase();
    const sortBy = document.getElementById('loggerSort').value;

    let list = [...state.loggers];
    if (loggerStatusFilter !== 'all') list = list.filter((l) => l.status === loggerStatusFilter);
    if (query) {
      list = list.filter((l) =>
        [l.id, l.category, l.serialNo, l.location.name, l.location.accessNotes]
          .join(' ').toLowerCase().includes(query)
      );
    }

    list.sort((a, b) => {
      if (sortBy === 'priority') {
        const diff = (STATUS_META[a.status]?.priority || 9) - (STATUS_META[b.status]?.priority || 9);
        return diff !== 0 ? diff : a.id.localeCompare(b.id);
      }
      if (sortBy === 'updated') return String(b.lastUpdated).localeCompare(String(a.lastUpdated));
      if (sortBy === 'location') return String(a.location.name).localeCompare(String(b.location.name));
      return a.id.localeCompare(b.id);
    });

    const container = document.getElementById('loggersContainer');
    if (list.length === 0) {
      container.innerHTML = `
        <div class="card">
          <div class="empty-state">
            <strong>Tiada data logger ditemui</strong>
            <span>Cuba ubah kata carian atau tambah unit data logger baharu.</span>
          </div>
        </div>
      `;
      return;
    }

    if (loggerViewMode === 'cards') {
      container.innerHTML = `<div class="loggers-grid">${list.map((l) => {
        const activeCount = (l.records || []).filter((r) => r.status !== 'selesai').length;
        const link = mapsUrl(l.location.lat, l.location.lng, l.location.name);
        return `
          <div class="logger-card ${l.status === 'rosak' ? 'has-fault' : ''}">
            <div class="logger-card-top">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="logger-code">${escapeHtml(l.id)}</span>
                  <span class="chip chip-neutral">${escapeHtml(l.category)}</span>
                </div>
                <h3 class="logger-name">${escapeHtml(l.category)} — ${escapeHtml(l.location.name)}</h3>
              </div>
              ${statusBadge(l.status)}
            </div>

            <div class="logger-info-rows">
              <div class="info-row">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span><strong>${escapeHtml(l.location.name)}</strong>${l.location.lat && l.location.lng ? `<br/><code>${escapeHtml(l.location.lat)}, ${escapeHtml(l.location.lng)}</code>` : ''}</span>
              </div>
              <div class="info-row">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Kemaskini: ${formatDateTime(l.lastUpdated)}</span>
              </div>
              ${activeCount ? `<div class="info-row"><span class="chip chip-kritikal">${activeCount} rekod kerosakan aktif</span></div>` : ''}
            </div>

            <div class="logger-card-footer">
              <div class="btn-row">
                <button class="btn btn-xs btn-secondary" data-view-logger="${escapeHtml(l.id)}" type="button">Butiran</button>
                <button class="btn btn-xs btn-danger" data-new-fault-for="${escapeHtml(l.id)}" type="button">+ Kerosakan</button>
              </div>
              ${link ? `<a class="btn btn-xs btn-ghost" href="${link}" target="_blank" rel="noopener">Peta ↗</a>` : ''}
            </div>
          </div>
        `;
      }).join('')}</div>`;
    } else {
      container.innerHTML = `
        <div class="card">
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>DMA ID</th>
                  <th>Brand / Jenis</th>
                  <th>Status Terkini</th>
                  <th>Wilayah / Zon</th>
                  <th>Koordinat</th>
                  <th>Kemaskini</th>
                  <th>Tindakan</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((l) => {
                  const link = mapsUrl(l.location.lat, l.location.lng, l.location.name);
                  return `
                    <tr>
                      <td><span class="logger-code">${escapeHtml(l.id)}</span></td>
                      <td><strong>${escapeHtml(l.category)}</strong>${l.serialNo ? `<div style="font-size:12px;color:var(--text-subtle);">S/N: ${escapeHtml(l.serialNo)}</div>` : ''}</td>
                      <td>${statusBadge(l.status)}</td>
                      <td><strong>${escapeHtml(l.location.name)}</strong></td>
                      <td>${l.location.lat && l.location.lng ? `<code>${escapeHtml(l.location.lat)}, ${escapeHtml(l.location.lng)}</code>` : '—'}</td>
                      <td>${formatDateTime(l.lastUpdated)}</td>
                      <td>
                        <div class="btn-row">
                          <button class="btn btn-xs btn-secondary" data-view-logger="${escapeHtml(l.id)}" type="button">Butiran</button>
                          <button class="btn btn-xs btn-danger" data-new-fault-for="${escapeHtml(l.id)}" type="button">+ Kerosakan</button>
                          ${link ? `<a class="btn btn-xs btn-ghost" href="${link}" target="_blank" rel="noopener">Peta ↗</a>` : ''}
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
  }

  function groupLoggersByDistrict() {
    const map = new Map();
    state.loggers.forEach((l) => {
      const key = (l.location.name || 'Lain-lain').trim();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(l);
    });
    return [...map.entries()]
      .map(([district, items]) => ({ district, items }))
      .sort((a, b) => a.district.localeCompare(b.district));
  }

  function renderLocations() {
    const withCoords = state.loggers
      .map((l) => ({ logger: l, lat: parseFloat(l.location.lat), lng: parseFloat(l.location.lng) }))
      .filter((x) => !Number.isNaN(x.lat) && !Number.isNaN(x.lng));

    const mapWrap = document.getElementById('coordMapWrap');
    if (withCoords.length === 0) {
      mapWrap.innerHTML = `<div class="empty-state" style="padding-top:120px;"><strong>Tiada koordinat GPS direkodkan</strong><span>Tambah latitud & longitud pada data logger untuk paparan pin lokasi.</span></div>`;
      selectedPinId = null;
    } else {
      if (!selectedPinId || !withCoords.some((x) => x.logger.id === selectedPinId)) {
        const firstFault = withCoords.find((x) => x.logger.status === 'rosak');
        selectedPinId = (firstFault || withCoords[0]).logger.id;
      }

      const lats = withCoords.map((x) => x.lat);
      const lngs = withCoords.map((x) => x.lng);
      let minLat = Math.min(...lats);
      let maxLat = Math.max(...lats);
      let minLng = Math.min(...lngs);
      let maxLng = Math.max(...lngs);
      const padLat = Math.max((maxLat - minLat) * 0.25, 0.08);
      const padLng = Math.max((maxLng - minLng) * 0.25, 0.08);
      minLat -= padLat; maxLat += padLat;
      minLng -= padLng; maxLng += padLng;

      const W = 720, H = 360, M = 42;
      const toX = (lng) => M + ((lng - minLng) / (maxLng - minLng || 1)) * (W - M * 2);
      const toY = (lat) => H - M - ((lat - minLat) / (maxLat - minLat || 1)) * (H - M * 2);

      const pinsSvg = withCoords.map(({ logger, lat, lng }) => {
        const x = toX(lng);
        const y = toY(lat);
        const color = STATUS_META[logger.status]?.color || '#059669';
        const isSel = logger.id === selectedPinId;
        return `
          <g class="map-pin" data-pin-id="${escapeHtml(logger.id)}" transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
            ${isSel ? `<circle r="22" fill="${color}" opacity="0.18"><animate attributeName="r" values="16;26;16" dur="2s" repeatCount="indefinite"/></circle>` : ''}
            <circle class="pin-core" r="${isSel ? 11 : 9}" fill="${color}" stroke="#ffffff" stroke-width="${isSel ? 3.5 : 2.5}" />
            <text class="map-pin-label" x="0" y="${isSel ? -16 : -14}" text-anchor="middle">${escapeHtml(logger.id)}</text>
          </g>
        `;
      }).join('');

      mapWrap.innerHTML = `
        <svg class="coord-map-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          <text x="14" y="22" font-size="11" fill="#64748b" font-weight="600">Utara ↑ · Lat ${maxLat.toFixed(2)}°</text>
          <text x="14" y="${H - 12}" font-size="11" fill="#64748b" font-weight="600">Lat ${minLat.toFixed(2)}° · Lng ${minLng.toFixed(2)}° – ${maxLng.toFixed(2)}°</text>
          ${pinsSvg}
        </svg>
      `;

      mapWrap.querySelectorAll('[data-pin-id]').forEach((pin) => {
        pin.addEventListener('click', () => {
          selectedPinId = pin.dataset.pinId;
          renderLocations();
        });
      });
    }

    // Selected pin panel
    const sel = state.loggers.find((l) => l.id === selectedPinId);
    const panel = document.getElementById('selectedPinPanel');
    if (!sel) {
      panel.innerHTML = '<div class="empty-state"><span>Pilih satu pin stesen pada peta.</span></div>';
    } else {
      const gUrl = mapsUrl(sel.location.lat, sel.location.lng, sel.location.name);
      panel.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="logger-code">${escapeHtml(sel.id)}</span>
          ${statusBadge(sel.status)}
        </div>
        <h3 style="margin:2px 0;">${escapeHtml(sel.category)} — ${escapeHtml(sel.location.name)}</h3>
        <div class="meta-box">
          <div class="meta-label">Wilayah / Zon</div>
          <div class="meta-val">${escapeHtml(sel.location.name)}</div>
        </div>
        <div class="meta-box">
          <div class="meta-label">Koordinat GPS</div>
          <div class="meta-val"><code>${escapeHtml(sel.location.lat || '—')}, ${escapeHtml(sel.location.lng || '—')}</code></div>
        </div>
        ${sel.location.accessNotes ? `<div class="meta-box"><div class="meta-label">Nota Akses / Mercu Tanda</div><div style="font-size:12.5px;margin-top:2px;">${escapeHtml(sel.location.accessNotes)}</div></div>` : ''}
        <div class="btn-row">
          ${gUrl ? `<a class="btn btn-sm btn-primary" href="${gUrl}" target="_blank" rel="noopener">Navigasi Google Maps ↗</a>` : ''}
          <button class="btn btn-sm btn-secondary" data-copy-coords="${escapeHtml(`${sel.location.lat}, ${sel.location.lng}`)}" type="button">Salin GPS</button>
          <button class="btn btn-sm btn-secondary" data-view-logger="${escapeHtml(sel.id)}" type="button">Butiran Penuh</button>
        </div>
      `;
    }

    // Grouped by District
    const groups = groupLoggersByDistrict();
    const gWrap = document.getElementById('locationGroups');
    if (groups.length === 0) {
      gWrap.innerHTML = '<div class="empty-state"><strong>Belum ada lokasi berdaftar</strong></div>';
    } else {
      gWrap.innerHTML = groups.map((g) => `
        <div class="loc-group-card">
          <div class="loc-group-header">
            <strong>📍 ${escapeHtml(g.district)}</strong>
            <span class="chip chip-neutral">${g.items.length} unit</span>
          </div>
          <div class="loc-group-list">
            ${g.items.map((l) => `
              <div class="loc-group-item" data-view-logger="${escapeHtml(l.id)}">
                <div>
                  <div><span class="logger-code">${escapeHtml(l.id)}</span> <strong>${escapeHtml(l.location.name)}</strong></div>
                  <div style="font-size:12px;color:var(--text-subtle);margin-top:2px;">${escapeHtml(l.category)} · ${l.location.lat && l.location.lng ? `${escapeHtml(l.location.lat)}, ${escapeHtml(l.location.lng)}` : 'Tiada GPS'}</div>
                </div>
                ${statusBadge(l.status)}
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
    }
  }

  function renderReports() {
    renderSheetConfigInputs();
    document.getElementById('printDateLine').textContent = `Dijana pada: ${formatDateTime(new Date().toISOString())} · Jumlah Logger: ${state.loggers.length}`;
    const list = getAllFaultRecords();
    const wrap = document.getElementById('reportSummaryTable');

    if (list.length === 0) {
      wrap.innerHTML = '<div class="empty-state"><strong>Tiada rekod kerosakan untuk dipaparkan.</strong></div>';
      return;
    }

    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Logger &amp; Lokasi</th>
            <th>Status &amp; Kerosakan</th>
            <th>Pengambilan Data (Semasa Rosak)</th>
            <th>Data Setelah Pembaikan</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(({ logger, rec }) => `
            <tr>
              <td>
                <span class="logger-code">${escapeHtml(logger.id)}</span>
                <div style="font-weight:600;margin-top:4px;">${escapeHtml(rec.locationName || logger.location.name)}</div>
                ${rec.lat && rec.lng ? `<div style="font-size:11.5px;color:var(--text-subtle);">GPS: ${escapeHtml(rec.lat)}, ${escapeHtml(rec.lng)}</div>` : ''}
              </td>
              <td>
                ${statusBadge(rec.status)} ${severityChip(rec.severity)}
                <div style="font-weight:600;margin-top:4px;">${escapeHtml(rec.faultType)}</div>
                <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(rec.faultDescription)}</div>
                <div style="font-size:11.5px;color:var(--text-subtle);margin-top:2px;">${formatDateTime(rec.faultDate)}</div>
              </td>
              <td>
                <div><strong>${escapeHtml(RETRIEVAL_LABELS[rec.retrieved] || 'Belum diambil')}</strong></div>
                ${rec.retrievalDate ? `<div style="font-size:12px;">Tarikh: ${formatDateTime(rec.retrievalDate)}</div>` : ''}
                ${rec.loggerType ? `<div style="font-size:12px;">Jenis: <span class="chip chip-info">${escapeHtml(rec.loggerType)}</span></div>` : ''}
                ${rec.dmaId ? `<div style="font-size:12px;">DMA ID: <code>${escapeHtml(rec.dmaId)}</code></div>` : ''}
                ${rec.dataFormat ? `<div style="font-size:12px;">Format: ${escapeHtml(rec.dataFormat)}</div>` : ''}
                ${rec.retrievalLat && rec.retrievalLng ? `<div style="font-size:11.5px;color:var(--text-subtle);">GPS: <code>${escapeHtml(rec.retrievalLat)}, ${escapeHtml(rec.retrievalLng)}</code></div>` : ''}
              </td>
              <td>
                <div><strong>${escapeHtml(VERIFIED_LABELS[rec.postDataVerified] || 'Belum diuji')}</strong></div>
                ${rec.repairDate ? `<div style="font-size:12px;">Siap: ${formatDateTime(rec.repairDate)}</div>` : ''}
                ${rec.postReadingValue ? `<div style="font-size:12px;">Bacaan: ${escapeHtml(rec.postReadingValue)}</div>` : ''}
                ${rec.partsReplaced ? `<div style="font-size:12px;color:var(--text-subtle);">Alat ganti: ${escapeHtml(rec.partsReplaced)}</div>` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  // Detail Modal
  function openLoggerDetail(loggerId) {
    const logger = state.loggers.find((l) => l.id === loggerId);
    if (!logger) return;
    const gUrl = mapsUrl(logger.location.lat, logger.location.lng, logger.location.name);

    document.getElementById('detailModalTitle').textContent = `${logger.id} — ${logger.category}`;
    document.getElementById('detailModalSubtitle').textContent = `${logger.category}${logger.serialNo ? ` · No. Siri: ${logger.serialNo}` : ''}`;

    const records = [...(logger.records || [])].sort((a, b) => String(b.faultDate || b.createdAt).localeCompare(String(a.faultDate || a.createdAt)));

    document.getElementById('detailModalBody').innerHTML = `
      <div class="detail-hero">
        <div>
          <div style="margin-bottom:6px;">${statusBadge(logger.status)}</div>
          <div style="font-size:12.5px;color:var(--text-subtle);">Kemaskini terakhir: ${formatDateTime(logger.lastUpdated)}</div>
        </div>
        <div class="btn-row">
          <button class="btn btn-sm btn-danger" data-detail-add-fault="${escapeHtml(logger.id)}" type="button">+ Rekod Kerosakan</button>
          <button class="btn btn-sm btn-secondary" data-detail-edit-logger="${escapeHtml(logger.id)}" type="button">Edit Logger</button>
          <button class="btn btn-sm btn-ghost text-danger" data-detail-del-logger="${escapeHtml(logger.id)}" type="button">Padam</button>
        </div>
      </div>

      <div class="detail-meta-grid">
        <div class="meta-box">
          <div class="meta-label">Wilayah / Zon</div>
          <div class="meta-val">${escapeHtml(logger.location.name)}</div>
        </div>
        <div class="meta-box">
          <div class="meta-label">Koordinat GPS</div>
          <div class="meta-val">
            ${logger.location.lat && logger.location.lng ? `<code>${escapeHtml(logger.location.lat)}, ${escapeHtml(logger.location.lng)}</code>` : 'Tiada'}
            ${gUrl ? ` · <a href="${gUrl}" target="_blank" rel="noopener">Peta ↗</a>` : ''}
          </div>
        </div>
        ${logger.location.accessNotes ? `
          <div class="meta-box" style="grid-column: 1 / -1;">
            <div class="meta-label">Nota Akses / Mercu Tanda</div>
            <div class="meta-val" style="font-weight:500;">${escapeHtml(logger.location.accessNotes)}</div>
          </div>
        ` : ''}
      </div>

      <div class="section-divider" style="margin-bottom:12px;">Sejarah Kerosakan, Pengambilan Data &amp; Pembaikan (${records.length})</div>

      ${records.length === 0
        ? '<div class="empty-state"><strong>Tiada rekod kerosakan</strong><span>Unit ini beroperasi normal tanpa laporan gangguan.</span></div>'
        : `<div class="timeline">${records.map((rec) => {
            const photosBlock = (arr, label) => arr?.length ? `
              <div style="margin-top:8px;">
                <div style="font-size:11.5px;font-weight:600;color:var(--text-subtle);margin-bottom:4px;">${label}:</div>
                <div class="photo-preview">
                  ${arr.map((src, idx) => `<div class="photo-thumb" data-open-lightbox="${escapeHtml(src)}" data-lightbox-cap="${escapeHtml(label)} #${idx + 1}"><img src="${src}" alt="${escapeHtml(label)}" /></div>`).join('')}
                </div>
              </div>` : '';
            return `
              <div class="timeline-card status-${escapeHtml(rec.status)}">
                <div class="priority-top">
                  <div>
                    <strong>${escapeHtml(rec.faultType)}</strong>
                    <div class="priority-meta">
                      <span>🕒 ${formatDateTime(rec.faultDate)}</span>
                      ${rec.reportedBy ? `<span>👤 ${escapeHtml(rec.reportedBy)}</span>` : ''}
                    </div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${severityChip(rec.severity)}
                    ${statusBadge(rec.status)}
                  </div>
                </div>
                <p class="priority-desc" style="margin:8px 0;">${escapeHtml(rec.faultDescription)}</p>
                ${buildStepperHtml(rec)}
                <div class="phase-grid" style="margin-top:10px;">
                  <div class="phase-box ${rec.retrieved !== 'belum' ? 'phase-ok' : 'phase-warn'}">
                    <div class="phase-box-title">1. Pengambilan Data</div>
                    <p><strong>Status:</strong> ${escapeHtml(RETRIEVAL_LABELS[rec.retrieved] || 'Belum diambil')}</p>
                    <p><strong>Tarikh:</strong> ${formatDateTime(rec.retrievalDate)}</p>
                    <p><strong>Pegawai:</strong> ${escapeHtml(rec.retrievalBy || '—')}</p>
                    <p><strong>Jenis Logger:</strong> ${rec.loggerType ? `<span class="chip chip-info">${escapeHtml(rec.loggerType)}</span>` : '—'}</p>
                    <p><strong>DMA ID:</strong> ${rec.dmaId ? `<code>${escapeHtml(rec.dmaId)}</code>` : '—'}</p>
                    ${rec.dataFormat ? `<p><strong>Format:</strong> ${escapeHtml(rec.dataFormat)}</p>` : ''}
                    <p><strong>Status Unit:</strong> ${escapeHtml(UNIT_REMOVED_LABELS[rec.unitRemoved] || '—')}</p>
                    ${rec.retrievalLat && rec.retrievalLng ? `<p><strong>GPS:</strong> <code>${escapeHtml(rec.retrievalLat)}, ${escapeHtml(rec.retrievalLng)}</code> · <a href="${mapsUrl(rec.retrievalLat, rec.retrievalLng, rec.locationName)}" target="_blank" rel="noopener">Peta ↗</a></p>` : ''}
                    ${rec.retrievalNotes ? `<p><strong>Nota:</strong> ${escapeHtml(rec.retrievalNotes)}</p>` : ''}
                  </div>
                  <div class="phase-box ${rec.postDataVerified === 'normal' || rec.status === 'selesai' ? 'phase-ok' : ''}">
                    <div class="phase-box-title">3. Data Setelah Pembaikan</div>
                    <p><strong>Pengesahan:</strong> ${escapeHtml(VERIFIED_LABELS[rec.postDataVerified] || 'Belum diuji')}</p>
                    <p><strong>Tarikh Siap:</strong> ${formatDateTime(rec.repairDate)}</p>
                    <p><strong>Juruteknik:</strong> ${escapeHtml(rec.repairedBy || '—')}</p>
                    <p><strong>Tindakan:</strong> ${escapeHtml(rec.repairAction || '—')}</p>
                    <p><strong>Alat Ganti:</strong> ${escapeHtml(rec.partsReplaced || '—')}</p>
                    <p><strong>Bacaan Ujian:</strong> ${escapeHtml(rec.postReadingValue || '—')}</p>
                    ${rec.repairCost ? `<p><strong>Kos:</strong> RM ${escapeHtml(rec.repairCost)}</p>` : ''}
                    ${rec.repairNotes ? `<p><strong>Nota:</strong> ${escapeHtml(rec.repairNotes)}</p>` : ''}
                  </div>
                </div>
                ${photosBlock(rec.faultPhotos, 'Foto Kerosakan')}
                ${photosBlock(rec.repairPhotos, 'Foto Setelah Pembaikan')}
                <div class="fault-card-actions" style="margin-top:10px;">
                  <div class="btn-row">
                    <button class="btn btn-xs btn-secondary" data-edit-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" data-open-tab="0" type="button">Kemaskini Pengambilan</button>
                    <button class="btn btn-xs btn-secondary" data-edit-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" data-open-tab="1" type="button">Laporan Kerosakan</button>
                    <button class="btn btn-xs btn-primary" data-edit-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" data-open-tab="2" type="button">Kemaskini Pembaikan</button>
                  </div>
                  <button class="btn btn-xs btn-ghost text-danger" data-delete-fault="${escapeHtml(rec.id)}" data-logger-id="${escapeHtml(logger.id)}" type="button">Padam Rekod</button>
                </div>
              </div>
            `;
          }).join('')}</div>`
      }
    `;

    showModal('detailModal');
  }

  // Fault Form Modal
  function setFaultModalTab(idx) {
    currentTabIndex = Math.max(0, Math.min(TAB_IDS.length - 1, idx));
    document.querySelectorAll('.modal-tab').forEach((t, i) => t.classList.toggle('active', i === currentTabIndex));
    document.querySelectorAll('.tab-panel').forEach((p, i) => p.classList.toggle('active', i === currentTabIndex));
    document.getElementById('btnPrevTab').hidden = currentTabIndex === 0;
    document.getElementById('btnNextTab').hidden = currentTabIndex === TAB_IDS.length - 1;
    const formEl = document.getElementById('faultForm');
    if (formEl) formEl.scrollTop = 0;
  }

  function populateLoggerSelect(selectedId) {
    const sel = document.getElementById('fLoggerId');
    if (state.loggers.length === 0) {
      sel.innerHTML = '<option value="">— Sila tambah data logger dahulu —</option>';
      return;
    }
    sel.innerHTML = state.loggers.map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.id)} — ${escapeHtml(l.category)} (${escapeHtml(l.location.name)})</option>`).join('');
    if (selectedId && state.loggers.some((l) => l.id === selectedId)) sel.value = selectedId;
    updateFaultLoggerLocationPreview(false);
  }

  function updateFaultLoggerLocationPreview(overwriteInputs) {
    const id = document.getElementById('fLoggerId').value;
    const logger = state.loggers.find((l) => l.id === id);
    const hint = document.getElementById('fLoggerLocationPreview');
    if (!logger) {
      hint.textContent = '';
      return;
    }
    hint.textContent = `Wilayah berdaftar: ${logger.location.name}`;
    if (overwriteInputs || !document.getElementById('fLocationOverride').value) {
      document.getElementById('fLocationOverride').value = logger.location.name;
      document.getElementById('fLat').value = logger.location.lat || '';
      document.getElementById('fLng').value = logger.location.lng || '';
      document.getElementById('fRetrievalLat').value = logger.location.lat || '';
      document.getElementById('fRetrievalLng').value = logger.location.lng || '';
    }
    const knownTypes = ['Xilog+', 'Xilog 4G', 'Cello', 'i20'];
    const typeEl = document.getElementById('fLoggerType');
    if (typeEl && (overwriteInputs || !typeEl.value) && knownTypes.includes(logger.category)) {
      typeEl.value = logger.category;
    }
    const dmaEl = document.getElementById('fDmaId');
    if (dmaEl && (overwriteInputs || !dmaEl.value)) {
      dmaEl.value = logger.id;
    }
  }

  function renderPhotoPreviews(key, elId) {
    const el = document.getElementById(elId);
    const arr = pendingPhotos[key] || [];
    el.innerHTML = arr.map((src, idx) => `
      <div class="photo-thumb">
        <img src="${src}" alt="Lampiran ${idx + 1}" data-open-lightbox="${escapeHtml(src)}" data-lightbox-cap="Pratonton Foto" />
        <button class="photo-remove" type="button" data-remove-photo="${key}" data-photo-idx="${idx}" title="Buang foto">✕</button>
      </div>
    `).join('');
  }

  function openFaultModal(presetLoggerId = null, recordId = null, initialTab = 0) {
    if (state.loggers.length === 0) {
      showToast('Sila daftar sekurang-kurangnya satu data logger terlebih dahulu.', 'error');
      openLoggerModal();
      return;
    }

    document.getElementById('faultForm').reset();
    document.getElementById('fRecordId').value = '';
    pendingPhotos = { faultPhotos: [], repairPhotos: [] };
    populateLoggerSelect(presetLoggerId);

    const logger = state.loggers.find((l) => l.id === document.getElementById('fLoggerId').value);
    let existing = null;
    if (recordId && logger) {
      existing = (logger.records || []).find((r) => r.id === recordId);
    }

    if (existing) {
      document.getElementById('faultModalTitle').textContent = `Kemaskini Rekod Kerosakan — ${logger.id}`;
      document.getElementById('fRecordId').value = existing.id;
      document.getElementById('fLoggerId').disabled = true;
      document.getElementById('fRecordStatus').value = existing.status || 'rosak';
      document.getElementById('fSeverity').value = existing.severity || 'Sederhana';
      document.getElementById('fFaultDate').value = existing.faultDate || nowLocalInput();
      document.getElementById('fFaultType').value = existing.faultType || 'Tiada Isyarat / Offline';
      document.getElementById('fFaultDesc').value = existing.faultDescription || '';
      document.getElementById('fReportedBy').value = existing.reportedBy || '';
      document.getElementById('fLocationOverride').value = existing.locationName || logger.location.name;
      document.getElementById('fLat').value = existing.lat || '';
      document.getElementById('fLng').value = existing.lng || '';

      document.getElementById('fRetrieved').value = existing.retrieved || 'belum';
      document.getElementById('fRetrievalDate').value = existing.retrievalDate || '';
      document.getElementById('fRetrievalBy').value = existing.retrievalBy || '';
      document.getElementById('fUnitRemoved').value = existing.unitRemoved || 'kekal';
      document.getElementById('fLoggerType').value = existing.loggerType || '';
      document.getElementById('fDmaId').value = existing.dmaId || '';
      document.getElementById('fDataFormat').value = existing.dataFormat || '';
      document.getElementById('fRetrievalLat').value = existing.retrievalLat || '';
      document.getElementById('fRetrievalLng').value = existing.retrievalLng || '';
      document.getElementById('fRetrievalNotes').value = existing.retrievalNotes || '';

      document.getElementById('fPostVerified').value = existing.postDataVerified || 'belum';
      document.getElementById('fRepairDate').value = existing.repairDate || '';
      document.getElementById('fRepairedBy').value = existing.repairedBy || '';
      document.getElementById('fRepairCost').value = existing.repairCost || '';
      document.getElementById('fRepairAction').value = existing.repairAction || '';
      document.getElementById('fPartsReplaced').value = existing.partsReplaced || '';
      document.getElementById('fPostDataStart').value = existing.postDataStartDate || '';
      document.getElementById('fPostReading').value = existing.postReadingValue || '';
      document.getElementById('fPostInterval').value = existing.postInterval || '';
      document.getElementById('fRepairNotes').value = existing.repairNotes || '';

      pendingPhotos = {
        faultPhotos: [...(existing.faultPhotos || [])],
        repairPhotos: [...(existing.repairPhotos || [])],
      };
    } else {
      document.getElementById('faultModalTitle').textContent = 'Laporan Pengambilan Data Logger Baharu';
      document.getElementById('fLoggerId').disabled = false;
      document.getElementById('fRetrieved').value = 'ya';
      document.getElementById('fUnitRemoved').value = 'diambil';
      document.getElementById('fRetrievalDate').value = nowLocalInput();
      document.getElementById('fFaultDate').value = nowLocalInput();
      document.getElementById('fRecordStatus').value = 'diambil';
      document.getElementById('fSeverity').value = 'Tinggi';
      updateFaultLoggerLocationPreview(true);
    }

    renderPhotoPreviews('faultPhotos', 'fFaultPhotoPreview');
    renderPhotoPreviews('repairPhotos', 'fRepairPhotoPreview');

    setFaultModalTab(initialTab);
    showModal('faultModal');
  }

  function handleFaultSubmit(e) {
    e.preventDefault();
    const loggerId = document.getElementById('fLoggerId').value;
    const logger = state.loggers.find((l) => l.id === loggerId);
    if (!logger) {
      showToast('Sila pilih data logger.', 'error');
      return;
    }

    const rawDesc = document.getElementById('fFaultDesc').value.trim();
    const rawLoc = document.getElementById('fLocationOverride').value.trim();
    const desc = rawDesc || 'Menunggu laporan kerosakan terperinci selepas pengambilan data logger.';
    const locName = rawLoc || logger.location.name;

    let statusVal = document.getElementById('fRecordStatus').value;
    const retrievedVal = document.getElementById('fRetrieved').value;
    const verifiedVal = document.getElementById('fPostVerified').value;

    // Lifecycle driven by retrieval: stays open as an active fault report until repair is verified complete
    if (verifiedVal === 'normal' || statusVal === 'selesai') {
      statusVal = 'selesai';
    } else if (retrievedVal !== 'belum' && !['diambil', 'rosak', 'pembaikan'].includes(statusVal)) {
      statusVal = 'diambil';
    }

    const recordData = {
      id: document.getElementById('fRecordId').value || `REC-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: statusVal,
      severity: document.getElementById('fSeverity').value,
      faultDate: document.getElementById('fFaultDate').value || document.getElementById('fRetrievalDate').value || nowLocalInput(),
      faultType: document.getElementById('fFaultType').value,
      faultDescription: desc,
      reportedBy: document.getElementById('fReportedBy').value.trim() || document.getElementById('fRetrievalBy').value.trim(),
      locationName: locName,
      lat: document.getElementById('fLat').value.trim(),
      lng: document.getElementById('fLng').value.trim(),

      retrieved: retrievedVal,
      retrievalDate: document.getElementById('fRetrievalDate').value,
      retrievalBy: document.getElementById('fRetrievalBy').value.trim(),
      unitRemoved: document.getElementById('fUnitRemoved').value,
      loggerType: document.getElementById('fLoggerType').value,
      dmaId: document.getElementById('fDmaId').value.trim(),
      dataFormat: document.getElementById('fDataFormat').value,
      retrievalLat: document.getElementById('fRetrievalLat').value.trim(),
      retrievalLng: document.getElementById('fRetrievalLng').value.trim(),
      retrievalNotes: document.getElementById('fRetrievalNotes').value.trim(),

      postDataVerified: verifiedVal,
      repairDate: document.getElementById('fRepairDate').value,
      repairedBy: document.getElementById('fRepairedBy').value.trim(),
      repairCost: document.getElementById('fRepairCost').value,
      repairAction: document.getElementById('fRepairAction').value.trim(),
      partsReplaced: document.getElementById('fPartsReplaced').value.trim(),
      postDataStartDate: document.getElementById('fPostDataStart').value,
      postReadingValue: document.getElementById('fPostReading').value.trim(),
      postInterval: document.getElementById('fPostInterval').value.trim(),
      repairNotes: document.getElementById('fRepairNotes').value.trim(),

      faultPhotos: [...pendingPhotos.faultPhotos],
      repairPhotos: [...pendingPhotos.repairPhotos],
    };

    if (!Array.isArray(logger.records)) logger.records = [];
    const existingIdx = logger.records.findIndex((r) => r.id === recordData.id);
    if (existingIdx >= 0) {
      recordData.createdAt = logger.records[existingIdx].createdAt || recordData.createdAt;
      logger.records[existingIdx] = recordData;
    } else {
      logger.records.unshift(recordData);
    }

    // Update logger location if user supplied GPS
    const activeLat = recordData.retrievalLat || recordData.lat;
    const activeLng = recordData.retrievalLng || recordData.lng;
    if (activeLat && activeLng) {
      logger.location.lat = activeLat;
      logger.location.lng = activeLng;
    }
    syncLoggerStatus(logger);
    saveState();
    autoPushSheet({
      action: 'upsertRecord',
      dmaId: logger.id,
      logger: stripPhotosForSheet(logger),
      record: stripPhotosForSheet(recordData),
    });
    hideModal('faultModal');
    renderAll();
    if (!document.getElementById('detailModal').hidden) openLoggerDetail(logger.id);
    showToast(
      statusVal === 'selesai'
        ? 'Pembaikan disahkan — laporan kerosakan ditutup!'
        : (existingIdx >= 0 ? 'Rekod berjaya dikemaskini.' : 'Laporan pengambilan disimpan — status laporan kerosakan kini AKTIF.'),
      'success'
    );
  }

  // Logger Add/Edit Modal
  function openLoggerModal(editId = null) {
    document.getElementById('loggerForm').reset();
    document.getElementById('lOriginalId').value = '';
    const idInput = document.getElementById('lId');

    if (editId) {
      const l = state.loggers.find((x) => x.id === editId);
      if (!l) return;
      document.getElementById('loggerModalTitle').textContent = `Edit Data Logger — ${l.id}`;
      document.getElementById('lOriginalId').value = l.id;
      idInput.value = l.id;
      idInput.disabled = true;
      document.getElementById('lStatus').value = l.status;
      const catEl = document.getElementById('lCategory');
      catEl.value = Array.from(catEl.options).some((o) => o.value === l.category) ? l.category : 'Lain-lain';
      document.getElementById('lSerial').value = l.serialNo || '';
      const locEl = document.getElementById('lLocationName');
      locEl.value = Array.from(locEl.options).some((o) => o.value === l.location.name) ? l.location.name : 'WTGH1';
      document.getElementById('lLat').value = l.location.lat || '';
      document.getElementById('lLng').value = l.location.lng || '';
      document.getElementById('lAccessNotes').value = l.location.accessNotes || '';
    } else {
      document.getElementById('loggerModalTitle').textContent = 'Tambah Data Logger Baharu';
      idInput.disabled = false;
      idInput.value = '';
    }

    showModal('loggerModal');
  }

  function handleLoggerSubmit(e) {
    e.preventDefault();
    const originalId = document.getElementById('lOriginalId').value;
    const id = document.getElementById('lId').value.trim().toUpperCase();
    const locName = document.getElementById('lLocationName').value.trim();

    if (!id || !locName) {
      showToast('Sila lengkapkan semua medan wajib bertanda *.', 'error');
      return;
    }

    if (!originalId && state.loggers.some((l) => l.id.toUpperCase() === id)) {
      showToast(`DMA ID "${id}" telah wujud. Gunakan DMA ID lain.`, 'error');
      return;
    }

    const payload = {
      id,
      category: document.getElementById('lCategory').value,
      serialNo: document.getElementById('lSerial').value.trim(),
      status: document.getElementById('lStatus').value,
      location: {
        name: locName,
        lat: document.getElementById('lLat').value.trim(),
        lng: document.getElementById('lLng').value.trim(),
        accessNotes: document.getElementById('lAccessNotes').value.trim(),
      },
      lastUpdated: nowLocalInput(),
    };

    if (originalId) {
      const idx = state.loggers.findIndex((l) => l.id === originalId);
      if (idx >= 0) {
        state.loggers[idx] = { ...state.loggers[idx], ...payload, id: originalId };
      }
    } else {
      state.loggers.unshift({ ...payload, records: [] });
    }

    saveState();
    const savedLogger = state.loggers.find((l) => l.id === (originalId || id));
    if (savedLogger) autoPushSheet({ action: 'upsertLogger', logger: stripPhotosForSheet(savedLogger) });
    hideModal('loggerModal');
    renderAll();
    if (!document.getElementById('detailModal').hidden && originalId) openLoggerDetail(originalId);
    showToast(originalId ? 'Maklumat data logger dikemaskini.' : `Data logger ${id} berjaya ditambah.`, 'success');
  }

  // GPS Helper
  function captureGps(latId, lngId, btnEl) {
    if (!navigator.geolocation) {
      showToast('Pelayar ini tidak menyokong GPS/Geolocation.', 'error');
      return;
    }
    const origText = btnEl.textContent;
    btnEl.disabled = true;
    btnEl.textContent = 'Mengesan...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        document.getElementById(latId).value = pos.coords.latitude.toFixed(6);
        document.getElementById(lngId).value = pos.coords.longitude.toFixed(6);
        btnEl.disabled = false;
        btnEl.textContent = origText;
        showToast('Koordinat GPS berjaya diambil!', 'success');
      },
      (err) => {
        btnEl.disabled = false;
        btnEl.textContent = origText;
        showToast(`Gagal mendapatkan GPS: ${err.message}`, 'error');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  // Photo Compression
  function handlePhotoInput(inputEl, targetKey, previewElId) {
    const files = Array.from(inputEl.files || []);
    if (!files.length) return;
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      if ((pendingPhotos[targetKey]?.length || 0) >= 4) {
        showToast('Maksimum 4 foto bagi setiap bahagian.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) { height = Math.round((height * maxDim) / width); width = maxDim; }
            else { width = Math.round((width * maxDim) / height); height = maxDim; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
          pendingPhotos[targetKey].push(dataUrl);
          renderPhotoPreviews(targetKey, previewElId);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    inputEl.value = '';
  }

  // Exports
  function csvCell(v) {
    const s = String(v ?? '').replace(/"/g, '""');
    return `"${s}"`;
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportLoggersCsv() {
    const header = ['DMA ID', 'Brand / Jenis Logger', 'No. Siri', 'Status Terkini', 'Wilayah / Zon', 'Latitud', 'Longitud', 'Nota Akses', 'Bil. Rekod Aktif', 'Kemaskini Terakhir'];
    const rows = state.loggers.map((l) => [
      l.id, l.category, l.serialNo || '', STATUS_META[l.status]?.label || l.status,
      l.location.name, l.location.lat || '', l.location.lng || '',
      l.location.accessNotes || '',
      (l.records || []).filter((r) => r.status !== 'selesai').length,
      l.lastUpdated,
    ]);
    const csv = '\uFEFF' + [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
    downloadFile(csv, `status_data_logger_${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8;');
    showToast('Fail CSV status logger dimuat turun.', 'success');
  }

  function exportFaultsCsv() {
    const header = [
      'ID Rekod', 'DMA ID', 'Brand / Jenis Logger', 'Wilayah / Lokasi Kejadian', 'Latitud', 'Longitud',
      'Status Rekod', 'Keutamaan', 'Tarikh Kerosakan', 'Jenis Kerosakan', 'Penerangan Kerosakan', 'Dilaporkan Oleh',
      'Status Pengambilan Data', 'Tarikh Pengambilan', 'Pegawai Pengambil', 'Status Unit', 'Jenis Data Logger', 'DMA ID', 'Format Fail', 'Latitud Pengambilan', 'Longitud Pengambilan', 'Nota Pengambilan',
      'Pengesahan Selepas Pembaikan', 'Tarikh Siap Pembaikan', 'Dibaiki Oleh', 'Tindakan Pembaikan', 'Alat Ganti', 'Kos (RM)', 'Tarikh Mula Data Baharu', 'Bacaan Ujian Selepas Pembaikan', 'Sela Masa', 'Catatan Pengesahan',
    ];
    const rows = getAllFaultRecords().map(({ logger, rec }) => [
      rec.id, logger.id, logger.category, rec.locationName || logger.location.name, rec.lat || logger.location.lat, rec.lng || logger.location.lng,
      STATUS_META[rec.status]?.label || rec.status, rec.severity, rec.faultDate, rec.faultType, rec.faultDescription, rec.reportedBy,
      RETRIEVAL_LABELS[rec.retrieved] || rec.retrieved, rec.retrievalDate, rec.retrievalBy, UNIT_REMOVED_LABELS[rec.unitRemoved] || rec.unitRemoved, rec.loggerType || '', rec.dmaId || '', rec.dataFormat, rec.retrievalLat || '', rec.retrievalLng || '', rec.retrievalNotes,
      VERIFIED_LABELS[rec.postDataVerified] || rec.postDataVerified, rec.repairDate, rec.repairedBy, rec.repairAction, rec.partsReplaced, rec.repairCost, rec.postDataStartDate, rec.postReadingValue, rec.postInterval, rec.repairNotes,
    ]);
    const csv = '\uFEFF' + [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
    downloadFile(csv, `rekod_kerosakan_logger_${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8;');
    showToast('Fail CSV kerosakan & pembaikan dimuat turun.', 'success');
  }

  function exportJson() {
    downloadFile(JSON.stringify(state, null, 2), `loggertrack_backup_${new Date().toISOString().slice(0, 10)}.json`, 'application/json');
    showToast('Sandaran JSON berjaya dimuat turun.', 'success');
  }

  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed || !Array.isArray(parsed.loggers)) throw new Error('Format JSON tidak sah');
        state = parsed;
        saveState();
        renderAll();
        showToast('Data sandaran JSON berjaya dipulihkan!', 'success');
      } catch (err) {
        showToast(`Gagal import JSON: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file);
  }

  // Event Wiring
  function bindEvents() {
    // Navigation
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.goto));
    });

    // Primary CTAs
    ['btnQuickFaultSidebar', 'btnQuickFaultTop'].forEach((id) => {
      document.getElementById(id).addEventListener('click', () => openFaultModal());
    });
    ['btnAddLoggerTop', 'btnAddLoggerLoc'].forEach((id) => {
      document.getElementById(id).addEventListener('click', () => openLoggerModal());
    });

    // Demo Banner & Reset
    document.getElementById('btnClearDemo').addEventListener('click', () => {
      openConfirm(
        'Kosongkan Data Contoh?',
        'Semua data contoh akan dipadam supaya anda boleh mula memasukkan data logger sebenar anda.',
        () => {
          state = { isDemo: false, lastSaved: new Date().toISOString(), loggers: [] };
          saveState();
          renderAll();
          showToast('Data contoh telah dikosongkan.', 'success');
        }
      );
    });
    document.getElementById('btnResetDemoData').addEventListener('click', () => {
      openConfirm(
        'Muat Semula Data Contoh?',
        'Tindakan ini akan menggantikan data semasa dengan set data contoh Malaysia.',
        () => {
          state = createDemoState();
          saveState();
          renderAll();
          showToast('Data contoh telah dimuat semula.', 'success');
        }
      );
    });

    // Filters & Search
    document.getElementById('faultSearch').addEventListener('input', renderFaults);
    document.querySelectorAll('#faultFilterPills .pill').forEach((p) => {
      p.addEventListener('click', () => {
        faultFilter = p.dataset.faultFilter;
        renderFaults();
      });
    });

    document.getElementById('loggerSearch').addEventListener('input', renderLoggers);
    document.getElementById('loggerSort').addEventListener('change', renderLoggers);
    document.querySelectorAll('#loggerFilterPills .pill').forEach((p) => {
      p.addEventListener('click', () => {
        loggerStatusFilter = p.dataset.statusFilter;
        renderLoggers();
      });
    });
    document.getElementById('btnViewCards').addEventListener('click', () => { loggerViewMode = 'cards'; renderLoggers(); });
    document.getElementById('btnViewTable').addEventListener('click', () => { loggerViewMode = 'table'; renderLoggers(); });

    // Modal tabs & controls
    document.querySelectorAll('.modal-tab').forEach((tab, idx) => {
      tab.addEventListener('click', () => setFaultModalTab(idx));
    });
    document.getElementById('btnPrevTab').addEventListener('click', () => setFaultModalTab(currentTabIndex - 1));
    document.getElementById('btnNextTab').addEventListener('click', () => setFaultModalTab(currentTabIndex + 1));

    document.getElementById('fLoggerId').addEventListener('change', () => updateFaultLoggerLocationPreview(true));
    document.getElementById('faultForm').addEventListener('submit', handleFaultSubmit);
    document.getElementById('loggerForm').addEventListener('submit', handleLoggerSubmit);

    document.getElementById('btnGetFaultGps').addEventListener('click', (e) => captureGps('fLat', 'fLng', e.currentTarget));
    document.getElementById('btnGetRetrievalGps').addEventListener('click', (e) => captureGps('fRetrievalLat', 'fRetrievalLng', e.currentTarget));
    document.getElementById('btnCopyFaultGpsToRetrieval').addEventListener('click', () => {
      const id = document.getElementById('fLoggerId').value;
      const logger = state.loggers.find((l) => l.id === id);
      const lat = logger?.location?.lat || document.getElementById('fLat').value.trim();
      const lng = logger?.location?.lng || document.getElementById('fLng').value.trim();
      document.getElementById('fRetrievalLat').value = lat;
      document.getElementById('fRetrievalLng').value = lng;
      showToast('GPS berdaftar logger disalin ke Pengambilan Data.', 'success');
    });
    document.getElementById('btnGetLoggerGps').addEventListener('click', (e) => captureGps('lLat', 'lLng', e.currentTarget));

    document.getElementById('fFaultPhotoInput').addEventListener('change', (e) => handlePhotoInput(e.target, 'faultPhotos', 'fFaultPhotoPreview'));
    document.getElementById('fRepairPhotoInput').addEventListener('change', (e) => handlePhotoInput(e.target, 'repairPhotos', 'fRepairPhotoPreview'));

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => hideModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) hideModal(backdrop.id);
      });
    });

    // Confirm Modal
    document.getElementById('btnConfirmCancel').addEventListener('click', () => {
      confirmCallback = null;
      hideModal('confirmModal');
    });
    document.getElementById('btnConfirmOk').addEventListener('click', () => {
      const fn = confirmCallback;
      confirmCallback = null;
      hideModal('confirmModal');
      if (typeof fn === 'function') fn();
    });

    // Lightbox
    document.getElementById('lightboxClose').addEventListener('click', () => {
      document.getElementById('lightbox').hidden = true;
    });
    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') document.getElementById('lightbox').hidden = true;
    });

    // Exports
    document.getElementById('btnSheetSaveTest').addEventListener('click', async () => {
      const url = document.getElementById('sheetUrlInput').value.trim();
      const token = document.getElementById('sheetTokenInput').value;
      const autoSync = document.getElementById('sheetAutoSyncInput').checked;
      if (!url || !url.startsWith('https://')) {
        showToast('Sila masukkan URL Web App Google Apps Script yang sah (https://...).', 'error');
        return;
      }
      sheetConfig.url = url;
      sheetConfig.token = token;
      sheetConfig.autoSync = autoSync;
      saveSheetConfig();
      const ok = await sheetPull(false);
      if (ok && state.loggers.length === 0) {
        showToast('Sambungan berjaya! Sheet masih kosong — anda boleh mula tambah data atau klik Hantar Semua.', 'success');
      }
    });
    document.getElementById('sheetAutoSyncInput').addEventListener('change', (e) => {
      sheetConfig.autoSync = e.target.checked;
      saveSheetConfig();
      showToast(sheetConfig.autoSync ? 'Segerak automatik diaktifkan.' : 'Segerak automatik dimatikan.', 'success');
    });
    document.getElementById('btnSheetPull').addEventListener('click', () => {
      sheetPull(false);
    });
    document.getElementById('btnSheetPushAll').addEventListener('click', () => {
      if (!sheetConfig.url) {
        showToast('Sila simpan URL Google Apps Script terlebih dahulu.', 'error');
        return;
      }
      openConfirm(
        'Hantar Semua Data ke Google Sheets?',
        `Tindakan ini akan menggantikan kandungan Google Sheets dengan ${state.loggers.length} rekod data logger semasa dari peranti ini.`,
        async () => {
          const clean = state.loggers.map(stripPhotosForSheet);
          const ok = await sheetPost({ action: 'syncAll', loggers: clean }, false);
          if (ok) showToast('Semua data berjaya dihantar ke Google Sheets!', 'success');
        }
      );
    });
    document.getElementById('btnSheetDisconnect').addEventListener('click', () => {
      if (!sheetConfig.url) return;
      openConfirm(
        'Putuskan Sambungan Google Sheets?',
        'Data tempatan pada peranti ini tidak akan dipadam. Anda boleh sambung semula bila-bila masa.',
        () => {
          sheetConfig = { url: '', token: '', autoSync: true, lastSync: '', sheetName: '' };
          saveSheetConfig();
          renderSheetConfigInputs();
          showToast('Sambungan Google Sheets diputuskan.', 'success');
        }
      );
    });

    document.getElementById('btnExportLoggersCsv').addEventListener('click', exportLoggersCsv);
    document.getElementById('btnExportFaultsCsv').addEventListener('click', exportFaultsCsv);
    document.getElementById('btnExportJson').addEventListener('click', exportJson);
    document.getElementById('inputImportJson').addEventListener('change', (e) => {
      importJson(e.target.files?.[0]);
      e.target.value = '';
    });
    document.getElementById('btnPrintReport').addEventListener('click', () => {
      renderReports();
      window.print();
    });

    // Global delegated clicks
    document.body.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('[data-view-logger]');
      if (viewBtn) {
        openLoggerDetail(viewBtn.dataset.viewLogger);
        return;
      }

      const newFaultFor = e.target.closest('[data-new-fault-for]');
      if (newFaultFor) {
        openFaultModal(newFaultFor.dataset.newFaultFor, null, 0);
        return;
      }

      const editFault = e.target.closest('[data-edit-fault]');
      if (editFault) {
        const tabIdx = parseInt(editFault.dataset.openTab || '0', 10);
        openFaultModal(editFault.dataset.loggerId, editFault.dataset.editFault, tabIdx);
        return;
      }

      const delFault = e.target.closest('[data-delete-fault]');
      if (delFault) {
        const loggerId = delFault.dataset.loggerId;
        const recId = delFault.dataset.deleteFault;
        openConfirm('Padam Rekod Kerosakan?', 'Rekod ini (termasuk data pengambilan & pembaikan) akan dipadam kekal.', () => {
          const logger = state.loggers.find((l) => l.id === loggerId);
          if (!logger) return;
          logger.records = (logger.records || []).filter((r) => r.id !== recId);
          syncLoggerStatus(logger);
          saveState();
          autoPushSheet({
            action: 'deleteRecord',
            recordId: recId,
            logger: stripPhotosForSheet(logger),
          });
          renderAll();
          if (!document.getElementById('detailModal').hidden) openLoggerDetail(loggerId);
          showToast('Rekod kerosakan dipadam.', 'success');
        });
        return;
      }

      const dAddFault = e.target.closest('[data-detail-add-fault]');
      if (dAddFault) {
        openFaultModal(dAddFault.dataset.detailAddFault, null, 0);
        return;
      }

      const dEditLogger = e.target.closest('[data-detail-edit-logger]');
      if (dEditLogger) {
        openLoggerModal(dEditLogger.dataset.detailEditLogger);
        return;
      }

      const dDelLogger = e.target.closest('[data-detail-del-logger]');
      if (dDelLogger) {
        const id = dDelLogger.dataset.detailDelLogger;
        openConfirm(`Padam Data Logger ${id}?`, 'Semua rekod kerosakan yang berkaitan dengan unit ini juga akan dipadam.', () => {
          state.loggers = state.loggers.filter((l) => l.id !== id);
          saveState();
          autoPushSheet({ action: 'deleteLogger', id });
          hideModal('detailModal');
          renderAll();
          showToast(`Data logger ${id} dipadam.`, 'success');
        });
        return;
      }

      const copyBtn = e.target.closest('[data-copy-coords]');
      if (copyBtn) {
        const txt = copyBtn.dataset.copyCoords;
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(txt).then(() => showToast(`Koordinat disalin: ${txt}`, 'success'));
        } else {
          showToast(`Koordinat: ${txt}`);
        }
        return;
      }

      const remPhoto = e.target.closest('[data-remove-photo]');
      if (remPhoto) {
        const key = remPhoto.dataset.removePhoto;
        const idx = parseInt(remPhoto.dataset.photoIdx, 10);
        pendingPhotos[key].splice(idx, 1);
        const mapId = { faultPhotos: 'fFaultPhotoPreview', repairPhotos: 'fRepairPhotoPreview' };
        renderPhotoPreviews(key, mapId[key]);
        return;
      }

      const lb = e.target.closest('[data-open-lightbox]');
      if (lb) {
        document.getElementById('lightboxImg').src = lb.dataset.openLightbox;
        document.getElementById('lightboxCaption').textContent = lb.dataset.lightboxCap || '';
        document.getElementById('lightbox').hidden = false;
      }
    });

    // Keyboard ESC closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!document.getElementById('lightbox').hidden) {
        document.getElementById('lightbox').hidden = true;
        return;
      }
      const openModals = Array.from(document.querySelectorAll('.modal-backdrop:not([hidden])'))
        .sort((a, b) => (parseInt(getComputedStyle(a).zIndex, 10) || 0) - (parseInt(getComputedStyle(b).zIndex, 10) || 0));
      if (openModals.length) hideModal(openModals[openModals.length - 1].id);
    });
  }

  // Register Service Worker for offline PWA support
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  bindEvents();
  renderAll();
  renderSheetConfigInputs();
  if (sheetConfig.url && sheetConfig.autoSync !== false) {
    sheetPull(true);
  }
})();
