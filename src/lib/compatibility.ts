/**
 * AMP Data Schema & Version Compatibility Governance Engine
 */
import type { AdminMessage } from '../types';

export const CURRENT_SCHEMA_VERSION = 1;
export const CURRENT_MIN_APP_VERSION = "0.16.0";
export const CURRENT_APP_VERSION = "1.0.1-beta.1";

export const DEFAULT_STATION_TIMEZONE = 'America/Chicago';

export interface StationTimezoneOption {
  value: string;
  offsetLabel: string;
  commonName: string;
  shortCode: string;
  label: string;
}

export const STATION_TIMEZONE_OPTIONS: StationTimezoneOption[] = [
  { value: 'Etc/GMT+12', offsetLabel: 'UTC-12', commonName: 'Baker Island', shortCode: 'BIT', label: 'UTC-12 — Baker Island Time' },
  { value: 'Pacific/Pago_Pago', offsetLabel: 'UTC-11', commonName: 'Samoa', shortCode: 'SST', label: 'UTC-11 — Samoa Time (Pago Pago)' },
  { value: 'Pacific/Honolulu', offsetLabel: 'UTC-10', commonName: 'Hawaii', shortCode: 'HT', label: 'UTC-10 — Hawaii Time (Honolulu)' },
  { value: 'America/Anchorage', offsetLabel: 'UTC-9', commonName: 'Alaska', shortCode: 'AKT', label: 'UTC-9 — Alaska Time (Anchorage)' },
  { value: 'America/Los_Angeles', offsetLabel: 'UTC-8', commonName: 'Pacific', shortCode: 'PT', label: 'UTC-8 — Pacific Time (Los Angeles)' },
  { value: 'America/Denver', offsetLabel: 'UTC-7', commonName: 'Mountain', shortCode: 'MT', label: 'UTC-7 — Mountain Time (Denver)' },
  { value: 'America/Chicago', offsetLabel: 'UTC-6', commonName: 'Central', shortCode: 'CT', label: 'UTC-6 — Central Time (Chicago)' },
  { value: 'America/New_York', offsetLabel: 'UTC-5', commonName: 'Eastern', shortCode: 'ET', label: 'UTC-5 — Eastern Time (New York)' },
  { value: 'America/Halifax', offsetLabel: 'UTC-4', commonName: 'Atlantic', shortCode: 'AT', label: 'UTC-4 — Atlantic Time (Halifax)' },
  { value: 'America/Argentina/Buenos_Aires', offsetLabel: 'UTC-3', commonName: 'Argentina', shortCode: 'ART', label: 'UTC-3 — South America East (Buenos Aires)' },
  { value: 'America/Noronha', offsetLabel: 'UTC-2', commonName: 'Mid-Atlantic', shortCode: 'FNT', label: 'UTC-2 — Mid-Atlantic Time' },
  { value: 'Atlantic/Azores', offsetLabel: 'UTC-1', commonName: 'Azores', shortCode: 'AZOT', label: 'UTC-1 — Azores Time' },
  { value: 'UTC', offsetLabel: 'UTC+0', commonName: 'Universal', shortCode: 'UTC', label: 'UTC+0 — Coordinated Universal Time (UTC / London)' },
  { value: 'Europe/London', offsetLabel: 'UTC+0/BST', commonName: 'British', shortCode: 'UK', label: 'UTC+0 — UK / British Time (London)' },
  { value: 'Europe/Paris', offsetLabel: 'UTC+1', commonName: 'Central European', shortCode: 'CET', label: 'UTC+1 — Central European Time (Paris / Berlin)' },
  { value: 'Europe/Athens', offsetLabel: 'UTC+2', commonName: 'Eastern European', shortCode: 'EET', label: 'UTC+2 — Eastern European Time (Athens / Cairo)' },
  { value: 'Europe/Istanbul', offsetLabel: 'UTC+3', commonName: 'Arabia', shortCode: 'AST', label: 'UTC+3 — East Africa / Arabia Time (Nairobi / Riyadh)' },
  { value: 'Asia/Dubai', offsetLabel: 'UTC+4', commonName: 'Gulf', shortCode: 'GST', label: 'UTC+4 — Gulf Time (Dubai)' },
  { value: 'Asia/Karachi', offsetLabel: 'UTC+5', commonName: 'West Asia', shortCode: 'PKT', label: 'UTC+5 — West Asia Time (Karachi)' },
  { value: 'Asia/Dhaka', offsetLabel: 'UTC+6', commonName: 'Central Asia', shortCode: 'BST', label: 'UTC+6 — Central Asia Time (Dhaka)' },
  { value: 'Asia/Bangkok', offsetLabel: 'UTC+7', commonName: 'Indochina', shortCode: 'ICT', label: 'UTC+7 — Indochina Time (Bangkok)' },
  { value: 'Asia/Singapore', offsetLabel: 'UTC+8', commonName: 'Singapore', shortCode: 'SGT', label: 'UTC+8 — Singapore / AWST (Singapore / Perth)' },
  { value: 'Asia/Tokyo', offsetLabel: 'UTC+9', commonName: 'Japan', shortCode: 'JST', label: 'UTC+9 — Japan / Korea Time (Tokyo / Seoul)' },
  { value: 'Australia/Sydney', offsetLabel: 'UTC+10', commonName: 'Australian Eastern', shortCode: 'AET', label: 'UTC+10 — Australian Eastern Time (Sydney)' },
  { value: 'Pacific/Guadalcanal', offsetLabel: 'UTC+11', commonName: 'Solomon', shortCode: 'SBT', label: 'UTC+11 — Solomon Islands Time' },
  { value: 'Pacific/Auckland', offsetLabel: 'UTC+12', commonName: 'New Zealand', shortCode: 'NZT', label: 'UTC+12 — New Zealand Time (Auckland)' }
];

export function detectSystemStationTimezone(): string {
  try {
    const sysTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (sysTz && typeof sysTz === 'string' && sysTz.trim()) {
      const cleanTz = sysTz.trim();
      if (cleanTz === 'UTC' || cleanTz === 'Etc/UTC' || cleanTz === 'Etc/GMT' || cleanTz === 'GMT') {
        return DEFAULT_STATION_TIMEZONE;
      }
      const exact = STATION_TIMEZONE_OPTIONS.find(o => o.value.toLowerCase() === cleanTz.toLowerCase());
      if (exact) return exact.value;
      Intl.DateTimeFormat('en-US', { timeZone: cleanTz });
      return cleanTz;
    }
  } catch (_) {}
  return DEFAULT_STATION_TIMEZONE;
}

export function getStationTimezoneOption(tz: string = getStationTimezone()): StationTimezoneOption {
  const exact = STATION_TIMEZONE_OPTIONS.find(o => o.value.toLowerCase() === (tz || '').toLowerCase());
  if (exact) return exact;
  const fallbackVal = tz || DEFAULT_STATION_TIMEZONE;
  const shortPart = fallbackVal.includes('/') ? fallbackVal.split('/').pop()!.replace(/_/g, ' ') : fallbackVal;
  return {
    value: fallbackVal,
    offsetLabel: fallbackVal,
    commonName: shortPart,
    shortCode: shortPart.slice(0, 3).toUpperCase(),
    label: `${fallbackVal}`
  };
}

let _activeStationTimezone: string = (() => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('amp_station_timezone');
      if (saved && saved.trim()) return saved.trim();
    }
  } catch (_) {}
  return detectSystemStationTimezone();
})();

export function getStationTimezone(): string {
  return _activeStationTimezone || detectSystemStationTimezone();
}

export function normalizeStationTimezone(tz?: string | null): string {
  const candidate = (tz || '').trim() || DEFAULT_STATION_TIMEZONE;
  try {
    Intl.DateTimeFormat('en-US', { timeZone: candidate });
    return candidate;
  } catch (_) {
    return DEFAULT_STATION_TIMEZONE;
  }
}

export function setStationTimezone(tz?: string | null): string {
  const candidate = (tz || '').trim() || detectSystemStationTimezone();
  _activeStationTimezone = normalizeStationTimezone(candidate);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('amp_station_timezone', _activeStationTimezone);
    }
  } catch (_) {}
  return _activeStationTimezone;
}

let _activeAdminContactInfo: string = (() => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('amp_admin_contact_info');
      if (saved !== null) return saved;
    }
  } catch (_) {}
  return '';
})();

export function getAdminContactInfo(): string {
  return _activeAdminContactInfo;
}

export function setAdminContactInfo(contact?: string | null): string {
  if (contact !== undefined && contact !== null) {
    _activeAdminContactInfo = String(contact).trim();
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('amp_admin_contact_info', _activeAdminContactInfo);
      }
    } catch (_) {}
  }
  return _activeAdminContactInfo;
}

export interface UpNextPromoSettings {
  enabled: boolean;
  minutesBefore: number;
}

export const DEFAULT_UP_NEXT_PROMO_CONFIG: UpNextPromoSettings = {
  enabled: true,
  minutesBefore: 20
};

let _activeUpNextPromoConfig: UpNextPromoSettings = (() => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('amp_up_next_promo_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : true,
            minutesBefore:
              typeof parsed.minutesBefore === 'number' && !isNaN(parsed.minutesBefore)
                ? Math.max(1, Math.min(120, Math.round(parsed.minutesBefore)))
                : 20
          };
        }
      }
    }
  } catch (_) {}
  return { ...DEFAULT_UP_NEXT_PROMO_CONFIG };
})();

export function getUpNextPromoConfig(): UpNextPromoSettings {
  return { ..._activeUpNextPromoConfig };
}

export function normalizeUpNextPromoConfig(cfg?: Partial<UpNextPromoSettings> | null): UpNextPromoSettings {
  if (!cfg || typeof cfg !== 'object') {
    return { ...DEFAULT_UP_NEXT_PROMO_CONFIG };
  }
  return {
    enabled: typeof cfg.enabled === 'boolean' ? cfg.enabled : DEFAULT_UP_NEXT_PROMO_CONFIG.enabled,
    minutesBefore:
      typeof cfg.minutesBefore === 'number' && !isNaN(cfg.minutesBefore)
        ? Math.max(1, Math.min(120, Math.round(cfg.minutesBefore)))
        : DEFAULT_UP_NEXT_PROMO_CONFIG.minutesBefore
  };
}

