import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import firebaseConfig from './firebase-applet-config.json';

export const SHEETS_SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

const SHEETS_API_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';
const GSHEETS_META_STORAGE_KEY = 'stone_mine_gsheets_meta_v1';

export const RECORDS_TAB = 'Records';
export const OPTIONS_TAB = 'DropdownOptions';

export const RECORD_HEADERS = [
  'id',
  'record_date',
  'truck_number',
  'quarry_name',
  'stone_size',
  'kyin',
  'kiln_number',
  'remark',
  'created_at',
];

export const OPTION_HEADERS = ['id', 'category', 'value'];

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
SHEETS_SCOPES.forEach((scope) => provider.addScope(scope));

// Access token is cached strictly in memory (never stored in localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken = null;

export class GoogleAuthExpiredError extends Error {
  constructor(message = 'Google session expired') {
    super(message);
    this.name = 'GoogleAuthExpiredError';
    this.status = 401;
  }
}

export function initGoogleAuth(onAuthSuccess, onAuthFailure) {
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure(user);
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure(null);
    }
  });
}

export async function googleSignIn() {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential || !credential.accessToken) {
      throw new Error('Failed to obtain Google Sheets access token');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function googleSignOut() {
  cachedAccessToken = null;
  await signOut(auth);
}

export function clearCachedAccessToken() {
  cachedAccessToken = null;
}

const SPREADSHEET_ID_PATTERN = /^[a-zA-Z0-9-_]{15,}$/;

export function isValidSpreadsheetId(id) {
  return SPREADSHEET_ID_PATTERN.test(String(id || '').trim());
}

// Store only non-sensitive spreadsheet metadata (never access tokens)
export function loadLinkedSheetMeta() {
  try {
    const raw = localStorage.getItem(GSHEETS_META_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const cleanId = String(parsed.spreadsheetId || '').trim();
    if (!isValidSpreadsheetId(cleanId)) return null;
    return {
      spreadsheetId: cleanId,
      spreadsheetTitle: String(parsed.spreadsheetTitle || '').trim(),
      lastSyncAt: String(parsed.lastSyncAt || '').trim(),
    };
  } catch {
    return null;
  }
}

export function saveLinkedSheetMeta(meta) {
  try {
    const cleanId = String(meta?.spreadsheetId || '').trim();
    if (!meta || !isValidSpreadsheetId(cleanId)) {
      localStorage.removeItem(GSHEETS_META_STORAGE_KEY);
      return;
    }
    localStorage.setItem(
      GSHEETS_META_STORAGE_KEY,
      JSON.stringify({
        spreadsheetId: cleanId,
        spreadsheetTitle: String(meta.spreadsheetTitle || '').trim(),
        lastSyncAt: String(meta.lastSyncAt || '').trim(),
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function extractSpreadsheetId(rawInput) {
  const input = String(rawInput || '').trim();
  if (!input) return '';
  const urlMatch = input.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch && urlMatch[1] && isValidSpreadsheetId(urlMatch[1])) return urlMatch[1];
  if (isValidSpreadsheetId(input)) return input;
  return '';
}

async function sheetsFetch(path, options = {}) {
  if (!cachedAccessToken) {
    throw new GoogleAuthExpiredError('Not signed in to Google');
  }

  const headers = {
    Authorization: `Bearer ${cachedAccessToken}`,
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(`${SHEETS_API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    cachedAccessToken = null;
    throw new GoogleAuthExpiredError('Google Sheets access token expired');
  }

  if (!response.ok) {
    let message = response.statusText || 'Google Sheets API request failed';
    try {
      const errBody = await response.json();
      if (errBody?.error?.message) {
        message = errBody.error.message;
      }
    } catch {
      // Ignore non-JSON error body
    }
    const err = new Error(message);
    err.status = response.status;
    throw err;
  }

  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function fetchSpreadsheetMeta(spreadsheetId) {
  const id = encodeURIComponent(spreadsheetId);
  const data = await sheetsFetch(`/${id}?fields=spreadsheetId,properties.title,sheets.properties(sheetId,title)`);
  const title = data?.properties?.title || spreadsheetId;
  const sheetTitles = Array.isArray(data?.sheets)
    ? data.sheets.map((s) => s?.properties?.title).filter(Boolean)
    : [];
  return {
    spreadsheetId: data?.spreadsheetId || spreadsheetId,
    title,
    sheetTitles,
  };
}

export async function createBackupSpreadsheet(title = 'ကျောက်စာရင်း Backup') {
  const payload = {
    properties: { title },
    sheets: [
      {
        properties: {
          title: RECORDS_TAB,
          gridProperties: { frozenRowCount: 1 },
        },
      },
      {
        properties: {
          title: OPTIONS_TAB,
          gridProperties: { frozenRowCount: 1 },
        },
      },
    ],
  };

  const created = await sheetsFetch('', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  const spreadsheetId = String(created?.spreadsheetId || '').trim();
  if (!isValidSpreadsheetId(spreadsheetId)) {
    throw new Error('Failed to obtain valid spreadsheetId from Google Sheets');
  }
  const actualTitle = created?.properties?.title || title;

  // Write initial header rows
  await sheetsFetch(`/${encodeURIComponent(spreadsheetId)}/values:batchUpdate`, {
    method: 'POST',
    body: JSON.stringify({
      valueInputOption: 'RAW',
      data: [
        { range: `'${RECORDS_TAB}'!A1`, values: [RECORD_HEADERS] },
        { range: `'${OPTIONS_TAB}'!A1`, values: [OPTION_HEADERS] },
      ],
    }),
  });

  return { spreadsheetId, title: actualTitle, sheetTitles: [RECORDS_TAB, OPTIONS_TAB] };
}

async function ensureBackupTabs(spreadsheetId, existingTitles) {
  const requests = [];
  if (!existingTitles.includes(RECORDS_TAB)) {
    requests.push({
      addSheet: {
        properties: {
          title: RECORDS_TAB,
          gridProperties: { frozenRowCount: 1 },
        },
      },
    });
  }
  if (!existingTitles.includes(OPTIONS_TAB)) {
    requests.push({
      addSheet: {
        properties: {
          title: OPTIONS_TAB,
          gridProperties: { frozenRowCount: 1 },
        },
      },
    });
  }

  if (requests.length > 0) {
    await sheetsFetch(`/${encodeURIComponent(spreadsheetId)}:batchUpdate`, {
      method: 'POST',
      body: JSON.stringify({ requests }),
    });
  }
}

export async function pushBackupToSheet(spreadsheetId, records, flattenedOptions) {
  const meta = await fetchSpreadsheetMeta(spreadsheetId);
  await ensureBackupTabs(spreadsheetId, meta.sheetTitles);

  const encodedId = encodeURIComponent(spreadsheetId);

  // Clear existing data in backup tabs before writing the fresh snapshot
  await sheetsFetch(`/${encodedId}/values:batchClear`, {
    method: 'POST',
    body: JSON.stringify({
      ranges: [`'${RECORDS_TAB}'`, `'${OPTIONS_TAB}'`],
    }),
  });

  const recordRows = [
    RECORD_HEADERS,
    ...records.map((rec) => [
      rec.id ?? '',
      rec.record_date ?? '',
      rec.truck_number ?? '',
      rec.quarry_name ?? '',
      rec.stone_size ?? '',
      rec.kyin ?? '',
      rec.kiln_number ?? '',
      rec.remark ?? '',
      rec.created_at ?? '',
    ]),
  ];

  const optionRows = [
    OPTION_HEADERS,
    ...flattenedOptions.map((opt) => [opt.id ?? '', opt.category ?? '', opt.value ?? '']),
  ];

  await sheetsFetch(`/${encodedId}/values:batchUpdate`, {
    method: 'POST',
    body: JSON.stringify({
      valueInputOption: 'RAW',
      data: [
        { range: `'${RECORDS_TAB}'!A1`, values: recordRows },
        { range: `'${OPTIONS_TAB}'!A1`, values: optionRows },
      ],
    }),
  });

  return {
    spreadsheetId: meta.spreadsheetId,
    title: meta.title,
    syncedAt: new Date().toISOString(),
  };
}

const ALLOWED_RECORD_HEADERS = new Set(RECORD_HEADERS);
const ALLOWED_OPTION_HEADERS = new Set(OPTION_HEADERS);

function rowsToObjects(rows, allowedHeaders) {
  if (!Array.isArray(rows) || rows.length < 2) return [];
  const headers = rows[0].map((h) => String(h ?? '').trim());
  const objects = [];

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    if (!Array.isArray(row) || row.every((cell) => String(cell ?? '').trim() === '')) {
      continue;
    }
    const obj = Object.create(null);
    headers.forEach((header, idx) => {
      if (header && allowedHeaders.has(header)) {
        obj[header] = row[idx] !== undefined && row[idx] !== null ? row[idx] : '';
      }
    });
    objects.push(obj);
  }
  return objects;
}

export async function pullBackupFromSheet(spreadsheetId) {
  const meta = await fetchSpreadsheetMeta(spreadsheetId);
  const rangesToFetch = [];
  const hasRecordsTab = meta.sheetTitles.includes(RECORDS_TAB);
  const hasOptionsTab = meta.sheetTitles.includes(OPTIONS_TAB);

  if (hasRecordsTab) rangesToFetch.push(`'${RECORDS_TAB}'`);
  if (hasOptionsTab) rangesToFetch.push(`'${OPTIONS_TAB}'`);

  if (rangesToFetch.length === 0) {
    return {
      title: meta.title,
      records: [],
      dropdownOptions: [],
      missingTabs: true,
    };
  }

  const query = rangesToFetch.map((r) => `ranges=${encodeURIComponent(r)}`).join('&');
  const data = await sheetsFetch(
    `/${encodeURIComponent(spreadsheetId)}/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&${query}`
  );

  const valueRanges = Array.isArray(data?.valueRanges) ? data.valueRanges : [];
  let recordRows = [];
  let optionRows = [];
  let cursor = 0;

  if (hasRecordsTab) {
    recordRows = valueRanges[cursor]?.values || [];
    cursor += 1;
  }
  if (hasOptionsTab) {
    optionRows = valueRanges[cursor]?.values || [];
  }

  return {
    title: meta.title,
    records: rowsToObjects(recordRows, ALLOWED_RECORD_HEADERS),
    dropdownOptions: rowsToObjects(optionRows, ALLOWED_OPTION_HEADERS),
    missingTabs: false,
  };
}
