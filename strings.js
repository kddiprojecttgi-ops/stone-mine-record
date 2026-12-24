export const STRINGS = {
  // App & Header
  appTitle: 'ကျောက်စာရင်း',
  shortcutStoneCalc: 'ကျောက်ဖိုးတွက်ရန်',
  shortcutRecordsTable: 'ငွေရှင်းပြီးမှတ်တမ်း',
  shortcutManageDropdowns: 'စာရင်းများစီမံခန့်ခွဲရန်',
  shortcutBottomAddRecord: 'မှတ်တမ်းအသစ်ထည့်ရန်',
  shortcutBottomRecordsTable: 'မှတ်တမ်းဇယား',
  reloadPageBtn: 'ပြန်လည်စတင်မည်',
  connectionConnecting: 'အင်တာနက်ချိတ်ဆက်နေသည် (ချိတ်မရလျှင် VPN သုံးပါ)',
  connectionConnected: 'အင်တာနက်ချိတ်ဆက်ပြီးပြီ',
  printPdfBtn: 'PDF ထုတ်မည် / Print',

  // Months for DD-MMM-YYYY date display (e.g., 20-Jan-2026)
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],

  // Field Labels (shared across forms & table)
  fields: {
    no: 'No',
    date: 'နေ့စွဲ',
    truckNumber: 'ကားနံပါတ်',
    quarryName: 'ကျောက်ကွင်း',
    stoneSize: 'ကျောက်ဆိုဒ်',
    kyin: 'ကျင်း',
    kilnNumber: 'ဖိုနံပါတ်',
    remark: 'မှတ်ချက်',
    actions: 'လုပ်ဆောင်ချက်',
  },

  // Add Record Form (Above Table)
  addRecordTitle: 'မှတ်တမ်းအသစ် ထည့်သွင်းရန်',
  selectPlaceholder: '-- ရွေးချယ်ပါ --',
  noOptionsHint: 'Dropdown စာရင်းမရှိသေးပါ — အောက်တွင် ထည့်ပါ',
  remarkPlaceholder: 'မှတ်ချက် ရေးရန် (မထည့်လည်းရသည်)',
  addRecordBtn: 'မှတ်တမ်းသိမ်းမည်',
  resetFormBtn: 'ပြန်ရှင်းမည်',

  // Table & Toolbar
  recordsTitle: 'မှတ်တမ်းများ စာရင်း',
  clearedRecordsTitle: 'ငွေရှင်းပြီးမှတ်တမ်း',
  clearedRecordsEmpty: 'ငွေရှင်းပြီးမှတ်တမ်း မရှိသေးပါ',
  showingPrefix: 'ပြသနေသည် -',
  showingOf: '/',
  showingSuffix: 'ကြောင်း',
  prevPageBtn: 'ရှေ့သို့',
  nextPageBtn: 'နောက်သို့',
  pageIndicator: 'စာမျက်နှာ',
  clearFiltersBtn: 'စစ်ထုတ်မှု ရှင်းမည်',
  loadingRecords: 'မှတ်တမ်းများ ရယူနေပါသည်...',
  emptyRecordsTitle: 'မှတ်တမ်း မရှိသေးပါ',
  emptyRecordsDesc: 'အထက်ပါ ဖောင်မှတစ်ဆင့် ပထမဆုံး ကျောက်မိုင်းမှတ်တမ်းကို ထည့်သွင်းပါ။',
  emptyFilteredTitle: 'ရှာဖွေမှုနှင့် ကိုက်ညီသော မှတ်တမ်း မတွေ့ပါ',
  emptyFilteredDesc: 'စစ်ထုတ်ထားသော စာသားများကို ပြင်ဆင်ပါ သို့မဟုတ် စစ်ထုတ်မှုအားလုံးကို ရှင်းလင်းပါ။',

  // Column Filter Dropdown Labels
  filterAllOption: 'အားလုံး',
  filterSelectedSuffix: 'ခု ရွေးထား',
  filterNoItems: 'ရွေးချယ်စရာ မရှိပါ',
  filterDateStart: 'မှ',
  filterDateEnd: 'ထိ',

  // Row Actions
  editBtn: 'ပြင်မည်',
  deleteBtn: 'ဖျက်မည်',

  // Stone Cost Calculator Section (Under Table)
  stoneCalcTitle: 'ကျောက်ဖိုးတွက်ရန်',
  stoneCalcDesc: 'လက်ရှိ မှတ်တမ်းဇယားမှ စစ်ထုတ်ထားသော စာရင်းများကိုသာ အခြေခံ၍ အလိုအလျောက် တွက်ချက်ပေးပါသည်။',
  calcPrice6x9Label: '6x9 ဈေး',
  calcPrice2x4Label: '2x4 ဈေး',
  calcCount6x9HalfLabel: '6x9 စီးရေ (၁ကျင်းခွဲ)',
  calcCount6x9TwoLabel: '6x9 စီးရေ (၂ကျင်း)',
  calcCost6x9Label: '6x9 ဖိုး',
  calcCount2x4HalfLabel: '2x4 စီးရေ (၁ကျင်းခွဲ)',
  calcCount2x4TwoLabel: '2x4 စီးရေ (၂ကျင်း)',
  calcCost2x4Label: '2x4 ဖိုး',
  calcTotalCostLabel: 'စုစုပေါင်း',
  calcCurrencyUnit: 'ကျပ်',
  calcTripsSuffix: 'စီး',

  // Dropdown Management Section (Under Table)
  dropdownSectionTitle: 'Dropdown ရွေးချယ်စရာများ စီမံခန့်ခွဲရန်',
  dropdownSectionDesc: 'အထက်ပါ Dropdown မီနူးများတွင် ပေါ်လာမည့် စာရင်းအသစ်များ ထည့်သွင်းခြင်းနှင့် မလိုအပ်သည်များကို ဖျက်ခြင်း ပြုလုပ်နိုင်ပါသည်။',
  expandDropdownsBtn: 'ဖွင့်မည်',
  collapseDropdownsBtn: 'ပိတ်မည်',
  dropdownInputPlaceholders: {
    truckNumber: 'ကားနံပါတ် အသစ်ထည့်ရန်',
    quarryName: 'ကျောက်ကွင်း အသစ်ထည့်ရန်',
    stoneSize: 'ကျောက်ဆိုဒ် အသစ်ထည့်ရန်',
    kyin: 'ကျင်း အသစ်ထည့်ရန်',
    kilnNumber: 'ဖိုနံပါတ် အသစ်ထည့်ရန်',
  },
  addItemBtn: 'ထည့်မည်',
  noDropdownItems: 'စာရင်း မရှိသေးပါ',
  deleteItemAriaPrefix: 'ဖျက်ရန် -',

  // Backup & Restore Section (Under Dropdown Section)
  backupSectionTitle: 'Backup & Restore',
  backupDownloadDesc: 'မှတ်တမ်းများနှင့် Dropdown ရွေးချယ်စရာများအားလုံးကို Portable JSON backup ဖိုင်အဖြစ် ဒေါင်းလုဒ်လုပ်ပါ။',
  backupDownloadBtn: 'Download Full Backup',
  backupRestoreDesc: 'ယခင်သိမ်းဆည်းထားသော JSON backup ဖိုင်ကို ရွေးချယ်ပါ။ ရှိပြီးသား မှတ်တမ်းတူများကို အလိုအလျောက် ကျော်သွားပါမည်။',
  backupRestoreBtn: 'Restore from Backup File',
  backupRestoringBtn: 'Restore လုပ်နေသည်...',
  backupPostgresNote: 'PostgreSQL အတွက် အလိုအလျောက် Backup နှင့် Point-in-time Recovery များကို Supabase project dashboard တွင် သီးခြားစီမံနိုင်ပါသည်။',
  gsheetsTitle: 'Google Sheets Backup & Sync',
  gsheetsDesc: 'Google အကောင့်ဖြင့် ချိတ်ဆက်ပြီး မှတ်တမ်းများနှင့် Dropdown စာရင်းများကို Google Sheets တွင် သိမ်းဆည်း/ပြန်လည်ရယူနိုင်ပါသည်။',
  gsheetsSignOutBtn: 'ချိတ်ဆက်မှု ဖြုတ်မည်',
  gsheetsLinkedLabel: 'ချိတ်ဆက်ထားသော Sheet:',
  gsheetsUnlinkBtn: 'Sheet ဖြုတ်မည်',
  gsheetsLinkPlaceholder: 'Google Sheets URL သို့မဟုတ် Spreadsheet ID ထည့်ပါ',
  gsheetsLinkBtn: 'ချိတ်ဆက်မည်',
  gsheetsCreateBtn: 'Google Sheet အသစ်ဖန်တီးမည်',
  gsheetsBackupBtn: 'Google Sheets သို့ Backup တင်မည်',
  gsheetsRestoreBtn: 'Google Sheets မှ Restore ဆွဲယူမည်',
  gsheetsSyncingBtn: 'လုပ်ဆောင်နေသည်...',
  gsheetsLastSyncPrefix: 'နောက်ဆုံး Sync လုပ်ခဲ့ချိန်:',
  gsheetsBackupConfirmTitle: 'Google Sheets သို့ Backup တင်ရန် အတည်ပြုပါ',
  gsheetsBackupConfirmBtn: 'Backup တင်မည်',
  gsheetsRestoreConfirmTitle: 'Google Sheets မှ Restore ဆွဲယူရန် အတည်ပြုပါ',
  gsheetsRestoreConfirmBtn: 'Restore ဆွဲယူမည်',

  // Edit Modal
  editModalTitle: 'မှတ်တမ်း ပြင်ဆင်ရန်',
  saveChangesBtn: 'ပြင်ဆင်မှု သိမ်းမည်',
  cancelBtn: 'မလုပ်တော့ပါ',

  // Delete Confirmation Modals
  deleteRecordTitle: 'မှတ်တမ်း ဖျက်ရန် အတည်ပြုပါ',
  deleteRecordConfirm: 'ဤမှတ်တမ်းကို ဖျက်လိုသည်မှာ သေချာပါသလား? ဖျက်ပြီးပါက ပြန်ယူ၍ မရနိုင်ပါ။',
  deleteOptionTitle: 'Dropdown စာရင်း ဖျက်ရန်',
  deleteOptionConfirmPrefix: 'ရွေးချယ်ထားသော',
  deleteOptionConfirmSuffix: 'စာရင်းမှ ဖျက်လိုသည်မှာ သေချာပါသလား?',
  confirmDeleteBtn: 'ဖျက်မည်',

  // Print Report
  printReportTitle: 'ကျောက်မိုင်း မှတ်တမ်းစာရင်း (Stone Mine Record)',
  printGeneratedOn: 'ထုတ်ယူသည့်နေ့စွဲ',
  printTotalRows: 'စုစုပေါင်း စာရင်း',
  printActiveFilters: 'စစ်ထုတ်မှု',
  printAllRecords: 'မှတ်တမ်းအားလုံး',

  // Supabase Setup Notice (only shown if Supabase tables are not initialized yet)
  supabaseNoticeTitle: 'Supabase ဇယားများ မတွေ့သေးပါ (Local Mode ဖြင့် ယာယီသိမ်းဆည်းနေသည်)',
  supabaseNoticeDesc: 'သင့် Supabase project တွင် stone_records နှင့် stone_dorpdown_options ဇယားများ မဖန်တီးရသေးပါ။ Supabase SQL Editor တွင် SQL run ပြီးပါက "ပြန်လည်ချိတ်ဆက်မည်" ကို နှိပ်ပါ။',
  retrySyncBtn: 'ပြန်လည်ချိတ်ဆက်မည်',
  copySqlBtn: 'SQL Code ကူးယူမည်',
  copiedSqlMsg: 'SQL Code ကို Clipboard သို့ ကူးယူပြီးပါပြီ။',

  // Validation & Notifications
  messages: {
    requiredFields: 'နေ့စွဲ၊ ကားနံပါတ်၊ ကျောက်ကွင်း၊ ကျောက်ဆိုဒ်၊ ကျင်း နှင့် ဖိုနံပါတ်တို့ကို ပြည့်စုံစွာ ရွေးချယ်ပါ။',
    recordAdded: 'မှတ်တမ်းအသစ်ကို အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ။',
    recordUpdated: 'မှတ်တမ်းကို အောင်မြင်စွာ ပြင်ဆင်ပြီးပါပြီ။',
    recordDeleted: 'မှတ်တမ်းကို ဖျက်သိမ်းပြီးပါပြီ။',
    optionEmpty: 'ထည့်သွင်းလိုသော စာသားကို ရိုက်ထည့်ပါ။',
    optionDuplicate: 'ဤစာရင်းသည် ရှိပြီးသား ဖြစ်ပါသည်။',
    optionAdded: 'Dropdown စာရင်းအသစ် ထည့်သွင်းပြီးပါပြီ။',
    optionDeleted: 'Dropdown စာရင်းမှ ဖျက်သိမ်းပြီးပါပြီ။',
    saveError: 'ဒေတာ သိမ်းဆည်းရာတွင် အမှားဖြစ်ပွားပါသည်။ ထပ်မံကြိုးစားပါ။',
    syncSuccess: 'Supabase နှင့် အောင်မြင်စွာ ချိတ်ဆက်ပြီးပါပြီ။',
    syncFailed: 'Supabase ဇယားများနှင့် ချိတ်ဆက်၍ မရသေးပါ။ SQL setup ပြီးစီးကြောင်း စစ်ဆေးပါ။',
    backupDownloaded: 'Full Backup JSON ဖိုင်ကို ဒေါင်းလုဒ်လုပ်ပြီးပါပြီ။',
    backupInvalidFile: 'Backup JSON ဖိုင်ပုံစံ မှားယွင်းနေပါသည်။ မှန်ကန်သော backup ဖိုင်ကို ရွေးချယ်ပါ။',
    backupRestoreError: 'Restore ပြုလုပ်ရာတွင် အမှားဖြစ်ပွားပါသည်။ ထပ်မံကြိုးစားပါ။',
    gsheetsAuthFailed: 'Google အကောင့် ချိတ်ဆက်မှု မအောင်မြင်ပါ။ Popup ခွင့်ပြုပြီး ထပ်မံကြိုးစားပါ။',
    gsheetsSessionExpired: 'Google ချိတ်ဆက်ချိန် ကုန်ဆုံးသွားပါပြီ။ ကျေးဇူးပြု၍ ထပ်မံ Sign in ဝင်ပါ။',
    gsheetsInvalidUrl: 'Google Sheets URL သို့မဟုတ် Spreadsheet ID မှားယွင်းနေပါသည်။',
    gsheetsLinkedSuccess: 'Google Sheet ကို အောင်မြင်စွာ ချိတ်ဆက်ပြီးပါပြီ။',
    gsheetsCreatedSuccess: 'Backup Google Sheet အသစ်ကို ဖန်တီးပြီးပါပြီ။',
    gsheetsBackupSuccess: 'Google Sheets သို့ Backup အောင်မြင်စွာ တင်ပြီးပါပြီ။',
    gsheetsNoTabsFound: 'ဤ Google Sheet တွင် Records သို့မဟုတ် DropdownOptions စာမျက်နှာ မတွေ့ပါ။',
    gsheetsApiError: 'Google Sheets နှင့် ချိတ်ဆက်ရာတွင် အမှားဖြစ်ပွားပါသည်။ ဝင်ရောက်ခွင့်နှင့် အင်တာနက်ကို စစ်ဆေးပါ။',
  },
};