export function setUpNextPromoConfig(cfg?: Partial<UpNextPromoSettings> | null): UpNextPromoSettings {
  if (cfg && typeof cfg === 'object') {
    _activeUpNextPromoConfig = {
      enabled: typeof cfg.enabled === 'boolean' ? cfg.enabled : _activeUpNextPromoConfig.enabled,
      minutesBefore:
        typeof cfg.minutesBefore === 'number' && !isNaN(cfg.minutesBefore)
          ? Math.max(1, Math.min(120, Math.round(cfg.minutesBefore)))
          : _activeUpNextPromoConfig.minutesBefore
    };
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('amp_up_next_promo_config', JSON.stringify(_activeUpNextPromoConfig));
      }
    } catch (_) {}
  }
  return { ..._activeUpNextPromoConfig };
}

let _activeAdminMessages: AdminMessage[] = (() => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('amp_admin_messages');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    }
  } catch (_) {}
  return [];
})();

export function getAdminMessages(): AdminMessage[] {
  return Array.isArray(_activeAdminMessages) ? [..._activeAdminMessages] : [];
}

export function setAdminMessages(msgs?: AdminMessage[] | null): AdminMessage[] {
  if (Array.isArray(msgs)) {
    _activeAdminMessages = msgs.filter((m) => m && typeof m === 'object');
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('amp_admin_messages', JSON.stringify(_activeAdminMessages));
      }
    } catch (_) {}
  }
  return [..._activeAdminMessages];
}

export type LiveReadFontFamily = 'sans' | 'verdana' | 'arial' | 'serif' | 'mono';

export interface LiveReadFontFamilyOption {
  value: LiveReadFontFamily;
  label: string;
  shortLabel: string;
  cssFamily: string;
  isDefault?: boolean;
}

export const DEFAULT_LIVE_READ_FONT_SIZE = 20;
export const DEFAULT_LIVE_READ_FONT_FAMILY: LiveReadFontFamily = 'sans';

export const LIVE_READ_FONT_FAMILY_OPTIONS: LiveReadFontFamilyOption[] = [
  {
    value: 'sans',
    label: 'Inter / System Sans (Default)',
    shortLabel: 'Inter / System Sans',
    cssFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    isDefault: true
  },
  {
    value: 'verdana',
    label: 'Verdana (Wide Broadcast Sans)',
    shortLabel: 'Verdana',
    cssFamily: 'Verdana, Geneva, Tahoma, sans-serif'
  },
  {
    value: 'arial',
    label: 'Arial / Helvetica',
    shortLabel: 'Arial / Helvetica',
    cssFamily: 'Arial, Helvetica, "Helvetica Neue", sans-serif'
  },
  {
    value: 'serif',
    label: 'Georgia / Broadcast Serif',
    shortLabel: 'Georgia / Serif',
    cssFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif'
  },
  {
    value: 'mono',
    label: 'Studio Monospace (Courier / Menlo / Consolas)',
    shortLabel: 'Studio Monospace',
    cssFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
  }
];

export const DEFAULT_SCHEDULE_WINDOW_CONFIG: ScheduleWindowConfig = {
  windowBeforeMinutes: 5,
  windowAfterMinutes: 5,
  showLookaroundHours: 1,
  showLookaroundMinutes: 60,
  liveReadWpm: 150,
  defaultLiveReadFontSize: DEFAULT_LIVE_READ_FONT_SIZE,
  defaultLiveReadFontFamily: DEFAULT_LIVE_READ_FONT_FAMILY
};

export function getShowLookaroundMinutes(cfg?: Partial<ScheduleWindowConfig> | null): number {
  if (!cfg || typeof cfg !== 'object') return 60;
  if (typeof cfg.showLookaroundMinutes === 'number' && !isNaN(cfg.showLookaroundMinutes)) {
    return Math.max(0, Math.min(360, Math.round(cfg.showLookaroundMinutes)));
  }
  if (typeof cfg.showLookaroundHours === 'number' && !isNaN(cfg.showLookaroundHours)) {
    return Math.max(0, Math.min(360, Math.round(cfg.showLookaroundHours * 60)));
  }
  return 60;
}

export function formatLookaroundHhMm(input?: Partial<ScheduleWindowConfig> | number | null): string {
  const totalMinutes =
    typeof input === 'number' && !isNaN(input)
      ? Math.max(0, Math.min(360, Math.round(input)))
      : getShowLookaroundMinutes(typeof input === 'object' ? input : undefined);
  const hh = Math.floor(totalMinutes / 60);
  const mm = totalMinutes % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function parseLookaroundHhMm(raw: string | number | undefined | null, fallbackMinutes = 60): number {
  if (typeof raw === 'number' && !isNaN(raw)) {
    return Math.max(0, Math.min(360, Math.round(raw)));
  }
  if (typeof raw !== 'string') return fallbackMinutes;
  const trimmed = raw.trim();
  if (!trimmed) return fallbackMinutes;
  const colonMatch = trimmed.match(/^(\d{1,2}):(\d{1,2})$/);
  if (colonMatch) {
    const h = parseInt(colonMatch[1], 10) || 0;
    const m = parseInt(colonMatch[2], 10) || 0;
    return Math.max(0, Math.min(360, h * 60 + m));
  }
  const numVal = parseFloat(trimmed);
  if (!isNaN(numVal)) {
    // Interpret small numbers <= 6 (or ending in 'h') as hours, larger integers as minutes
    if (/m$/i.test(trimmed)) {
      return Math.max(0, Math.min(360, Math.round(numVal)));
    }
    return Math.max(0, Math.min(360, Math.round(numVal * 60)));
  }
  return fallbackMinutes;
}

let _activeScheduleWindowConfig: ScheduleWindowConfig = (() => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('amp_schedule_window_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          const lookaroundMins = getShowLookaroundMinutes(parsed);
          return {
            windowBeforeMinutes:
              typeof parsed.windowBeforeMinutes === 'number' && !isNaN(parsed.windowBeforeMinutes)
                ? Math.max(1, Math.min(60, Math.round(parsed.windowBeforeMinutes)))
                : 5,
            windowAfterMinutes:
              typeof parsed.windowAfterMinutes === 'number' && !isNaN(parsed.windowAfterMinutes)
                ? Math.max(1, Math.min(60, Math.round(parsed.windowAfterMinutes)))
                : 5,
            showLookaroundHours: Number((lookaroundMins / 60).toFixed(4)),
            showLookaroundMinutes: lookaroundMins,
            liveReadWpm:
              typeof parsed.liveReadWpm === 'number' && !isNaN(parsed.liveReadWpm)
                ? Math.max(50, Math.min(300, Math.round(parsed.liveReadWpm)))
                : 150,
            defaultLiveReadFontSize:
              typeof parsed.defaultLiveReadFontSize === 'number' && !isNaN(parsed.defaultLiveReadFontSize)
                ? Math.max(14, Math.min(40, Math.round(parsed.defaultLiveReadFontSize)))
                : DEFAULT_LIVE_READ_FONT_SIZE,
            defaultLiveReadFontFamily:
              typeof parsed.defaultLiveReadFontFamily === 'string' &&
              LIVE_READ_FONT_FAMILY_OPTIONS.some(o => o.value === parsed.defaultLiveReadFontFamily)
                ? (parsed.defaultLiveReadFontFamily as LiveReadFontFamily)
                : DEFAULT_LIVE_READ_FONT_FAMILY
          };
        }
      }
    }
  } catch (_) {}
  return { ...DEFAULT_SCHEDULE_WINDOW_CONFIG };
})();

export function getLiveReadWpm(cfg?: Partial<ScheduleWindowConfig> | null): number {
  const raw =
    cfg && typeof cfg === 'object' && typeof cfg.liveReadWpm === 'number' && !isNaN(cfg.liveReadWpm)
      ? cfg.liveReadWpm
      : typeof _activeScheduleWindowConfig?.liveReadWpm === 'number' &&
          !isNaN(_activeScheduleWindowConfig.liveReadWpm)
        ? _activeScheduleWindowConfig.liveReadWpm
        : 150;
  return Math.max(50, Math.min(300, Math.round(raw)));
}

export function getDefaultLiveReadFontSize(cfg?: Partial<ScheduleWindowConfig> | null): number {
  const raw =
    cfg &&
    typeof cfg === 'object' &&
    typeof cfg.defaultLiveReadFontSize === 'number' &&
    !isNaN(cfg.defaultLiveReadFontSize)
      ? cfg.defaultLiveReadFontSize
      : typeof _activeScheduleWindowConfig?.defaultLiveReadFontSize === 'number' &&
          !isNaN(_activeScheduleWindowConfig.defaultLiveReadFontSize)
        ? _activeScheduleWindowConfig.defaultLiveReadFontSize
        : DEFAULT_LIVE_READ_FONT_SIZE;
  return Math.max(14, Math.min(40, Math.round(raw)));
}

export function getDefaultLiveReadFontFamily(cfg?: Partial<ScheduleWindowConfig> | null): LiveReadFontFamily {
  const candidate =
    cfg && typeof cfg === 'object' && typeof cfg.defaultLiveReadFontFamily === 'string'
      ? cfg.defaultLiveReadFontFamily
      : _activeScheduleWindowConfig?.defaultLiveReadFontFamily;
  const found = LIVE_READ_FONT_FAMILY_OPTIONS.find(o => o.value === candidate);
  return found ? found.value : DEFAULT_LIVE_READ_FONT_FAMILY;
}

export function getLiveReadFontFamilyOption(
  family?: LiveReadFontFamily | string | null
): LiveReadFontFamilyOption {
  const found = LIVE_READ_FONT_FAMILY_OPTIONS.find(o => o.value === family);
  return found || LIVE_READ_FONT_FAMILY_OPTIONS[0];
}

export function getLiveReadFontFamilyCss(
  family?: LiveReadFontFamily | string | null
): string {
  return getLiveReadFontFamilyOption(family).cssFamily;
}

export function getScheduleWindowConfig(): ScheduleWindowConfig {
  return { ..._activeScheduleWindowConfig };
}

export function normalizeScheduleWindowConfig(cfg?: Partial<ScheduleWindowConfig> | null): ScheduleWindowConfig {
  if (!cfg || typeof cfg !== 'object') {
    return { ...DEFAULT_SCHEDULE_WINDOW_CONFIG };
  }
  const resolvedLookaroundMins =
    cfg.showLookaroundMinutes !== undefined || cfg.showLookaroundHours !== undefined
      ? getShowLookaroundMinutes(cfg)
      : DEFAULT_SCHEDULE_WINDOW_CONFIG.showLookaroundMinutes!;
  const resolvedLiveReadWpm =
    typeof cfg.liveReadWpm === 'number' && !isNaN(cfg.liveReadWpm)
      ? Math.max(50, Math.min(300, Math.round(cfg.liveReadWpm)))
      : DEFAULT_SCHEDULE_WINDOW_CONFIG.liveReadWpm!;
  const resolvedFontSize =
    typeof cfg.defaultLiveReadFontSize === 'number' && !isNaN(cfg.defaultLiveReadFontSize)
      ? Math.max(14, Math.min(40, Math.round(cfg.defaultLiveReadFontSize)))
      : DEFAULT_LIVE_READ_FONT_SIZE;
  const resolvedFontFamily =
    typeof cfg.defaultLiveReadFontFamily === 'string' &&
    LIVE_READ_FONT_FAMILY_OPTIONS.some(o => o.value === cfg.defaultLiveReadFontFamily)
      ? (cfg.defaultLiveReadFontFamily as LiveReadFontFamily)
      : DEFAULT_LIVE_READ_FONT_FAMILY;
  return {
    windowBeforeMinutes:
      typeof cfg.windowBeforeMinutes === 'number' && !isNaN(cfg.windowBeforeMinutes)
        ? Math.max(1, Math.min(60, Math.round(cfg.windowBeforeMinutes)))
        : DEFAULT_SCHEDULE_WINDOW_CONFIG.windowBeforeMinutes,
    windowAfterMinutes:
      typeof cfg.windowAfterMinutes === 'number' && !isNaN(cfg.windowAfterMinutes)
        ? Math.max(1, Math.min(60, Math.round(cfg.windowAfterMinutes)))
        : DEFAULT_SCHEDULE_WINDOW_CONFIG.windowAfterMinutes,
    showLookaroundHours: Number((resolvedLookaroundMins / 60).toFixed(4)),
    showLookaroundMinutes: resolvedLookaroundMins,
    liveReadWpm: resolvedLiveReadWpm,
    defaultLiveReadFontSize: resolvedFontSize,
    defaultLiveReadFontFamily: resolvedFontFamily
  };
}

export function setScheduleWindowConfig(cfg?: Partial<ScheduleWindowConfig> | null): ScheduleWindowConfig {
  if (cfg && typeof cfg === 'object') {
    const resolvedLookaroundMins =
      cfg.showLookaroundMinutes !== undefined || cfg.showLookaroundHours !== undefined
        ? getShowLookaroundMinutes(cfg)
        : getShowLookaroundMinutes(_activeScheduleWindowConfig);
    const resolvedLiveReadWpm =
      typeof cfg.liveReadWpm === 'number' && !isNaN(cfg.liveReadWpm)
        ? Math.max(50, Math.min(300, Math.round(cfg.liveReadWpm)))
        : getLiveReadWpm(_activeScheduleWindowConfig);
    const resolvedFontSize =
      typeof cfg.defaultLiveReadFontSize === 'number' && !isNaN(cfg.defaultLiveReadFontSize)
        ? Math.max(14, Math.min(40, Math.round(cfg.defaultLiveReadFontSize)))
        : getDefaultLiveReadFontSize(_activeScheduleWindowConfig);
    const resolvedFontFamily =
      typeof cfg.defaultLiveReadFontFamily === 'string' &&
      LIVE_READ_FONT_FAMILY_OPTIONS.some(o => o.value === cfg.defaultLiveReadFontFamily)
        ? (cfg.defaultLiveReadFontFamily as LiveReadFontFamily)
        : getDefaultLiveReadFontFamily(_activeScheduleWindowConfig);
    _activeScheduleWindowConfig = {
      windowBeforeMinutes:
        typeof cfg.windowBeforeMinutes === 'number' && !isNaN(cfg.windowBeforeMinutes)
          ? Math.max(1, Math.min(60, Math.round(cfg.windowBeforeMinutes)))
          : _activeScheduleWindowConfig.windowBeforeMinutes,
      windowAfterMinutes:
        typeof cfg.windowAfterMinutes === 'number' && !isNaN(cfg.windowAfterMinutes)
          ? Math.max(1, Math.min(60, Math.round(cfg.windowAfterMinutes)))
          : _activeScheduleWindowConfig.windowAfterMinutes,
      showLookaroundHours: Number((resolvedLookaroundMins / 60).toFixed(4)),
      showLookaroundMinutes: resolvedLookaroundMins,
      liveReadWpm: resolvedLiveReadWpm,
      defaultLiveReadFontSize: resolvedFontSize,
      defaultLiveReadFontFamily: resolvedFontFamily
    };
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('amp_schedule_window_config', JSON.stringify(_activeScheduleWindowConfig));
      }
    } catch (_) {}
  }
  return { ..._activeScheduleWindowConfig };
}

const _dtfCache = new Map<string, Intl.DateTimeFormat>();
function getStationFormatter(tz: string): Intl.DateTimeFormat {
  let fmt = _dtfCache.get(tz);
  if (!fmt) {
    try {
      fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      });
    } catch (_) {
      fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: DEFAULT_STATION_TIMEZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      });
    }
    _dtfCache.set(tz, fmt);
  }
  return fmt;
}

export interface StationDateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  dateStr: string;
  dayOfWeek: number;
}

const _partsCache = new Map<string, StationDateParts | null>();

/**
 * Converts a Date or UTC ISO string into exact wall-clock components in the station's timezone.
 * Memoizes string inputs for O(1) lookup across large calendar/audit log scans.
 */
export function toStationDateParts(
  input: Date | string | number,
  tz: string = getStationTimezone()
): StationDateParts | null {
  const cacheKey = typeof input === 'string' ? `${tz}|${input}` : null;
  if (cacheKey !== null && _partsCache.has(cacheKey)) {
    return _partsCache.get(cacheKey)!;
  }
  const d = input instanceof Date ? input : new Date(input);
  if (isNaN(d.getTime())) {
    if (cacheKey !== null) _partsCache.set(cacheKey, null);
    return null;
  }
  const parts = getStationFormatter(tz).formatToParts(d);
  let year = 0, month = 0, day = 0, hour = 0, minute = 0, second = 0;
  for (const p of parts) {
    if (p.type === 'year') year = parseInt(p.value, 10);
    else if (p.type === 'month') month = parseInt(p.value, 10);
    else if (p.type === 'day') day = parseInt(p.value, 10);
    else if (p.type === 'hour') hour = parseInt(p.value, 10) % 24;
    else if (p.type === 'minute') minute = parseInt(p.value, 10);
    else if (p.type === 'second') second = parseInt(p.value, 10);
  }
  const dateStr = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const dayOfWeek = new Date(Date.UTC(year, month - 1, day, 12, 0, 0)).getUTCDay();
  const result: StationDateParts = { year, month, day, hour, minute, second, dateStr, dayOfWeek };
  if (cacheKey !== null) {
    if (_partsCache.size > 15000) _partsCache.clear();
    _partsCache.set(cacheKey, result);
  }
  return result;
}

/**
 * Determines whether a log entry was recorded in Prerecord or Export mode rather than Live/Playlist.
 * Never misclassifies a Live play as Prerecord merely because executedAt is a few seconds after scheduledFor.
 */
export function isLogPrerecordOrExport(
  log?: {
    playMode?: string;
  } | null
): boolean {
  if (!log) return false;
  return log.playMode === 'Prerecord' || log.playMode === 'Export';
}

/**
 * Returns a Date object whose local getters (.getFullYear(), .getHours(), etc.)
 * match the current wall-clock time in the station's timezone.
 */
export function getStationNow(
  referenceInstant: Date = new Date(),
  tz: string = getStationTimezone()
): Date {
  const parts = toStationDateParts(referenceInstant, tz);
  if (!parts) return new Date(referenceInstant);
  return new Date(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    referenceInstant.getMilliseconds()
  );
}

/**
 * Converts a station wall-clock date/time string ("YYYY-MM-DD" or "YYYY-MM-DDTHH:mm")
 * into its true UTC ISO string ("...Z") on that target date, accounting for DST on that date.
 */
export function stationLocalToUtcIso(
  localStr: string,
  tz: string = getStationTimezone(),
  endOfDayIfDateOnly = false
): string {
  if (!localStr || typeof localStr !== 'string') return '';
  const trimmed = localStr.trim();
  if (trimmed.endsWith('Z') || /[+-]\d{2}:\d{2}$/.test(trimmed)) {
    const parsed = new Date(trimmed);
    return isNaN(parsed.getTime()) ? trimmed : parsed.toISOString();
  }
  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?)?/);
  if (!match) {
    const fallback = new Date(trimmed);
    return isNaN(fallback.getTime()) ? '' : fallback.toISOString();
  }
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);
  const hasTime = match[4] !== undefined;
  const hour = hasTime ? parseInt(match[4], 10) : (endOfDayIfDateOnly ? 23 : 0);
  const minute = hasTime ? parseInt(match[5], 10) : (endOfDayIfDateOnly ? 59 : 0);
  const second = match[6] !== undefined ? parseInt(match[6], 10) : (endOfDayIfDateOnly && !hasTime ? 59 : 0);

  // Two-pass offset convergence for exact DST handling on target date
  const targetAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, second, 0);
  let guessMs = targetAsUtcMs;
  for (let i = 0; i < 2; i++) {
    const p = toStationDateParts(new Date(guessMs), tz);
    if (!p) break;
    const observedAsUtcMs = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second, 0);
    const diffMs = targetAsUtcMs - observedAsUtcMs;
    guessMs += diffMs;
    if (diffMs === 0) break;
  }
  return new Date(guessMs).toISOString();
}

/**
 * Converts a Date object whose local getters (.getFullYear(), .getHours(), etc.)
 * represent a station wall-clock slot into its true UTC ISO string ("...Z") on that target date.
 */
export function stationSlotDateToUtcIso(
  slotDate: Date,
  tz: string = getStationTimezone()
): string {
  if (!(slotDate instanceof Date) || isNaN(slotDate.getTime())) return '';
  const y = slotDate.getFullYear();
  const m = String(slotDate.getMonth() + 1).padStart(2, '0');
  const d = String(slotDate.getDate()).padStart(2, '0');
  const hh = String(slotDate.getHours()).padStart(2, '0');
  const mm = String(slotDate.getMinutes()).padStart(2, '0');
  const ss = String(slotDate.getSeconds()).padStart(2, '0');
  return stationLocalToUtcIso(`${y}-${m}-${d}T${hh}:${mm}:${ss}`, tz);
}

/**
 * Checks whether a log entry matches a station wall-clock slot Date (down to year/month/day/hour/minute)
 * in the station's timezone, regardless of the host computer's local timezone or when a prerecord was logged.
 */
export function isLogForStationSlot(
  log: { timestamp?: string; announcementTime?: string; scheduledFor?: string | null },
  slot: Date,
  tz: string = getStationTimezone()
): boolean {
  if (!log || !(slot instanceof Date) || isNaN(slot.getTime())) return false;
  const slotIso = stationSlotDateToUtcIso(slot, tz);
  if (
    (slotIso && (log.announcementTime === slotIso || log.scheduledFor === slotIso || log.timestamp === slotIso)) ||
    log.announcementTime === slot.toISOString()
  ) {
    return true;
  }
  const slotY = slot.getFullYear();
  const slotM = slot.getMonth() + 1;
  const slotD = slot.getDate();
  const slotH = slot.getHours();
  const slotMin = slot.getMinutes();
  const candidates = [log.scheduledFor, log.announcementTime, log.timestamp].filter(
    (v): v is string => typeof v === 'string' && v.trim().length > 0
  );
  for (const c of candidates) {
    const parts = toStationDateParts(c, tz);
    if (
      parts &&
      parts.year === slotY &&
      parts.month === slotM &&
      parts.day === slotD &&
      parts.hour === slotH &&
      parts.minute === slotMin
    ) {
      return true;
    }
  }
  return false;
}

export interface ScheduleWindowConfig {
  windowBeforeMinutes: number; // -x: default 5 minutes
  windowAfterMinutes: number;  // +y: default 5 minutes
  showLookaroundHours: number; // default 1 hour (supports fractional hours from hh:mm)
  showLookaroundMinutes?: number; // default 60 minutes (01:00)
  liveReadWpm?: number; // default 150 words per minute (50–300)
  defaultLiveReadFontSize?: number; // default 20px (14–40)
  defaultLiveReadFontFamily?: LiveReadFontFamily; // default 'sans' (Inter / System Sans)
}

export interface DataMetaHeader {
  schemaVersion: number;
  minAppVersion: string;
  lastModifiedBy: string;
  highestAppVersion?: string;
  lastModifiedAt: string;
  stationTimezone?: string;
  adminContactInfo?: string;
  upNextPromo?: UpNextPromoSettings;
  scheduleWindow?: ScheduleWindowConfig;
  adminMessages?: AdminMessage[];
}

export interface DataEnvelope<T> {
  _meta?: DataMetaHeader;
  stationTimezone?: string;
  adminContactInfo?: string;
  upNextPromo?: UpNextPromoSettings;
  scheduleWindow?: ScheduleWindowConfig;
  adminMessages?: AdminMessage[];
  AnnouncementsBackupCounter?: number;
  ShowsBackupCounter?: number;
  LogsBackupCounter?: number;
  data: T;
}

export type CompatibilityStatus = 'COMPATIBLE' | 'OLDER_VERSION_DETECTED' | 'NEWER_VERSION_DETECTED';

export interface CompatibilityReport {
  status: CompatibilityStatus;
  schemaVersion: number;
  minAppVersion: string;
  lastModifiedBy: string;
  highestAppVersion?: string;
  reason?: string;
}

/**
 * SemVer 2.0.0 comparison with explicit AMP prerelease channel ranking
 * ("1.0.0" > "1.0.0-rc.1" > "1.0.0-beta.2" > "1.0.0-beta.1" > "1.0.0-alpha.1" > "1.0.0-test.1").
 */
export function compareSemver(v1: string, v2: string): number {
  const AMP_PRERELEASE_CHANNEL_RANK: Record<string, number> = {
    test: 1,
    alpha: 2,
    beta: 3,
    rc: 4
  };

  const parseSemver = (raw: string) => {
    const cleaned = String(raw || '').trim().replace(/^v/i, '').split('+')[0];
    const hyphenIdx = cleaned.indexOf('-');
    const corePart = hyphenIdx === -1 ? cleaned : cleaned.slice(0, hyphenIdx);
    const prePart = hyphenIdx === -1 ? '' : cleaned.slice(hyphenIdx + 1);
    const [maj = 0, min = 0, pat = 0] = corePart.split('.').map((n) => parseInt(n, 10) || 0);
    const pre = prePart ? prePart.split('.') : [];
    return { maj, min, pat, pre };
  };

  const a = parseSemver(v1);
  const b = parseSemver(v2);

  if (a.maj !== b.maj) return a.maj - b.maj;
  if (a.min !== b.min) return a.min - b.min;
  if (a.pat !== b.pat) return a.pat - b.pat;

  // Absence of prerelease has higher precedence than presence of prerelease
  if (a.pre.length === 0 && b.pre.length === 0) return 0;
  if (a.pre.length === 0) return 1;
  if (b.pre.length === 0) return -1;

  const len = Math.max(a.pre.length, b.pre.length);
  for (let i = 0; i < len; i++) {
    if (i >= a.pre.length) return -1;
    if (i >= b.pre.length) return 1;
    const idA = a.pre[i];
    const idB = b.pre[i];
    if (idA === idB) continue;

    const numA = /^\d+$/.test(idA);
    const numB = /^\d+$/.test(idB);
    if (numA && numB) {
      const diff = Number(idA) - Number(idB);
      if (diff !== 0) return diff;
    } else if (numA) {
      return -1; // numeric identifiers always have lower precedence than non-numeric
    } else if (numB) {
      return 1;
    } else {
      const rankA = AMP_PRERELEASE_CHANNEL_RANK[idA.toLowerCase()];
      const rankB = AMP_PRERELEASE_CHANNEL_RANK[idB.toLowerCase()];
      if (rankA !== undefined && rankB !== undefined) {
        if (rankA !== rankB) return rankA - rankB;
        continue;
      }
      return idA < idB ? -1 : 1; // ASCII lexical comparison for non-channel identifiers
    }
  }
  return 0;
}

/**
 * Returns the highest valid SemVer string among the provided candidates.
 */
export function resolveHighestAppVersion(
  ...candidates: Array<string | undefined | null>
): string {
  const valid = candidates
    .map((v) => (typeof v === 'string' ? v.trim().replace(/^v/i, '') : ''))
    .filter((v) => /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(v));
  if (valid.length === 0) return CURRENT_APP_VERSION;
  return valid.reduce((best, cur) => (compareSemver(cur, best) > 0 ? cur : best), valid[0]);
}

/**
 * Creates a standard metadata envelope header for saved JSON stores
 */
export function createDataMetaHeader(customWindow?: ScheduleWindowConfig, stationTimezone?: string): DataMetaHeader {
  const lookaroundMins = getShowLookaroundMinutes(customWindow ?? _activeScheduleWindowConfig);
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    minAppVersion: CURRENT_MIN_APP_VERSION,
    lastModifiedBy: CURRENT_APP_VERSION,
    highestAppVersion: CURRENT_APP_VERSION,
    lastModifiedAt: new Date().toISOString(),
    ...(stationTimezone ? { stationTimezone } : {}),
    scheduleWindow: {
      windowBeforeMinutes: customWindow?.windowBeforeMinutes ?? 5,
      windowAfterMinutes: customWindow?.windowAfterMinutes ?? 5,
      showLookaroundHours: customWindow?.showLookaroundHours ?? Number((lookaroundMins / 60).toFixed(4)),
      showLookaroundMinutes: lookaroundMins,
      liveReadWpm: getLiveReadWpm(customWindow),
      defaultLiveReadFontSize: getDefaultLiveReadFontSize(customWindow),
      defaultLiveReadFontFamily: getDefaultLiveReadFontFamily(customWindow)
    }
  };
}

/**
 * Resolves validFrom so legacy items and previously backfilled '2026-08-01' items with no revisions
 * use epoch ('1970-01-01T00:00:00.000Z') and remain visible across all historical dates.
 */
function resolveSeededValidFrom(validFrom?: string, revisions?: any[]): string {
  const hasRevisions = Array.isArray(revisions) && revisions.length > 0;
  if (!validFrom || (validFrom === '2026-08-01T00:00:00.000Z' && !hasRevisions)) {
    return '1970-01-01T00:00:00.000Z';
  }
  return validFrom;
}

const _backfillCache = new WeakMap<object, Map<string, any>>();

/**
 * Automatically synthesizes historical revisions for legacy 0.15.4 announcements when:
 * 1) An announcement has enabled=false, empty revisions=[], and a past endDate (e.g. ended 0.15.4 campaign), OR
 * 2) Logs show the announcement was previously scheduled at a different minute prior to an in-place 0.15.4 edit.
 */
export function backfillLegacyAnnouncementRevisions(
  cleanItem: any,
  rawLogs?: any[],
  tz: string = getStationTimezone()
): any {
  if (!cleanItem || typeof cleanItem !== 'object') return cleanItem;
  const existingRevs = Array.isArray(cleanItem.revisions) ? [...cleanItem.revisions] : [];
  if (existingRevs.length > 0) return cleanItem;

  const logsArray = Array.isArray(rawLogs)
    ? rawLogs
    : (rawLogs && typeof rawLogs === 'object' && Array.isArray((rawLogs as any).data) ? (rawLogs as any).data : []);

  const cacheKey = `${tz}|${logsArray.length}`;
  let itemCache = _backfillCache.get(cleanItem);
  if (itemCache && itemCache.has(cacheKey)) {
    return itemCache.get(cacheKey);
  }

  let headValidFrom = resolveSeededValidFrom(cleanItem.validFrom, existingRevs);
  const synthesizedRevs: any[] = [];

  const createSnapshot = (overrides: Record<string, any>, validFrom: string, validTo: string) => ({
    name: cleanItem.name,
    type: cleanItem.type,
    enabled: cleanItem.enabled,
    minute: cleanItem.minute,
    ...(cleanItem.date ? { date: cleanItem.date } : {}),
    ...(cleanItem.time ? { time: cleanItem.time } : {}),
    days: cleanItem.days,
    hours: cleanItem.hours,
    gridRules: cleanItem.gridRules,
    startDate: cleanItem.startDate,
    endDate: cleanItem.endDate,
    timeGatedMp3s: cleanItem.timeGatedMp3s,
    ...overrides,
    validFrom,
    validTo
  });

  // Case 1: Disabled 0.15.4 campaign that has an explicit endDate (e.g. Vehicle Donation 1 & 2)
  if (cleanItem.enabled === false && cleanItem.endDate) {
    const endUtcIso = stationLocalToUtcIso(cleanItem.endDate, tz, true);
    if (endUtcIso) {
      synthesizedRevs.push(
        createSnapshot({ enabled: true }, '1970-01-01T00:00:00.000Z', endUtcIso)
      );
      headValidFrom = endUtcIso;
    }
  }

  // Case 2: In-place 0.15.4 minute change detectable from logs.json (e.g. Music & More :30 -> :40)
  if (logsArray.length > 0 && synthesizedRevs.length === 0) {
    const itemLogs = logsArray
      .filter((l: any) => l && (l.announcementId === cleanItem.id || (l.announcementName && cleanItem.name && String(l.announcementName).toLowerCase() === String(cleanItem.name).toLowerCase())))
      .map((l: any) => {
        const schedIso = l.scheduledFor || l.announcementTime || l.timestamp || '';
        const parts = toStationDateParts(schedIso, tz);
        return { schedIso, minute: parts ? parts.minute : null };
      })
      .filter((x: any) => x.schedIso && x.minute !== null)
      .sort((a: any, b: any) => a.schedIso.localeCompare(b.schedIso));

    if (itemLogs.length > 0) {
      const firstCurrentMinLog = itemLogs.find((x: any) => x.minute === cleanItem.minute);
      const priorDiffMinLogs = firstCurrentMinLog
        ? itemLogs.filter((x: any) => x.schedIso < firstCurrentMinLog.schedIso && x.minute !== cleanItem.minute)
        : itemLogs.filter((x: any) => x.minute !== cleanItem.minute);

      if (priorDiffMinLogs.length > 0) {
        const priorMinute = priorDiffMinLogs[priorDiffMinLogs.length - 1].minute!;
        const lastPriorIso = priorDiffMinLogs[priorDiffMinLogs.length - 1].schedIso;
        const transitionIso = firstCurrentMinLog ? firstCurrentMinLog.schedIso : (cleanItem.metadata?.lastModifiedDate || lastPriorIso);
        synthesizedRevs.push(
          createSnapshot({ enabled: true, minute: priorMinute }, '1970-01-01T00:00:00.000Z', transitionIso)
        );
        headValidFrom = transitionIso;
      }
    }
  }

  const finalItem = synthesizedRevs.length > 0
    ? {
        ...cleanItem,
        validFrom: headValidFrom,
        revisions: synthesizedRevs
      }
    : cleanItem;

  if (!itemCache) {
    itemCache = new Map<string, any>();
    _backfillCache.set(cleanItem, itemCache);
  }
  itemCache.set(cacheKey, finalItem);
  return finalItem;
}

export type ScriptTextResolver =
  | ((mp3Url: string, item?: any, slot?: any) => string | null | undefined)
  | Record<string, string>;

/**
 * Computes WPM approximate read time ("0m30s", rounded up to nearest 5s, min 5s)
 * from raw script text after stripping HTML comments and inline Markdown formatting markers.
 */
export function estimateWpmReadTimeFromText(
  rawText?: string | null,
  wpm: number = getLiveReadWpm()
): string {
  if (!rawText || typeof rawText !== 'string') return '';
  let cleaned = rawText
    .replace(/^\uFEFF/, '')
    .replace(/<!--[\s\S]*?-->\r?\n?/g, '')
    .replace(/<\/?u>/gi, '');
  let prev = '';
  while (prev !== cleaned) {
    prev = cleaned;
    cleaned = cleaned.replace(/\*\*\*([^*\n]+)\*\*\*/g, '$1');
    cleaned = cleaned.replace(/\*\*([^*\n]+)\*\*/g, '$1');
    cleaned = cleaned.replace(/__([^_\n]+)__/g, '$1');
    cleaned = cleaned.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, '$1');
  }
  const plain = cleaned
    .replace(/\*+/g, '')
    .replace(/_{2,}/g, '')
    .trim();
  if (!plain) return '';
  const words = plain.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const safeWpm = Math.max(50, Math.min(300, typeof wpm === 'number' && !isNaN(wpm) ? wpm : 150));
  const wordsPerSecond = safeWpm / 60;
  const rawSeconds = Math.ceil(words.length / wordsPerSecond);
  const estimatedSeconds = Math.max(5, Math.ceil(rawSeconds / 5) * 5);
  const mins = Math.floor(estimatedSeconds / 60);
  const secs = estimatedSeconds % 60;
  return `${mins}m${String(secs).padStart(2, '0')}s`;
}

export function isMissingApproxReadTime(val: any): boolean {
  if (val === null || val === undefined) return true;
  const cleaned = String(val).replace(/^~\s*/, '').trim().toLowerCase();
  if (
    !cleaned ||
    cleaned === '—' ||
    cleaned === '-' ||
    cleaned === 'null' ||
    cleaned === 'undefined' ||
    cleaned === '0' ||
    cleaned === '0s' ||
    cleaned === '0:00' ||
    cleaned === '00:00' ||
    cleaned === '0m00s' ||
    cleaned === '0m0s'
  ) {
    return true;
  }
  return false;
}

function isReadableTextScriptTarget(mp3Url?: string | null, assetType?: string | null): boolean {
  const url = String(mp3Url || '').trim();
  if (url.startsWith('__up_next_promo__:')) return true;
  const cleanPath = url.split('?')[0].toLowerCase();
  if (cleanPath.endsWith('.txt') || cleanPath.endsWith('.md')) return true;
  if (
    cleanPath.endsWith('.pdf') ||
    cleanPath.endsWith('.png') ||
    cleanPath.endsWith('.jpg') ||
    cleanPath.endsWith('.jpeg') ||
    cleanPath.endsWith('.webp') ||
    cleanPath.endsWith('.mp3') ||
    cleanPath.endsWith('.wav') ||
    cleanPath.endsWith('.flac') ||
    cleanPath.endsWith('.ogg') ||
    cleanPath.endsWith('.m4a') ||
    cleanPath.endsWith('.aac')
  ) {
    return false;
  }
  return assetType === 'script';
}

function resolveReadableTextForScriptSlot(
  mp3Url: string,
  slot?: any,
  parentItem?: any,
  scriptTextResolver?: ScriptTextResolver
): string {
  const trimmedUrl = String(mp3Url || '').trim();
  if (trimmedUrl.startsWith('__up_next_promo__:')) {
    const rawEncoded = trimmedUrl.slice('__up_next_promo__:'.length).replace(/\.txt$/i, '');
    try {
      return decodeURIComponent(rawEncoded);
    } catch (_) {
      return rawEncoded;
    }
  }

  const inlineCandidates = [
    slot?.text,
    slot?.content,
    slot?.scriptText,
    slot?.liveReadText,
    parentItem?.text,
    parentItem?.content,
    parentItem?.scriptText,
    parentItem?.liveReadText
  ];
  for (const candidate of inlineCandidates) {
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate;
    }
  }

  if (scriptTextResolver && trimmedUrl) {
    try {
      if (typeof scriptTextResolver === 'function') {
        const resolved = scriptTextResolver(trimmedUrl, parentItem, slot);
        if (typeof resolved === 'string' && resolved.trim().length > 0) {
          return resolved;
        }
      } else if (typeof scriptTextResolver === 'object') {
        if (typeof scriptTextResolver[trimmedUrl] === 'string' && scriptTextResolver[trimmedUrl].trim()) {
          return scriptTextResolver[trimmedUrl];
        }
        const baseName = trimmedUrl.split('?')[0].split(/[/\\]/).pop() || trimmedUrl;
        if (typeof scriptTextResolver[baseName] === 'string' && scriptTextResolver[baseName].trim()) {
          return scriptTextResolver[baseName];
        }
        const baseLower = baseName.toLowerCase();
        for (const [k, v] of Object.entries(scriptTextResolver)) {
          const kBase = k.split('?')[0].split(/[/\\]/).pop()?.toLowerCase() || k.toLowerCase();
          if (kBase === baseLower && typeof v === 'string' && v.trim()) {
            return v;
          }
        }
      }
    } catch (_) {}
  }

  return '';
}

/**
 * Deterministically normalizes and migrates a raw Announcements JSON payload into canonical Schema v1 format
 * while preserving v0.15.4/0.15.5 fields alongside v0.19.x sibling fields and backfilling WPM read-time
 * estimates (#28) onto legacy script cards where approximateReadTime is null or missing.
 */
export function migrateAnnouncementsPayload(
  rawInput: any,
  lastModifiedBy = CURRENT_APP_VERSION,
  existingCounter = 0,
  rawLogs?: any,
  scriptTextResolver?: ScriptTextResolver,
  overrideScheduleWindow?: ScheduleWindowConfig
): { envelope: DataEnvelope<any[]>; data: any[] } {
  let rawList: any[] = [];
  let counter = existingCounter;
  const priorEnvelopeWpm =
    rawInput &&
    typeof rawInput === 'object' &&
    !Array.isArray(rawInput) &&
    typeof rawInput._meta?.scheduleWindow?.liveReadWpm === 'number'
      ? getLiveReadWpm(rawInput._meta.scheduleWindow)
      : undefined;

  const isServerRuntime = typeof window === 'undefined';
  const applyWindow = (cfg: Partial<ScheduleWindowConfig>) =>
    isServerRuntime ? normalizeScheduleWindowConfig(cfg) : setScheduleWindowConfig(cfg);

  let existingWindow: ScheduleWindowConfig | undefined = overrideScheduleWindow
    ? applyWindow(overrideScheduleWindow)
    : undefined;
  if (rawInput && typeof rawInput === 'object' && !Array.isArray(rawInput)) {
    rawList = Array.isArray(rawInput.data) ? rawInput.data : [];
    if (typeof rawInput.AnnouncementsBackupCounter === 'number') {
      counter = rawInput.AnnouncementsBackupCounter;
    }
    if (!existingWindow && rawInput._meta?.scheduleWindow) {
      existingWindow = applyWindow(rawInput._meta.scheduleWindow);
    }
  } else if (Array.isArray(rawInput)) {
    rawList = rawInput;
  }

  const embeddedStationMeta = rawList.find((it: any) => it && typeof it._stationMeta === 'object')?._stationMeta;
  if (!existingWindow && embeddedStationMeta?.scheduleWindow) {
    existingWindow = applyWindow(embeddedStationMeta.scheduleWindow);
  }
  let tz: string;
  if (isServerRuntime) {
    tz = normalizeStationTimezone(
      rawInput?._meta?.stationTimezone || embeddedStationMeta?.stationTimezone || DEFAULT_STATION_TIMEZONE
    );
  } else {
    if (embeddedStationMeta?.stationTimezone && (!rawInput?._meta?.stationTimezone)) {
      setStationTimezone(embeddedStationMeta.stationTimezone);
    }
    if (embeddedStationMeta?.adminContactInfo !== undefined && !getAdminContactInfo()) {
      setAdminContactInfo(embeddedStationMeta.adminContactInfo);
    }
    if (embeddedStationMeta?.upNextPromo) {
      setUpNextPromoConfig(embeddedStationMeta.upNextPromo);
    }
    tz = getStationTimezone();
  }

  const effectiveWpm = getLiveReadWpm(existingWindow || DEFAULT_SCHEDULE_WINDOW_CONFIG);
  const isoNow = new Date().toISOString();
  const persistedRawList = rawList.filter(
    (item: any) => item && item.isUpNextPromo !== true && !String(item.id || '').startsWith('up-next-promo-')
  );

  const normalizeMediaItemInSlot = (mItem: any, gateItem: any, parentItem: any) => {
    const rawUrl = mItem?.mp3Url ?? gateItem?.mp3Url ?? '';
    const isScriptExt = typeof rawUrl === 'string' && /\.(txt|pdf|docx?|rtf|png|jpg|jpeg|webp|md)$/i.test(rawUrl);
    const hasInlineText = Boolean(
      (typeof mItem?.text === 'string' && mItem.text.trim()) ||
      (typeof mItem?.content === 'string' && mItem.content.trim()) ||
      (typeof mItem?.scriptText === 'string' && mItem.scriptText.trim()) ||
      (typeof mItem?.liveReadText === 'string' && mItem.liveReadText.trim()) ||
      (typeof gateItem?.text === 'string' && gateItem.text.trim()) ||
      (typeof gateItem?.content === 'string' && gateItem.content.trim()) ||
      (typeof gateItem?.scriptText === 'string' && gateItem.scriptText.trim()) ||
      (typeof gateItem?.liveReadText === 'string' && gateItem.liveReadText.trim()) ||
      (typeof parentItem?.text === 'string' && parentItem.text.trim()) ||
      (typeof parentItem?.content === 'string' && parentItem.content.trim()) ||
      (typeof parentItem?.scriptText === 'string' && parentItem.scriptText.trim()) ||
      (typeof parentItem?.liveReadText === 'string' && parentItem.liveReadText.trim())
    );
    const resolvedAssetType = mItem?.assetType || gateItem?.assetType || ((isScriptExt || hasInlineText) ? 'script' : 'audio');

    const rawApprox =
      mItem?.approximateReadTime ??
      mItem?.approxReadTime ??
      gateItem?.approximateReadTime ??
      gateItem?.approxReadTime ??
      parentItem?.approximateReadTime ??
      parentItem?.approxReadTime ??
      '';

    const rawIsAuto: boolean | undefined =
      typeof mItem?.isAutoReadTime === 'boolean'
        ? mItem.isAutoReadTime
        : typeof gateItem?.isAutoReadTime === 'boolean'
          ? gateItem.isAutoReadTime
          : undefined;

    let finalApproxReadTime = isMissingApproxReadTime(rawApprox) ? '' : String(rawApprox).trim();
    let finalIsAutoReadTime: boolean | undefined =
      resolvedAssetType === 'script' ? rawIsAuto : undefined;

    if (
      resolvedAssetType === 'script' &&
      (isReadableTextScriptTarget(rawUrl, resolvedAssetType) || hasInlineText)
    ) {
      if (rawIsAuto === true || !finalApproxReadTime) {
        const readableText = resolveReadableTextForScriptSlot(rawUrl, mItem || gateItem, parentItem, scriptTextResolver);
        const estimated = estimateWpmReadTimeFromText(readableText, effectiveWpm);
        if (estimated) {
          finalApproxReadTime = estimated;
        }
        finalIsAutoReadTime = true;
      } else if (rawIsAuto === undefined && scriptTextResolver) {
        const readableText = resolveReadableTextForScriptSlot(rawUrl, mItem || gateItem, parentItem, scriptTextResolver);
        if (readableText) {
          const cleanStored = finalApproxReadTime.replace(/^~\s*/, '').trim();
          const estCurrent = estimateWpmReadTimeFromText(readableText, effectiveWpm);
          const estDefault150 = estimateWpmReadTimeFromText(readableText, 150);
          const estPrior =
            priorEnvelopeWpm !== undefined
              ? estimateWpmReadTimeFromText(readableText, priorEnvelopeWpm)
              : '';
          if (
            cleanStored === estCurrent ||
            cleanStored === estDefault150 ||
            (estPrior && cleanStored === estPrior)
          ) {
            if (estCurrent) {
              finalApproxReadTime = estCurrent;
            }
            finalIsAutoReadTime = true;
          } else {
            finalIsAutoReadTime = false;
          }
        }
      }
    }

    return {
      mp3Url: rawUrl,
      assetType: resolvedAssetType,
      backupMp3Url: mItem?.backupMp3Url ?? gateItem?.backupMp3Url ?? '',
      approximateReadTime: finalApproxReadTime,
      ...(resolvedAssetType === 'script' && typeof finalIsAutoReadTime === 'boolean'
        ? { isAutoReadTime: finalIsAutoReadTime }
        : {}),
      duration: mItem?.duration ?? gateItem?.duration ?? '',
      fileSize: mItem?.fileSize ?? gateItem?.fileSize ?? '',
      ...(mItem?.inactivated ? { inactivated: true } : {}),
      ...(mItem?.inactivated && mItem?.inactivatedAt ? { inactivatedAt: String(mItem.inactivatedAt) } : {})
    };
  };

  const isLegacy015Envelope =
    !rawInput ||
    Array.isArray(rawInput) ||
    !rawInput._meta ||
    String(rawInput._meta?.lastModifiedBy || '').startsWith('0.15.');

  const normalizeScriptOrAudioSlot = (tItem: any, parentItem: any, idx: number, mIdx: number) => {
    const gateId = (typeof tItem?.id === 'string' && tItem.id.trim()) ? tItem.id : `mp3-${Date.now()}-${idx}-${mIdx}`;
    const isLegacy015Item =
      isLegacy015Envelope ||
      String(parentItem?.metadata?.lastModifiedBy || '').startsWith('0.15.');
    let rawMediaItems = Array.isArray(tItem?.mediaItems) && tItem.mediaItems.length > 0
      ? [...tItem.mediaItems]
      : [tItem];

    // If a v0.15.4/0.15.5 workstation edited the flat gate fields while preserving mediaItems on disk,
    // reconcile the primary active media item (not an inactivated historical item at index 0) with the updated flat gate fields.
    const primaryRawIdx = rawMediaItems.findIndex((mi: any) => !mi?.inactivated);
    const reconcileIdx = primaryRawIdx >= 0 ? primaryRawIdx : 0;
    if (
      isLegacy015Item &&
      Array.isArray(tItem?.mediaItems) &&
      tItem.mediaItems.length > 0 &&
      typeof tItem.mp3Url === 'string' &&
      tItem.mp3Url !== tItem.mediaItems[reconcileIdx]?.mp3Url
    ) {
      rawMediaItems[reconcileIdx] = {
        ...rawMediaItems[reconcileIdx],
        mp3Url: tItem.mp3Url,
        ...(tItem.assetType !== undefined ? { assetType: tItem.assetType } : {}),
        ...(tItem.backupMp3Url !== undefined ? { backupMp3Url: tItem.backupMp3Url } : {}),
        ...(tItem.approximateReadTime !== undefined ? { approximateReadTime: tItem.approximateReadTime } : {}),
        ...(tItem.duration !== undefined ? { duration: tItem.duration } : {}),
        ...(tItem.fileSize !== undefined ? { fileSize: tItem.fileSize } : {}),
      };
    }

    const mediaItems = rawMediaItems.map((mItem: any) =>
      normalizeMediaItemInSlot(mItem, tItem, parentItem)
    );
    const primaryItem = mediaItems.find((mi: any) => !mi?.inactivated) || mediaItems[0];

    return {
      id: gateId,
      startDate: tItem?.startDate || '',
      endDate: tItem?.endDate || '',
      ...(tItem?.inactivated ? { inactivated: true } : {}),
      ...(tItem?.inactivated && tItem?.inactivatedAt ? { inactivatedAt: String(tItem.inactivatedAt) } : {}),
      mediaItems,
      // Temporary Dual-Value Sibling Bridge for v0.15.4/0.15.5 coexistence:
      // Mirror primary mediaItem fields onto parent gate object so v0.15.4/5 readers see valid flat fields.
      mp3Url: primaryItem?.mp3Url ?? '',
      assetType: primaryItem?.assetType ?? 'audio',
      backupMp3Url: primaryItem?.backupMp3Url ?? '',
      approximateReadTime: primaryItem?.approximateReadTime ?? '',
      ...(typeof primaryItem?.isAutoReadTime === 'boolean'
        ? { isAutoReadTime: primaryItem.isAutoReadTime }
        : {}),
      duration: primaryItem?.duration ?? '',
      fileSize: primaryItem?.fileSize ?? '',
    };
  };

  const migrated = persistedRawList.map((item: any, idx: number) => {
    const timeGatedMp3s = Array.isArray(item.timeGatedMp3s) ? [...item.timeGatedMp3s] : [];
    const hasTopInlineText = Boolean(
      (typeof item?.text === 'string' && item.text.trim()) ||
      (typeof item?.content === 'string' && item.content.trim()) ||
      (typeof item?.scriptText === 'string' && item.scriptText.trim()) ||
      (typeof item?.liveReadText === 'string' && item.liveReadText.trim())
    );
    if (timeGatedMp3s.length === 0 && (item.mp3Url || hasTopInlineText)) {
      const isScript =
        (typeof item.mp3Url === 'string' && /\.(txt|pdf|docx?|rtf|png|jpg|jpeg|webp|md)$/i.test(item.mp3Url)) ||
        item.assetType === 'script' ||
        hasTopInlineText;
      timeGatedMp3s.push({
        id: `mp3-${Date.now()}-${idx}`,
        mp3Url: item.mp3Url || '',
        startDate: item.startDate || '',
        endDate: item.endDate || '',
        assetType: isScript ? 'script' : 'audio',
        backupMp3Url: item.backupMp3Url || '',
        approximateReadTime: item.approximateReadTime ?? item.approxReadTime ?? '',
        duration: item.duration || '',
        fileSize: ''
      });
    }

    const normalizedTimeGated = timeGatedMp3s.map((tItem: any, mIdx: number) =>
      normalizeScriptOrAudioSlot(tItem, item, idx, mIdx)
    );

    const meta = item.metadata || {};
    const rawRevisions = Array.isArray(item.revisions) ? item.revisions : [];
    const revisions = rawRevisions.map((rev: any, rIdx: number) => {
      if (!rev || typeof rev !== 'object') return rev;
      if (!Array.isArray(rev.timeGatedMp3s)) return rev;
      return {
        ...rev,
        timeGatedMp3s: rev.timeGatedMp3s.map((rSlot: any, rmIdx: number) =>
          normalizeScriptOrAudioSlot(rSlot, rev, idx * 1000 + rIdx, rmIdx)
        )
      };
    });

    const cleanItem: any = {
      id: item.id || `ann-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
      name: item.name || 'Untitled Announcement',
      type: item.type || 'basic-hourly',
      enabled: typeof item.enabled === 'boolean' ? item.enabled : true,
      minute: typeof item.minute === 'number' ? item.minute : 0,
      days: Array.isArray(item.days) ? item.days : [0, 1, 2, 3, 4, 5, 6],
      hours: Array.isArray(item.hours) ? item.hours : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
      gridRules: Array.isArray(item.gridRules) ? item.gridRules : [],
      startDate: item.startDate || '',
      endDate: item.endDate || '',
      timeGatedMp3s: normalizedTimeGated,
      validFrom: resolveSeededValidFrom(item.validFrom, revisions),
      validTo: item.validTo !== undefined ? item.validTo : null,
      isDeleted: typeof item.isDeleted === 'boolean' ? item.isDeleted : false,
      revisions,
      metadata: {
        createdBy: meta.createdBy || 'Admin',
        createdDate: meta.createdDate || isoNow,
        lastModifiedBy: meta.lastModifiedBy || lastModifiedBy,
        lastModifiedDate: meta.lastModifiedDate || isoNow
      }
    };
    if (item.date) cleanItem.date = item.date;
    if (item.time) cleanItem.time = item.time;
    return backfillLegacyAnnouncementRevisions(cleanItem, rawLogs, tz);
  });

  const highestAppVersion = resolveHighestAppVersion(
    rawInput?._meta?.highestAppVersion,
    rawInput?._meta?.lastModifiedBy,
    embeddedStationMeta?.highestAppVersion,
    lastModifiedBy,
    CURRENT_APP_VERSION
  );

  if (migrated.length > 0) {
    const stationMetaContact = isServerRuntime
      ? (typeof embeddedStationMeta?.adminContactInfo === 'string' ? embeddedStationMeta.adminContactInfo.trim() : '')
      : getAdminContactInfo();
    const stationMetaUpNext = isServerRuntime
      ? normalizeUpNextPromoConfig(embeddedStationMeta?.upNextPromo)
      : getUpNextPromoConfig();
    const stationMetaWindow = existingWindow || (isServerRuntime
      ? normalizeScheduleWindowConfig(embeddedStationMeta?.scheduleWindow)
      : getScheduleWindowConfig());
    migrated[0] = {
      ...migrated[0],
      _stationMeta: {
        stationTimezone: tz,
        adminContactInfo: stationMetaContact,
        upNextPromo: stationMetaUpNext,
        scheduleWindow: stationMetaWindow,
        ...(Array.isArray(embeddedStationMeta?.adminMessages) ? { adminMessages: embeddedStationMeta.adminMessages } : {}),
        highestAppVersion
      }
    };
  }

  counter += 1;
  const envelope: DataEnvelope<any[]> = {
    _meta: {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      minAppVersion: CURRENT_MIN_APP_VERSION,
      lastModifiedBy: lastModifiedBy,
      highestAppVersion,
      lastModifiedAt: isoNow,
      ...(existingWindow ? { scheduleWindow: existingWindow } : {})
    },
    AnnouncementsBackupCounter: counter,
    data: migrated
  };

  return { envelope, data: migrated };
}

/**
 * Deterministically normalizes and migrates a raw Shows JSON payload into canonical Schema v1 format
 * while preserving v0.15.4/0.15.5 fields alongside v0.19.0 sibling fields.
 */
export function migrateShowsPayload(
  rawInput: any,
  lastModifiedBy = CURRENT_APP_VERSION,
  existingCounter = 0,
  explicitStationTimezone?: string,
  explicitAdminContactInfo?: string,
  explicitUpNextPromo?: Partial<UpNextPromoSettings>,
  explicitScheduleWindow?: Partial<ScheduleWindowConfig>,
  explicitAdminMessages?: AdminMessage[]
): { envelope: DataEnvelope<any[]>; data: any[] } {
  let rawList: any[] = [];
  let counter = existingCounter;
  let resolvedScheduleWindow: Partial<ScheduleWindowConfig> | undefined = explicitScheduleWindow;
  let resolvedTimezone: string | undefined = explicitStationTimezone;
  let resolvedAdminContact: string | undefined = explicitAdminContactInfo;
  let resolvedUpNextPromo: Partial<UpNextPromoSettings> | undefined = explicitUpNextPromo;
  let resolvedAdminMessages: AdminMessage[] | undefined = explicitAdminMessages;
  if (rawInput && typeof rawInput === 'object' && !Array.isArray(rawInput)) {
    rawList = Array.isArray(rawInput.data) ? rawInput.data : [];
    if (typeof rawInput.ShowsBackupCounter === 'number') {
      counter = rawInput.ShowsBackupCounter;
    }
    if (!resolvedScheduleWindow) {
      resolvedScheduleWindow = rawInput.scheduleWindow || rawInput._meta?.scheduleWindow;
    }
    if (!resolvedTimezone) {
      resolvedTimezone = rawInput._meta?.stationTimezone || rawInput.stationTimezone;
    }
    if (resolvedAdminContact === undefined) {
      resolvedAdminContact =
        rawInput.adminContactInfo !== undefined
          ? rawInput.adminContactInfo
          : rawInput._meta?.adminContactInfo;
    }
    if (!resolvedUpNextPromo) {
      resolvedUpNextPromo = rawInput.upNextPromo || rawInput._meta?.upNextPromo;
    }
    if (resolvedAdminMessages === undefined) {
      if (Array.isArray(rawInput.adminMessages)) {
        resolvedAdminMessages = rawInput.adminMessages;
      } else if (Array.isArray(rawInput._meta?.adminMessages)) {
        resolvedAdminMessages = rawInput._meta.adminMessages;
      }
    }
  } else if (Array.isArray(rawInput)) {
    rawList = rawInput;
  }

  // Fallback to item-level _stationMeta carrier (preserved across v0.15.4 /api/trigger-backup envelope rewrites)
  const embeddedShowMeta = rawList.find((it: any) => it && typeof it._stationMeta === 'object')?._stationMeta;
  if (embeddedShowMeta) {
    if (!resolvedTimezone && embeddedShowMeta.stationTimezone) {
      resolvedTimezone = embeddedShowMeta.stationTimezone;
    }
    if (resolvedAdminContact === undefined && embeddedShowMeta.adminContactInfo !== undefined) {
      resolvedAdminContact = embeddedShowMeta.adminContactInfo;
    }
    if (!resolvedUpNextPromo && embeddedShowMeta.upNextPromo) {
      resolvedUpNextPromo = embeddedShowMeta.upNextPromo;
    }
    if (!resolvedScheduleWindow && embeddedShowMeta.scheduleWindow) {
      resolvedScheduleWindow = embeddedShowMeta.scheduleWindow;
    }
    if (resolvedAdminMessages === undefined && Array.isArray(embeddedShowMeta.adminMessages)) {
      resolvedAdminMessages = embeddedShowMeta.adminMessages;
    }
  }

  const isServerRuntime = typeof window === 'undefined';
  const finalTimezone = isServerRuntime
    ? normalizeStationTimezone(resolvedTimezone)
    : setStationTimezone(resolvedTimezone || getStationTimezone());
  const finalAdminContact = isServerRuntime
    ? (resolvedAdminContact !== undefined && resolvedAdminContact !== null ? String(resolvedAdminContact).trim() : '')
    : (resolvedAdminContact !== undefined ? setAdminContactInfo(resolvedAdminContact) : getAdminContactInfo());
  const finalUpNextPromo = isServerRuntime
    ? normalizeUpNextPromoConfig(resolvedUpNextPromo)
    : (resolvedUpNextPromo !== undefined ? setUpNextPromoConfig(resolvedUpNextPromo) : getUpNextPromoConfig());
  const finalScheduleWindow = isServerRuntime
    ? normalizeScheduleWindowConfig(resolvedScheduleWindow)
    : (resolvedScheduleWindow !== undefined ? setScheduleWindowConfig(resolvedScheduleWindow) : getScheduleWindowConfig());
  const finalAdminMessages = isServerRuntime
    ? (Array.isArray(resolvedAdminMessages) ? resolvedAdminMessages.filter((m) => m && typeof m === 'object') : [])
    : (resolvedAdminMessages !== undefined ? setAdminMessages(resolvedAdminMessages) : getAdminMessages());

  const isoNow = new Date().toISOString();
  const highestAppVersion = resolveHighestAppVersion(
    rawInput?._meta?.highestAppVersion,
    rawInput?._meta?.lastModifiedBy,
    embeddedShowMeta?.highestAppVersion,
    lastModifiedBy,
    CURRENT_APP_VERSION
  );
  const migrated = rawList.map((item: any, idx: number) => {
    const rawName = item.name || `Show ${idx + 1}`;
    const cleanShort = item.nameShort || rawName.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 16) || `Show_${idx + 1}`;
    const rawRevisions = Array.isArray(item.revisions) ? item.revisions : [];
    const revisions = rawRevisions.map((rev: any) => ({
      ...rev,
      includeInUpNext: typeof rev?.includeInUpNext === 'boolean' ? rev.includeInUpNext : true
    }));
    return {
      id: item.id || `show-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
      name: rawName,
      nameShort: cleanShort,
      day: item.day || 'Monday',
      startHour: typeof item.startHour === 'number' ? item.startHour : 9,
      startMinute: typeof item.startMinute === 'number' ? item.startMinute : 0,
      durationHours: typeof item.durationHours === 'number' ? item.durationHours : 1,
      durationMinutes: typeof item.durationMinutes === 'number' ? item.durationMinutes : 0,
      host: item.host || '',
      description: item.description || '',
      active: typeof item.active === 'boolean' ? item.active : true,
      includeInUpNext: typeof item.includeInUpNext === 'boolean' ? item.includeInUpNext : true,
      validFrom: resolveSeededValidFrom(item.validFrom, revisions),
      validTo: item.validTo !== undefined ? item.validTo : null,
      isDeleted: typeof item.isDeleted === 'boolean' ? item.isDeleted : false,
      revisions,
      ...(idx === 0
        ? {
            _stationMeta: {
              stationTimezone: finalTimezone,
              adminContactInfo: finalAdminContact,
              upNextPromo: finalUpNextPromo,
              scheduleWindow: finalScheduleWindow,
              adminMessages: finalAdminMessages,
              highestAppVersion
            }
          }
        : {})
    };
  });

  counter += 1;
  const envelope: DataEnvelope<any[]> = {
    _meta: {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      minAppVersion: CURRENT_MIN_APP_VERSION,
      lastModifiedBy: lastModifiedBy,
      highestAppVersion,
      lastModifiedAt: isoNow,
      stationTimezone: finalTimezone,
      ...(finalAdminContact ? { adminContactInfo: finalAdminContact } : {}),
      upNextPromo: finalUpNextPromo,
      scheduleWindow: finalScheduleWindow,
      adminMessages: finalAdminMessages
    },
    stationTimezone: finalTimezone,
    ...(finalAdminContact ? { adminContactInfo: finalAdminContact } : {}),
    upNextPromo: finalUpNextPromo,
    scheduleWindow: finalScheduleWindow,
    adminMessages: finalAdminMessages,
    ShowsBackupCounter: counter,
    data: migrated
  };

  return { envelope, data: migrated };
}

/**
 * Dual-Value Sibling Data Bridge for LogEntry:
 * Ensures both v0.15.4/0.15.5 fields (timestamp, announcementTime, logTimeStamp)
 * and v0.18.x/0.19.0 sibling fields (scheduledFor, executedAt) are populated.
 */
export function seedLogEntrySiblings(entry: any): any {
  if (!entry || typeof entry !== 'object') return entry;
  const fallbackNow = new Date().toISOString();
  const executedIso = entry.executedAt || entry.logTimeStamp || entry.timestamp || entry.announcementTime || entry.scheduledFor || fallbackNow;
  const scheduledIso = entry.announcementTime || entry.scheduledFor || entry.timestamp || executedIso;
  const timestampIso = entry.timestamp || scheduledIso;
  const fn = String(entry.mp3Name || '').toLowerCase();
  const derivedAssetType =
    entry.assetType ||
    (entry.status === 'acknowledged'
      ? 'message'
      : (fn.endsWith('.txt') || fn.endsWith('.pdf') || fn.endsWith('.png') || fn.endsWith('.jpg') || fn.endsWith('.jpeg') || fn.endsWith('.webp') || fn.endsWith('.md'))
        ? 'script'
        : 'audio');

  return {
    ...entry,
    timestamp: timestampIso,
    announcementTime: entry.announcementTime || scheduledIso,
    logTimeStamp: entry.logTimeStamp || executedIso,
    scheduledFor: entry.announcementTime || entry.scheduledFor || scheduledIso,
    executedAt: entry.executedAt || executedIso,
    status: entry.status || 'played',
    assetType: derivedAssetType
  };
}

/**
 * Deterministically normalizes and migrates a raw Logs JSON payload,
 * seeding dual-value sibling fields across all entries for v0.15.4/5 <-> v0.19.0 coexistence.
 */
export function migrateLogsPayload(
  rawInput: any,
  lastModifiedBy = CURRENT_APP_VERSION,
  existingCounter = 0
): { envelope: DataEnvelope<any[]>; data: any[] } {
  let rawList: any[] = [];
  let counter = existingCounter;
  if (rawInput && typeof rawInput === 'object' && !Array.isArray(rawInput)) {
    rawList = Array.isArray(rawInput.data) ? rawInput.data : [];
    if (typeof rawInput.LogsBackupCounter === 'number') {
      counter = rawInput.LogsBackupCounter;
    }
  } else if (Array.isArray(rawInput)) {
    rawList = rawInput;
  }

  const isoNow = new Date().toISOString();
  const migrated = rawList.map(item => seedLogEntrySiblings(item));
  counter += 1;

  const highestAppVersion = resolveHighestAppVersion(
    rawInput?._meta?.highestAppVersion,
    rawInput?._meta?.lastModifiedBy,
    lastModifiedBy,
    CURRENT_APP_VERSION
  );
  const envelope: DataEnvelope<any[]> = {
    _meta: {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      minAppVersion: CURRENT_MIN_APP_VERSION,
      lastModifiedBy: lastModifiedBy,
      highestAppVersion,
      lastModifiedAt: isoNow
    },
    LogsBackupCounter: counter,
    data: migrated
  };

  return { envelope, data: migrated };
}

/**
 * Evaluates compatibility of a loaded JSON payload against the current AMP executable
 */
export function assessDataCompatibility(meta?: Partial<DataMetaHeader> | null): CompatibilityReport {
  const schemaVersion = meta?.schemaVersion !== undefined ? meta.schemaVersion : 0;
  const minAppVersion = meta?.minAppVersion || "0.16.0";
  const lastModifiedBy = meta?.lastModifiedBy || "0.15.0";
  const highestAppVersion = resolveHighestAppVersion(
    meta?.highestAppVersion,
    meta?.lastModifiedBy,
    minAppVersion
  );

  // Check 1: Forward Incompatibility (File was written by a newer version requiring newer minimum app)
  if (
    (meta?.minAppVersion && compareSemver(meta.minAppVersion, CURRENT_APP_VERSION) > 0) ||
    schemaVersion > CURRENT_SCHEMA_VERSION
  ) {
    return {
      status: 'NEWER_VERSION_DETECTED',
      schemaVersion,
      minAppVersion,
      lastModifiedBy,
      highestAppVersion,
      reason: `Data requires minimum AMP version v${minAppVersion}, but current application is v${CURRENT_APP_VERSION}.`
    };
  }

  // Check 2: Backward Incompatibility (File has legacy or older schema version)
  if (schemaVersion < CURRENT_SCHEMA_VERSION) {
    return {
      status: 'OLDER_VERSION_DETECTED',
      schemaVersion,
      minAppVersion,
      lastModifiedBy,
      highestAppVersion,
      reason: `Data schema (v${schemaVersion}) is older than current AMP native schema (v${CURRENT_SCHEMA_VERSION}).`
    };
  }

  return {
    status: 'COMPATIBLE',
    schemaVersion,
    minAppVersion,
    lastModifiedBy,
    highestAppVersion
  };
}
