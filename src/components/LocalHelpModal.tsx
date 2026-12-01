/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  HelpCircle,
  HardDrive,
  Network,
  ShieldCheck,
  ShieldAlert,
  Download,
  Folder,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Clock,
  Lock,
  Type,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  STATION_TIMEZONE_OPTIONS,
  getStationTimezone,
  setStationTimezone,
  getStationTimezoneOption,
  getAdminContactInfo,
  setAdminContactInfo,
  UpNextPromoSettings,
  getUpNextPromoConfig,
  setUpNextPromoConfig,
  ScheduleWindowConfig,
  getScheduleWindowConfig,
  setScheduleWindowConfig,
  getShowLookaroundMinutes,
  formatLookaroundHhMm,
  parseLookaroundHhMm,
  getLiveReadWpm,
  LiveReadFontFamily,
  DEFAULT_LIVE_READ_FONT_SIZE,
  DEFAULT_LIVE_READ_FONT_FAMILY,
  LIVE_READ_FONT_FAMILY_OPTIONS,
  getDefaultLiveReadFontSize,
  getDefaultLiveReadFontFamily,
  getLiveReadFontFamilyOption,
  getLiveReadFontFamilyCss,
} from '../lib/compatibility';
import { clearAudioCache } from '../lib/driveService';
import { Show } from '../types';
import { MachinePersonaSection } from './MachinePersonaSection';
import { BackupRecoverySection, BackupTargetKey } from './BackupRecoverySection';

interface LocalHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdminApp?: boolean;
  isAdmin?: boolean;
  onAdminToggle?: (val: boolean) => void;
  shows?: Show[];
  stationTimezone?: string;
  onSaveStationTimezone?: (newTimezone: string) => Promise<boolean | void> | void;
  adminContactInfo?: string;
  onSaveAdminContactInfo?: (newContact: string) => Promise<boolean | void> | void;
  upNextPromoConfig?: UpNextPromoSettings;
  onSaveUpNextPromoConfig?: (newConfig: UpNextPromoSettings) => Promise<boolean | void> | void;
  scheduleWindowConfig?: ScheduleWindowConfig;
  onSaveScheduleWindowConfig?: (newConfig: ScheduleWindowConfig) => Promise<boolean | void> | void;
  autoOpenBackupTarget?: BackupTargetKey | null;
  onClearAutoOpenBackupTarget?: () => void;
  onBackupRestored?: () => Promise<void> | void;
}

export default function LocalHelpModal({
  isOpen,
  onClose,
  isAdminApp = false,
  isAdmin = false,
  onAdminToggle,
  shows = [],
  stationTimezone,
  onSaveStationTimezone,
  adminContactInfo,
  onSaveAdminContactInfo,
  upNextPromoConfig,
  onSaveUpNextPromoConfig,
  scheduleWindowConfig,
  onSaveScheduleWindowConfig,
  autoOpenBackupTarget = null,
  onClearAutoOpenBackupTarget,
  onBackupRestored,
}: LocalHelpModalProps) {
  const [confirmAction, setConfirmAction] = useState<'keep_folders' | 'full' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [tzEditStage, setTzEditStage] = useState<'locked' | 'confirm_unlock' | 'editing' | 'confirm_save'>('locked');
  const [draftTimezone, setDraftTimezone] = useState<string>(() => stationTimezone || getStationTimezone());
  const [isSavingTz, setIsSavingTz] = useState(false);
  const [tzStatusMessage, setTzStatusMessage] = useState<string | null>(null);

  const [contactEditStage, setContactEditStage] = useState<'locked' | 'editing'>('locked');
  const [draftAdminContact, setDraftAdminContact] = useState<string>(() =>
    adminContactInfo !== undefined ? adminContactInfo : getAdminContactInfo()
  );
  const [isSavingContact, setIsSavingContact] = useState(false);
  const [contactStatusMessage, setContactStatusMessage] = useState<string | null>(null);

  const [upNextEditStage, setUpNextEditStage] = useState<'locked' | 'editing'>('locked');
  const [draftUpNextEnabled, setDraftUpNextEnabled] = useState<boolean>(() =>
    (upNextPromoConfig || getUpNextPromoConfig()).enabled
  );
  const [draftUpNextMinutes, setDraftUpNextMinutes] = useState<number>(() =>
    (upNextPromoConfig || getUpNextPromoConfig()).minutesBefore
  );
  const [isSavingUpNext, setIsSavingUpNext] = useState(false);
  const [upNextStatusMessage, setUpNextStatusMessage] = useState<string | null>(null);

  const [windowEditStage, setWindowEditStage] = useState<'locked' | 'editing'>('locked');
  const [draftWindowBefore, setDraftWindowBefore] = useState<number>(() =>
    (scheduleWindowConfig || getScheduleWindowConfig()).windowBeforeMinutes
  );
  const [draftWindowAfter, setDraftWindowAfter] = useState<number>(() =>
    (scheduleWindowConfig || getScheduleWindowConfig()).windowAfterMinutes
  );
  const [draftShowLookaroundText, setDraftShowLookaroundText] = useState<string>(() =>
    formatLookaroundHhMm(scheduleWindowConfig || getScheduleWindowConfig())
  );
  const [isSavingWindow, setIsSavingWindow] = useState(false);
  const [windowStatusMessage, setWindowStatusMessage] = useState<string | null>(null);

  const [wpmEditStage, setWpmEditStage] = useState<'locked' | 'editing'>('locked');
  const [draftLiveReadWpm, setDraftLiveReadWpm] = useState<number>(() =>
    getLiveReadWpm(scheduleWindowConfig || getScheduleWindowConfig())
  );
  const [draftLiveReadWpmText, setDraftLiveReadWpmText] = useState<string>(() =>
    String(getLiveReadWpm(scheduleWindowConfig || getScheduleWindowConfig()))
  );
  const [isSavingWpm, setIsSavingWpm] = useState(false);
  const [wpmStatusMessage, setWpmStatusMessage] = useState<string | null>(null);

  const [fontEditStage, setFontEditStage] = useState<'locked' | 'editing'>('locked');
  const [draftLiveReadFontSize, setDraftLiveReadFontSize] = useState<number>(() =>
    getDefaultLiveReadFontSize(scheduleWindowConfig || getScheduleWindowConfig())
  );
  const [draftLiveReadFontSizeText, setDraftLiveReadFontSizeText] = useState<string>(() =>
    String(getDefaultLiveReadFontSize(scheduleWindowConfig || getScheduleWindowConfig()))
  );
  const [draftLiveReadFontFamily, setDraftLiveReadFontFamily] = useState<LiveReadFontFamily>(() =>
    getDefaultLiveReadFontFamily(scheduleWindowConfig || getScheduleWindowConfig())
  );
  const [isSavingFont, setIsSavingFont] = useState(false);
  const [fontStatusMessage, setFontStatusMessage] = useState<string | null>(null);
  const [isPersonaEditing, setIsPersonaEditing] = useState(false);
  const [personaResetSignal, setPersonaResetSignal] = useState(0);
  const [showUnsavedCloseConfirm, setShowUnsavedCloseConfirm] = useState(false);

  const fontSampleRef = useRef<HTMLDivElement | null>(null);
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const pendingBackupScrollRef = useRef<boolean>(false);
  const backupScrollTimerRef = useRef<number | null>(null);

  const resetAllEditStates = () => {
    setTzEditStage('locked');
    setContactEditStage('locked');
    setUpNextEditStage('locked');
    setWindowEditStage('locked');
    setWpmEditStage('locked');
    setFontEditStage('locked');
    setConfirmAction(null);
    setStatusMessage(null);
    setShowUnsavedCloseConfirm(false);
    setIsPersonaEditing(false);
    setPersonaResetSignal((c) => c + 1);
  };

  useEffect(() => {
    if (!isOpen) {
      resetAllEditStates();
      pendingBackupScrollRef.current = false;
      if (backupScrollTimerRef.current !== null) {
        window.clearTimeout(backupScrollTimerRef.current);
        backupScrollTimerRef.current = null;
      }
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (backupScrollTimerRef.current !== null) {
        window.clearTimeout(backupScrollTimerRef.current);
        backupScrollTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen && autoOpenBackupTarget) {
      pendingBackupScrollRef.current = true;
    }
  }, [isOpen, autoOpenBackupTarget]);

  useEffect(() => {
    if (!isOpen || !isAdmin || !pendingBackupScrollRef.current) return;
    pendingBackupScrollRef.current = false;

    const scrollToBackup = () => {
      const container = contentScrollRef.current;
      const el = document.getElementById('backup-recovery');
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'end' });
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToBackup);
    });
    if (backupScrollTimerRef.current !== null) {
      window.clearTimeout(backupScrollTimerRef.current);
    }
    backupScrollTimerRef.current = window.setTimeout(() => {
      backupScrollTimerRef.current = null;
      scrollToBackup();
    }, 100);
  }, [isOpen, isAdmin, autoOpenBackupTarget]);

  useEffect(() => {
    if (fontEditStage === 'editing') {
      requestAnimationFrame(() => {
        fontSampleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }, [fontEditStage]);

  if (!isOpen) return null;

  const activeTz = stationTimezone || getStationTimezone();
  const activeTzOption = getStationTimezoneOption(activeTz);
  const draftTzOption = getStationTimezoneOption(draftTimezone);
  const activeAdminContact = adminContactInfo !== undefined ? adminContactInfo : getAdminContactInfo();
  const activeUpNext = upNextPromoConfig || getUpNextPromoConfig();
  const activeScheduleWindow = scheduleWindowConfig || getScheduleWindowConfig();
  const activeLiveReadWpm = getLiveReadWpm(activeScheduleWindow);
  const activeLiveReadFontSize = getDefaultLiveReadFontSize(activeScheduleWindow);
  const activeLiveReadFontFamily = getDefaultLiveReadFontFamily(activeScheduleWindow);
  const activeLiveReadFontOption = getLiveReadFontFamilyOption(activeLiveReadFontFamily);
  const previewFontSize = fontEditStage === 'editing' ? draftLiveReadFontSize : activeLiveReadFontSize;
  const previewFontFamily = fontEditStage === 'editing' ? draftLiveReadFontFamily : activeLiveReadFontFamily;
  const previewFontOption = getLiveReadFontFamilyOption(previewFontFamily);

  const handleExecuteReset = async (keepFolders: boolean) => {
    setIsProcessing(true);
    setStatusMessage(
      keepFolders
        ? 'Resetting preferences and clearing runtime cache (preserving folder links)...'
        : 'Performing full factory reset and clearing runtime caches...'
    );

    try {
      let preservedFolders: Record<string, any> | null = null;
      if (keepFolders) {
        try {
          const raw = localStorage.getItem('amp_location_settings');
          if (raw) {
            const parsed = JSON.parse(raw);
            preservedFolders = {
              mode: parsed.mode || 'Local',
              localPathAmp: parsed.localPathAmp || '',
              driveFolderAmp: parsed.driveFolderAmp || '',
              paths: parsed.paths || null,
              localPathMP3s: parsed.localPathMP3s || '',
              localPathMediaAnnouncements: parsed.localPathMediaAnnouncements || '',
              localPathMediaEvergreens: parsed.localPathMediaEvergreens || '',
              localPathMediaShows: parsed.localPathMediaShows || '',
              localPathLogs: parsed.localPathLogs || '',
              localPathCalendar: parsed.localPathCalendar || '',
              driveFolderLogs: parsed.driveFolderLogs || '',
              driveFolderMP3s: parsed.driveFolderMP3s || '',
              driveFolderPreferences: parsed.driveFolderPreferences || '',
              driveFolderAnnouncements: parsed.driveFolderAnnouncements || '',
              driveFolderEvergreens: parsed.driveFolderEvergreens || '',
              driveFolderShows: parsed.driveFolderShows || '',
            };
          }
        } catch (_) {}
      }

      await fetch('/api/settings/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keepFolders }),
      });

      if (typeof window !== 'undefined' && window.electronAPI?.clearAppCache) {
        try {
          await window.electronAPI.clearAppCache({ keepFolders });
        } catch (ipcErr) {
          console.warn('Electron clearAppCache warning:', ipcErr);
        }
      }

      try {
        clearAudioCache();
      } catch (_) {}

      localStorage.clear();
      sessionStorage.clear();

      if (keepFolders && preservedFolders) {
        localStorage.setItem('amp_location_settings', JSON.stringify(preservedFolders));
      }

      document.documentElement.classList.remove('dark', 'theme-dark-test');
      document.documentElement.classList.add('theme-light');

      setStatusMessage('Reset complete. Reloading...');
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } catch (err) {
      console.error('Reset error:', err);
      setStatusMessage('Error executing reset. Please retry.');
      setIsProcessing(false);
    }
  };

  const hasOpenEdits =
    isPersonaEditing ||
    tzEditStage !== 'locked' ||
    contactEditStage !== 'locked' ||
    upNextEditStage !== 'locked' ||
    windowEditStage !== 'locked' ||
    wpmEditStage !== 'locked' ||
    fontEditStage !== 'locked';

  const handleRequestClose = () => {
    if (isProcessing) return;
    if (hasOpenEdits) {
      setShowUnsavedCloseConfirm(true);
      return;
    }
    resetAllEditStates();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-2 sm:p-4 text-left">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-2.5 sm:px-4 sm:py-3 border-b border-slate-200 shrink-0 bg-slate-50/80 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 shrink-0" />
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-900 font-sans truncate">
              Sync Folder &amp; Setup Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={handleRequestClose}
            className="text-slate-500 hover:text-slate-900 p-1 rounded hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isAdminApp && !isAdmin ? (
          <div className="flex flex-col items-center justify-center p-5 sm:p-6 text-center bg-white overflow-y-auto">
            <div className="bg-orange-50 p-4 rounded-full mb-3.5">
              <ShieldAlert className="w-10 h-10 text-orange-500" />
            </div>
            <h2 className="text-xs font-black text-slate-800 uppercase tracking-tighter mb-1.5">
              For Administrators ONLY
            </h2>
            <p className="text-xs text-slate-500 max-w-[280px] mb-4 leading-relaxed font-medium">
              Please don&apos;t change or edit unless you know how it all works. Thanks!
            </p>
            <div className="w-full max-w-[320px] mb-5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-left">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500 block mb-1">
                Admin Contact
              </span>
              <p className="text-xs font-bold text-slate-800 whitespace-pre-wrap break-words leading-snug">
                {activeAdminContact || 'No admin contact info saved yet. Configure in Admin Mode under Calendar or Folders > Help.'}
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row items-center gap-2 w-full justify-center">
              <button
                type="button"
                onClick={handleRequestClose}
                className="w-full sm:w-auto px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold uppercase rounded border border-slate-300 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => onAdminToggle?.(true)}
                className="w-full sm:w-auto admin-challenge-btn px-5 py-2 bg-slate-900 text-white rounded text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                Enter Admin Mode
              </button>
            </div>
          </div>
        ) : (
        <>
        {/* Content */}
        <div
          ref={contentScrollRef}
          className="p-3 sm:p-5 overflow-y-auto space-y-4 sm:space-y-5 text-slate-700 font-sans text-sm leading-relaxed custom-scrollbar"
        >
          
          {/* Section 1: Intro */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-sm font-bold text-slate-900 block mb-1">How Collaborative Sync Works</span>
            <p className="text-slate-600 mb-3.5">
              This app keeps your team in sync by sharing broadcast calendars and logs through a shared folder on cloud storage or a local office network.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <a
                href="#access-requirements"
                className="px-2 py-2 bg-slate-100 hover:bg-slate-200 text-purple-700 border border-slate-300 rounded text-sm font-bold tracking-tight text-center leading-tight transition-all cursor-pointer flex items-center justify-center min-h-[44px]"
              >
                Folder settings
              </a>
              <a
                href="#cloud-platforms"
                className="px-2 py-2 bg-slate-100 hover:bg-slate-200 text-purple-700 border border-slate-300 rounded text-sm font-bold tracking-tight text-center leading-tight transition-all cursor-pointer flex items-center justify-center min-h-[44px]"
              >
                Cloud Services
              </a>
              <a
                href="#office-local"
                className="px-2 py-2 bg-slate-100 hover:bg-slate-200 text-purple-700 border border-slate-300 rounded text-sm font-bold tracking-tight text-center leading-tight transition-all cursor-pointer flex items-center justify-center min-h-[44px]"
              >
                Office / PC
              </a>
              <a
                href="#macos-noindex"
                className="px-2 py-2 bg-slate-100 hover:bg-slate-200 text-purple-700 border border-slate-300 rounded text-sm font-bold tracking-tight text-center leading-tight transition-all cursor-pointer flex items-center justify-center min-h-[44px]"
              >
                macOS .noindex
              </a>
              <a
                href="#system-reset"
                className="px-2 py-2 bg-slate-100 hover:bg-slate-200 text-rose-700 border border-slate-300 rounded text-sm font-bold tracking-tight text-center leading-tight transition-all cursor-pointer flex items-center justify-center min-h-[44px] col-span-2 sm:col-span-1"
              >
                Reset &amp; Defaults
              </a>
            </div>
          </div>

          {/* Section 2: Folder Settings & Permissions */}
          <div className="space-y-3" id="access-requirements">
            <h3 className="text-sm font-black uppercase tracking-widest text-blue-600 flex items-center gap-2 border-b border-slate-200 pb-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Folder settings &amp; permissions</span>
            </h3>
            <p className="text-slate-600">
              When you choose a main station folder, the application automatically manages and creates these 5 subfolders within it:
            </p>
            <div className="space-y-2">
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                <strong className="text-slate-900 font-bold block">1. Settings Folder (settings/ &mdash; Read &amp; Write)</strong>
                <span className="text-slate-600 text-sm block mt-0.5">
                  Stores schedule files (announcements.json, shows_schedule.json) and automated backups. Requires full read and write access so admins and schedulers can update programming.
                </span>
              </div>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                <strong className="text-slate-900 font-bold block">2. Logs Folder (logs/ &mdash; Read &amp; Write)</strong>
                <span className="text-slate-600 text-sm block mt-0.5">
                  Stores daily playout logs and audit history files (log_YYYY-MM-DD.json). Requires full read and write access so the broadcast player can continuously record play history.
                </span>
              </div>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                <strong className="text-slate-900 font-bold block">3. Media Announcements (media_announcements/ &mdash; Read-Only or Read-Write)</strong>
                <span className="text-slate-600 text-sm block mt-0.5">
                  Stores station IDs, PSAs, promos, and underwriting cart audio. Can be Read-Only on playback machines, or Read-Write on production workstations uploading new spots.
                </span>
              </div>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                <strong className="text-slate-900 font-bold block">4. Media Evergreens (media_evergreens/ &mdash; Read-Only or Read-Write)</strong>
                <span className="text-slate-600 text-sm block mt-0.5">
                  Stores prerecorded fallback show episodes organized by show name. Can be Read-Only for playout machines, or Read-Write for show producers.
                </span>
              </div>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                <strong className="text-slate-900 font-bold block">5. Media Shows (media_shows/ &mdash; Read-Only or Read-Write)</strong>
                <span className="text-slate-600 text-sm block mt-0.5">
                  Stores scheduled show tracks, episodic media, and playlist files. Can be Read-Only for playback terminals, or Read-Write for audio uploaders.
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 italic mt-1">
              Note: Pointing to one main root folder (e.g. AMP_files.noindex/) handles all 5 folders automatically. Individual folder overrides are available in Advanced folder settings if needed.
            </p>
          </div>

          {/* Section 3: Commercial Cloud Setup & Apps */}
          <div className="space-y-3" id="cloud-platforms">
            <h3 className="text-sm font-black uppercase tracking-widest text-blue-600 flex items-center gap-2 border-b border-slate-200 pb-1.5">
              <HardDrive className="w-4 h-4" />
              <span>Cloud Services</span>
            </h3>
            <p className="text-slate-600">
              These cloud services are common and can be used with your OS.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
              {/* Google Drive */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between text-left">
                <div>
                  <strong className="text-slate-900 font-bold block mb-1">Google Drive</strong>
                  <span className="text-slate-600 text-sm block leading-normal mb-3">
                    Choose "Mirror Files" or select "Available Offline" so MP3 files play instantly without streaming lag.
                  </span>
                </div>
                <a
                  href="https://www.google.com/drive/download/"
                  target="_blank"
                  rel="noreferrer referrer"
                  className="mt-auto px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded text-sm font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download App</span>
                </a>
              </div>

              {/* OneDrive */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between text-left">
                <div>
                  <strong className="text-slate-900 font-bold block mb-1">Microsoft OneDrive</strong>
                  <span className="text-slate-600 text-sm block leading-normal mb-3">
                    Right-click your folder and choose "Always keep on this device" so files play offline reliably.
                  </span>
                </div>
                <a
                  href="https://www.microsoft.com/en-us/microsoft-365/onedrive/download"
                  target="_blank"
                  rel="noreferrer referrer"
                  className="mt-auto px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded text-sm font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download App</span>
                </a>
              </div>

              {/* Dropbox */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between text-left">
                <div>
                  <strong className="text-slate-900 font-bold block mb-1">Dropbox</strong>
                  <span className="text-slate-600 text-sm block leading-normal mb-3">
                    Right-click folder assets and choose "Make available offline" to avoid playback delays.
                  </span>
                </div>
                <a
                  href="https://www.dropbox.com/install"
                  target="_blank"
                  rel="noreferrer referrer"
                  className="mt-auto px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded text-sm font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download App</span>
                </a>
              </div>
            </div>
          </div>

          {/* Section 4: Local Networks & True Local */}
          <div className="space-y-3" id="office-local">
            <h3 className="text-sm font-black uppercase tracking-widest text-blue-600 flex items-center gap-2 border-b border-slate-200 pb-1.5">
              <Network className="w-4 h-4" />
              <span>Office or single PC</span>
            </h3>
            <div className="space-y-2 text-left">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                <strong className="text-slate-900 font-bold block mb-0.5">Local Server &amp; Office Networks</strong>
                <p className="text-slate-600">
                  Calendar, MP3s, and logs can reside on mapped office volumes. Ask your network administrator to set up a folder share that mounts on boot.
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                <strong className="text-slate-900 font-bold block mb-0.5">Single PC (True Local Option)</strong>
                <p className="text-slate-600">
                  Calendar and logs can be stored on your local drive, but they will not sync online or with other team members.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5: macOS .noindex Optimization */}
          <div className="space-y-3" id="macos-noindex">
            <h3 className="text-sm font-black uppercase tracking-widest text-blue-600 flex items-center gap-2 border-b border-slate-200 pb-1.5">
              <Folder className="w-4 h-4" />
              <span>macOS Optimization (.noindex)</span>
            </h3>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5 text-left">
              <p className="text-slate-700">
                Adding <code className="bg-slate-200 px-1.5 py-0.5 rounded text-xs font-mono font-bold text-slate-900">.noindex</code> to the end of your main folder name (e.g., <code className="bg-slate-200 px-1.5 py-0.5 rounded text-xs font-mono font-bold text-slate-900">AMP_files.noindex</code>) prevents macOS from adding <code className="bg-slate-200 px-1.5 py-0.5 rounded text-xs font-mono font-bold text-slate-900">.json</code> schedules, logs, and MP3 files to your Mac's <strong>Finder Recents</strong> list.
              </p>
              <div>
                <strong className="text-slate-900 font-bold block mb-1">How it helps:</strong>
                <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm pl-1">
                  <li>Stops broadcast files and daily play logs from cluttering your personal recent files view in Finder.</li>
                  <li>Eliminates background Spotlight re-indexing overhead whenever the player saves logs or updates schedules.</li>
                  <li>Minimizes risk of non-Admin users from accidentally editing these critical files.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 6: System Maintenance & Reset */}
          <div className="space-y-3" id="system-reset">
            <h3 className="text-sm font-black uppercase tracking-widest text-rose-600 flex items-center gap-2 border-b border-slate-200 pb-1.5">
              <RotateCcw className="w-4 h-4" />
              <span>System Maintenance &amp; Reset</span>
            </h3>
            <p className="text-slate-600">
              Manage this computer&apos;s ID, station-wide broadcast settings, or perform a clean-slate reset:
            </p>

            {/* Computer ID — Editable by All Users */}
            <MachinePersonaSection
              shows={shows}
              requireEditUnlock={true}
              onDirtyChange={setIsPersonaEditing}
              resetSignal={personaResetSignal}
            />

            {/* Station Timezone Maintenance Card (Admin Only) */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-left space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                  <strong className="text-slate-900 font-bold text-sm">
                    Station Timezone (Broadcast Origin)
                  </strong>
                </div>
                <span className="px-2 py-0.5 bg-white border border-slate-300 rounded text-xs font-bold text-slate-800">
                  {activeTzOption.label}
                </span>
              </div>

              {tzStatusMessage && (
                <div className="text-xs font-bold flex items-center gap-1.5 text-emerald-800 bg-emerald-50 p-2 rounded border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{tzStatusMessage}</span>
                </div>
              )}

              {!isAdmin ? (
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100/80 p-2.5 rounded border border-slate-200">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    Station Timezone is read-only in Live / Non-Admin mode. Switch to <strong>Admin Mode</strong> to modify the broadcast timezone.
                  </span>
                </div>
              ) : tzEditStage === 'locked' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Defines the wall-clock timezone where the broadcast originates. Used across all schedules, Live clocks, Prerecord/Export slots, and Calendar audits.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftTimezone(activeTz);
                      setTzStatusMessage(null);
                      setTzEditStage('confirm_unlock');
                    }}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-350 rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all shrink-0"
                  >
                    Edit Station Timezone...
                  </button>
                </div>
              ) : tzEditStage === 'confirm_unlock' ? (
                <div className="p-3.5 bg-amber-50/95 border border-amber-300 rounded-lg space-y-2.5 text-amber-950">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="text-xs font-black uppercase tracking-tight">
                      Are You Sure You Want to Edit the Station Timezone?
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-xs space-y-1 leading-relaxed text-amber-900">
                    <li>
                      <strong>Broadcast Origin Requirement:</strong> This setting must be set to the timezone where the broadcast originates from. Users working remotely in other timezones should not change this to their personal timezone.
                    </li>
                    <li>
                      <strong>What Will Not Be Changed:</strong> Existing Show start hours, Announcement grid rules, and naive start/end dates are not rewritten when you change the timezone.
                    </li>
                    <li>
                      <strong>Historical Log Alignment Warning:</strong> Because playout history in <code className="font-mono font-bold">logs.json</code> is stored in UTC, changing the station timezone shifts which wall-clock hour slots historical logs map into on the Calendar and Audit views.
                    </li>
                  </ul>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setTzEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraftTimezone(activeTz);
                        setTzEditStage('editing');
                      }}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all"
                    >
                      Yes, Unlock Timezone Editor
                    </button>
                  </div>
                </div>
              ) : tzEditStage === 'editing' ? (
                <div className="p-3.5 bg-white border border-blue-200 rounded-lg space-y-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="maintenance-station-timezone-select"
                      className="text-xs font-black uppercase tracking-wider text-slate-700 block"
                    >
                      Select Broadcast Origin Timezone
                    </label>
                    <select
                      id="maintenance-station-timezone-select"
                      value={draftTimezone}
                      onChange={(e) => setDraftTimezone(e.target.value)}
                      className="w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      {STATION_TIMEZONE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-slate-500 pt-0.5">
                      Set strictly to the timezone where the station broadcast originates.
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setTzEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={draftTimezone === activeTz}
                      onClick={() => setTzEditStage('confirm_save')}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Review &amp; Save Change...
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 bg-rose-50/95 border border-rose-300 rounded-lg space-y-2.5 text-rose-950">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span className="text-xs font-black uppercase tracking-tight">
                      Are You Sure You Want to Save This Timezone Change?
                    </span>
                  </div>
                  <div className="text-xs space-y-1.5 leading-relaxed text-rose-900">
                    <p>
                      <strong>From:</strong> {activeTzOption.label}
                      <br />
                      <strong>To:</strong> {draftTzOption.label}
                    </p>
                    <p>
                      <strong>Broadcast Origin Warning:</strong> Confirm that <strong>{draftTzOption.label}</strong> is the timezone where your broadcast originates. Every workstation sharing this station folder will adopt this timezone.
                    </p>
                    <p>
                      <strong>Schedule &amp; Log Impact:</strong> Show start hours and Announcement slot hours will stay at their current wall-clock numbers (they are not shifted), while existing UTC play records in <code className="font-mono font-bold">logs.json</code> will now be interpreted in {draftTzOption.offsetLabel} (which may shift how prior plays align with past calendar slots).
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isSavingTz}
                      onClick={() => setTzEditStage('editing')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={isSavingTz}
                      onClick={() => setTzEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isSavingTz}
                      onClick={async () => {
                        setIsSavingTz(true);
                        try {
                          setStationTimezone(draftTimezone);
                          if (onSaveStationTimezone) {
                            await onSaveStationTimezone(draftTimezone);
                          }
                          setTzEditStage('locked');
                          setTzStatusMessage(`Station timezone updated to ${draftTzOption.label}.`);
                        } finally {
                          setIsSavingTz(false);
                        }
                      }}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isSavingTz ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Confirm &amp; Save Timezone</span>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Admin Contact Information Card (Admin Only) */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-left space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
                  <strong className="text-slate-900 font-bold text-sm">
                    Admin Contact Information
                  </strong>
                </div>
                <span className="px-2 py-0.5 bg-white border border-slate-300 rounded text-xs font-bold text-slate-800 max-w-[260px] truncate">
                  {activeAdminContact || 'Not configured'}
                </span>
              </div>

              {contactStatusMessage && (
                <div className="text-xs font-bold flex items-center gap-1.5 text-emerald-800 bg-emerald-50 p-2 rounded border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{contactStatusMessage}</span>
                </div>
              )}

              {!isAdmin ? (
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100/80 p-2.5 rounded border border-slate-200">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    Admin Contact Information is read-only in Live / Non-Admin mode. Switch to <strong>Admin Mode</strong> to edit contact details.
                  </span>
                </div>
              ) : contactEditStage === 'locked' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Displayed on the Calendar Admin warning screen and in the &quot;Get Help&quot; tooltip and pop-up when a card has a missing or invalid file.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftAdminContact(activeAdminContact);
                      setContactStatusMessage(null);
                      setContactEditStage('editing');
                    }}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-350 rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all shrink-0"
                  >
                    Edit Admin Contact...
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-white border border-purple-200 rounded-lg space-y-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="maintenance-admin-contact-input"
                      className="text-xs font-black uppercase tracking-wider text-slate-700 block"
                    >
                      Admin Contact Details
                    </label>
                    <textarea
                      id="maintenance-admin-contact-input"
                      rows={2}
                      value={draftAdminContact}
                      onChange={(e) => setDraftAdminContact(e.target.value)}
                      placeholder="e.g., Admin 1 — admin@station.org / (555) 000-0000"
                      className="w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={isSavingContact}
                      onClick={() => setContactEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isSavingContact}
                      onClick={async () => {
                        setIsSavingContact(true);
                        try {
                          const cleaned = setAdminContactInfo(draftAdminContact);
                          if (onSaveAdminContactInfo) {
                            await onSaveAdminContactInfo(cleaned);
                          }
                          setContactEditStage('locked');
                          setContactStatusMessage(
                            cleaned
                              ? 'Admin contact information saved.'
                              : 'Admin contact information cleared.'
                          );
                        } finally {
                          setIsSavingContact(false);
                        }
                      }}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isSavingContact ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Save Contact Info</span>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* "Up Next" Auto-Seeded Show Promo Cards Configuration */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-left space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-600 shrink-0" />
                  <strong className="text-slate-900 font-bold text-sm">
                    &ldquo;Up Next&rdquo; Auto-Seeded Show Promo Cards
                  </strong>
                </div>
                <span className="px-2 py-0.5 bg-white border border-slate-300 rounded text-xs font-bold text-slate-800">
                  {activeUpNext.enabled
                    ? `Enabled — ${activeUpNext.minutesBefore} mins before each show`
                    : 'Disabled'}
                </span>
              </div>

              {upNextStatusMessage && (
                <div className="text-xs font-bold flex items-center gap-1.5 text-emerald-800 bg-emerald-50 p-2 rounded border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{upNextStatusMessage}</span>
                </div>
              )}

              {!isAdmin ? (
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100/80 p-2.5 rounded border border-slate-200">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    &ldquo;Up Next&rdquo; Promo Settings are read-only in Live / Non-Admin mode. Switch to <strong>Admin Mode</strong> to edit promo settings.
                  </span>
                </div>
              ) : upNextEditStage === 'locked' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Automatically seeds a Live Read promo card on the schedule timeline before each upcoming show (included across Live, Prerecord, Export, Playlist, and Calendar).
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftUpNextEnabled(activeUpNext.enabled);
                      setDraftUpNextMinutes(activeUpNext.minutesBefore);
                      setUpNextStatusMessage(null);
                      setUpNextEditStage('editing');
                    }}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-350 rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all shrink-0"
                  >
                    Edit Up Next Settings...
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-white border border-purple-200 rounded-lg space-y-3">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={draftUpNextEnabled}
                      onChange={(e) => setDraftUpNextEnabled(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                    />
                    <span className="text-xs font-bold text-slate-900">
                      Enable Auto-Seeded &ldquo;Up Next&rdquo; Show Promo Cards
                    </span>
                  </label>

                  <div className="space-y-1">
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                      Minutes Before Next Show (1–120 mins)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={120}
                        value={draftUpNextMinutes}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setDraftUpNextMinutes(isNaN(val) ? 20 : Math.max(1, Math.min(120, val)));
                        }}
                        className="w-24 px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <span className="text-xs text-slate-600">
                        minutes before show start (default <code className="font-mono font-bold">20</code> mins, e.g. <code className="font-mono font-bold">:40</code> for shows starting on the hour)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 pt-0.5">
                      Individual shows can also be included or excluded using the checkbox in the Show Editor.
                    </p>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={isSavingUpNext}
                      onClick={() => setUpNextEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isSavingUpNext}
                      onClick={async () => {
                        setIsSavingUpNext(true);
                        try {
                          const updated = setUpNextPromoConfig({
                            enabled: draftUpNextEnabled,
                            minutesBefore: draftUpNextMinutes,
                          });
                          if (onSaveUpNextPromoConfig) {
                            await onSaveUpNextPromoConfig(updated);
                          }
                          setUpNextEditStage('locked');
                          setUpNextStatusMessage(
                            updated.enabled
                              ? `Up Next promos enabled (${updated.minutesBefore} mins before each show).`
                              : 'Up Next promos disabled.'
                          );
                        } finally {
                          setIsSavingUpNext(false);
                        }
                      }}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isSavingUpNext ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Save Up Next Settings</span>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Live Schedule Window (-x / +y mins & Show Lookaround) */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-left">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-purple-600 shrink-0" />
                    <span className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Live Schedule Window (&ldquo;Now&rdquo; Window &amp; Show Lookaround)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Controls the active <strong className="text-slate-900">&ldquo;Now&rdquo;</strong> broadcast window (<code className="font-mono font-bold">-x</code> mins grace before Missed, <code className="font-mono font-bold">+y</code> mins early lookahead) and how many hours before/after the current show remain visible in the Live timeline.
                  </p>
                </div>
              </div>

              {windowStatusMessage && (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{windowStatusMessage}</span>
                </div>
              )}

              {!isAdmin ? (
                <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center gap-2 text-xs text-slate-600">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    Live Schedule Window settings are read-only in Live / Non-Admin mode (currently{' '}
                    <strong className="text-slate-900">
                      -{activeScheduleWindow.windowBeforeMinutes}m grace / +{activeScheduleWindow.windowAfterMinutes}m early · {formatLookaroundHhMm(activeScheduleWindow)} show lookaround
                    </strong>
                    ). Switch to <strong className="text-slate-800">Admin Mode</strong> to edit schedule window settings.
                  </span>
                </div>
              ) : windowEditStage === 'locked' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white border border-slate-200 rounded-lg">
                  <div className="flex items-start gap-2 min-w-0">
                    <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                        Current Live Schedule Window
                      </span>
                      <span className="text-xs font-bold text-slate-900 block">
                        -{activeScheduleWindow.windowBeforeMinutes}m grace / +{activeScheduleWindow.windowAfterMinutes}m early · {formatLookaroundHhMm(activeScheduleWindow)} show lookaround
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftWindowBefore(activeScheduleWindow.windowBeforeMinutes);
                      setDraftWindowAfter(activeScheduleWindow.windowAfterMinutes);
                      setDraftShowLookaroundText(formatLookaroundHhMm(activeScheduleWindow));
                      setWindowStatusMessage(null);
                      setWindowEditStage('editing');
                    }}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-350 rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all shrink-0"
                  >
                    Edit Schedule Window...
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-white border border-purple-200 rounded-lg space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                        Grace Window (-x mins)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={draftWindowBefore}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setDraftWindowBefore(isNaN(val) ? 5 : Math.max(1, Math.min(60, val)));
                        }}
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <p className="text-[11px] text-slate-500">
                        Mins after slot before Missed (default <code className="font-mono font-bold">5</code>m).
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                        Early Window (+y mins)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={draftWindowAfter}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setDraftWindowAfter(isNaN(val) ? 5 : Math.max(1, Math.min(60, val)));
                        }}
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <p className="text-[11px] text-slate-500">
                        Mins before slot to enter Now (default <code className="font-mono font-bold">5</code>m).
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                        Show Lookaround (hh:mm)
                      </label>
                      <input
                        type="text"
                        placeholder="01:00"
                        value={draftShowLookaroundText}
                        onChange={(e) => setDraftShowLookaroundText(e.target.value)}
                        onBlur={() => {
                          const parsedMins = parseLookaroundHhMm(
                            draftShowLookaroundText,
                            getShowLookaroundMinutes(activeScheduleWindow)
                          );
                          setDraftShowLookaroundText(formatLookaroundHhMm(parsedMins));
                        }}
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-bold text-slate-900 outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <p className="text-[11px] text-slate-500">
                        Adjacent time shown around show (<code className="font-mono font-bold">00:00</code>–<code className="font-mono font-bold">06:00</code>, default <code className="font-mono font-bold">01:00</code>).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={isSavingWindow}
                      onClick={() => setWindowEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isSavingWindow}
                      onClick={async () => {
                        setIsSavingWindow(true);
                        try {
                          const lookaroundMins = parseLookaroundHhMm(
                            draftShowLookaroundText,
                            getShowLookaroundMinutes(activeScheduleWindow)
                          );
                          const updated = setScheduleWindowConfig({
                            windowBeforeMinutes: draftWindowBefore,
                            windowAfterMinutes: draftWindowAfter,
                            showLookaroundMinutes: lookaroundMins,
                            showLookaroundHours: Number((lookaroundMins / 60).toFixed(4)),
                          });
                          setDraftShowLookaroundText(formatLookaroundHhMm(updated));
                          if (onSaveScheduleWindowConfig) {
                            await onSaveScheduleWindowConfig(updated);
                          }
                          setWindowEditStage('locked');
                          setWindowStatusMessage(
                            `Live Schedule Window saved (-${updated.windowBeforeMinutes}m / +${updated.windowAfterMinutes}m · ${formatLookaroundHhMm(updated)} lookaround).`
                          );
                        } finally {
                          setIsSavingWindow(false);
                        }
                      }}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isSavingWindow ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Save Schedule Window</span>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Live Read Calculation Speed (WPM) */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Live Read Calculation Speed (WPM)
                  </span>
                </div>
                <span className="px-2 py-0.5 bg-white border border-slate-300 rounded text-xs font-bold text-slate-800">
                  {activeLiveReadWpm} WPM
                </span>
              </div>

              {wpmStatusMessage && (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{wpmStatusMessage}</span>
                </div>
              )}

              {!isAdmin ? (
                <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center gap-2 text-xs text-slate-600">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    Live Read Calculation Speed is read-only in Live / Non-Admin mode (currently{' '}
                    <strong className="text-slate-900">{activeLiveReadWpm} words per minute</strong>). Switch to{' '}
                    <strong className="text-slate-800">Admin Mode</strong> to edit WPM speed.
                  </span>
                </div>
              ) : wpmEditStage === 'locked' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white border border-slate-200 rounded-lg">
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Used to calculate automatic <strong className="text-slate-900">Approx. Read Time</strong> estimates (<code className="font-mono font-bold">0mXXs</code>, rounded up to the nearest 5 seconds) in the Live Read Editor and legacy script upgrades (default <code className="font-mono font-bold">150</code> WPM).
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftLiveReadWpm(activeLiveReadWpm);
                      setDraftLiveReadWpmText(String(activeLiveReadWpm));
                      setWpmStatusMessage(null);
                      setWpmEditStage('editing');
                    }}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-350 rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all shrink-0"
                  >
                    Edit Live Read WPM...
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-white border border-purple-200 rounded-lg space-y-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                      Words Per Minute (50–300 WPM)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={50}
                        max={300}
                        value={draftLiveReadWpmText}
                        onChange={(e) => {
                          const raw = e.target.value;
                          setDraftLiveReadWpmText(raw);
                          const val = parseInt(raw, 10);
                          if (!isNaN(val)) {
                            setDraftLiveReadWpm(val);
                          }
                        }}
                        onBlur={() => {
                          const parsed = parseInt(draftLiveReadWpmText, 10);
                          const clamped = isNaN(parsed)
                            ? 150
                            : Math.max(50, Math.min(300, Math.round(parsed)));
                          setDraftLiveReadWpm(clamped);
                          setDraftLiveReadWpmText(String(clamped));
                        }}
                        className="w-28 px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <span className="text-xs text-slate-600">
                        words per minute (default <code className="font-mono font-bold">150</code> WPM &mdash; 2.5 words/sec)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={isSavingWpm}
                      onClick={() => setWpmEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isSavingWpm}
                      onClick={async () => {
                        setIsSavingWpm(true);
                        try {
                          const parsed = parseInt(draftLiveReadWpmText, 10);
                          const clampedWpm = isNaN(parsed)
                            ? Math.max(50, Math.min(300, Math.round(draftLiveReadWpm || 150)))
                            : Math.max(50, Math.min(300, Math.round(parsed)));
                          setDraftLiveReadWpm(clampedWpm);
                          setDraftLiveReadWpmText(String(clampedWpm));
                          const updated = setScheduleWindowConfig({
                            liveReadWpm: clampedWpm,
                          });
                          if (onSaveScheduleWindowConfig) {
                            await onSaveScheduleWindowConfig(updated);
                          }
                          setWpmEditStage('locked');
                          setWpmStatusMessage(`Live Read calculation speed saved (${updated.liveReadWpm} WPM).`);
                        } finally {
                          setIsSavingWpm(false);
                        }
                      }}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isSavingWpm ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Save Live Read WPM</span>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Default Live Read Font & Size (#110) */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Type className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Default Live Read Font &amp; Size
                  </span>
                </div>
                <span className="px-2 py-0.5 bg-white border border-slate-300 rounded text-xs font-bold text-slate-800">
                  {activeLiveReadFontSize}px &middot; {activeLiveReadFontOption.shortLabel}
                </span>
              </div>

              {fontStatusMessage && (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{fontStatusMessage}</span>
                </div>
              )}

              {!isAdmin ? (
                <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center gap-2 text-xs text-slate-600">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    Default Live Read Font &amp; Size is read-only in Live / Non-Admin mode (currently{' '}
                    <strong className="text-slate-900">
                      {activeLiveReadFontSize}px &middot; {activeLiveReadFontOption.label}
                    </strong>
                    ; station default is <code className="font-mono font-bold">20px</code> &middot;{' '}
                    <code className="font-mono font-bold">Inter / System Sans</code>). Switch to{' '}
                    <strong className="text-slate-800">Admin Mode</strong> to edit default Live Read typography.
                  </span>
                </div>
              ) : fontEditStage === 'locked' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white border border-slate-200 rounded-lg">
                  <div className="space-y-0.5 min-w-0">
                    <span className="text-xs text-slate-600 leading-relaxed block">
                      Sets the initial script font size and built-in typeface when opening the Live Read reader window. DJs can still zoom in or out per read (<code className="font-mono font-bold">14px</code>&ndash;<code className="font-mono font-bold">40px</code>) or click the pixel badge to reset.
                    </span>
                    <span className="text-[11px] text-slate-500 block">
                      Default: <code className="font-mono font-bold">{DEFAULT_LIVE_READ_FONT_SIZE}px</code> &middot;{' '}
                      <code className="font-mono font-bold">Inter / System Sans (Default)</code>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftLiveReadFontSize(activeLiveReadFontSize);
                      setDraftLiveReadFontSizeText(String(activeLiveReadFontSize));
                      setDraftLiveReadFontFamily(activeLiveReadFontFamily);
                      setFontStatusMessage(null);
                      setFontEditStage('editing');
                    }}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-350 rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all shrink-0"
                  >
                    Edit Font &amp; Size...
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-white border border-purple-200 rounded-lg space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                        Built-In Font Family
                      </label>
                      <select
                        value={draftLiveReadFontFamily}
                        onChange={(e) => setDraftLiveReadFontFamily(e.target.value as LiveReadFontFamily)}
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
                      >
                        {LIVE_READ_FONT_FAMILY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <p className="text-[11px] text-slate-500">
                        Default: <code className="font-mono font-bold">Inter / System Sans (Default)</code>
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                        Default Font Size (14px&ndash;40px)
                      </label>
                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-50 overflow-hidden">
                          <button
                            type="button"
                            disabled={draftLiveReadFontSize <= 14}
                            onClick={() => {
                              const next = Math.max(14, draftLiveReadFontSize - 2);
                              setDraftLiveReadFontSize(next);
                              setDraftLiveReadFontSizeText(String(next));
                            }}
                            className="p-1.5 hover:bg-slate-200 text-slate-700 disabled:opacity-30 cursor-pointer transition-colors"
                            title="Decrease font size by 2px"
                          >
                            <ZoomOut className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min={14}
                            max={40}
                            value={draftLiveReadFontSizeText}
                            onChange={(e) => {
                              const raw = e.target.value;
                              setDraftLiveReadFontSizeText(raw);
                              const val = parseInt(raw, 10);
                              if (!isNaN(val)) {
                                setDraftLiveReadFontSize(Math.max(14, Math.min(40, val)));
                              }
                            }}
                            onBlur={() => {
                              const parsed = parseInt(draftLiveReadFontSizeText, 10);
                              const clamped = isNaN(parsed)
                                ? DEFAULT_LIVE_READ_FONT_SIZE
                                : Math.max(14, Math.min(40, Math.round(parsed)));
                              setDraftLiveReadFontSize(clamped);
                              setDraftLiveReadFontSizeText(String(clamped));
                            }}
                            className="w-16 px-1.5 py-1 bg-white border-x border-slate-300 text-xs font-mono font-bold text-slate-900 text-center outline-none"
                          />
                          <button
                            type="button"
                            disabled={draftLiveReadFontSize >= 40}
                            onClick={() => {
                              const next = Math.min(40, draftLiveReadFontSize + 2);
                              setDraftLiveReadFontSize(next);
                              setDraftLiveReadFontSizeText(String(next));
                            }}
                            className="p-1.5 hover:bg-slate-200 text-slate-700 disabled:opacity-30 cursor-pointer transition-colors"
                            title="Increase font size by 2px"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-600">px</span>
                        {(draftLiveReadFontSize !== DEFAULT_LIVE_READ_FONT_SIZE ||
                          draftLiveReadFontFamily !== DEFAULT_LIVE_READ_FONT_FAMILY) && (
                          <button
                            type="button"
                            onClick={() => {
                              setDraftLiveReadFontSize(DEFAULT_LIVE_READ_FONT_SIZE);
                              setDraftLiveReadFontSizeText(String(DEFAULT_LIVE_READ_FONT_SIZE));
                              setDraftLiveReadFontFamily(DEFAULT_LIVE_READ_FONT_FAMILY);
                            }}
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-[11px] font-bold cursor-pointer transition-colors"
                            title="Reset to 20px Inter / System Sans"
                          >
                            Reset Default
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Default: <code className="font-mono font-bold">{DEFAULT_LIVE_READ_FONT_SIZE}px</code> (range{' '}
                        <code className="font-mono font-bold">14px</code>&ndash;<code className="font-mono font-bold">40px</code>)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={isSavingFont}
                      onClick={() => setFontEditStage('locked')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isSavingFont}
                      onClick={async () => {
                        setIsSavingFont(true);
                        try {
                          const parsed = parseInt(draftLiveReadFontSizeText, 10);
                          const clampedSize = isNaN(parsed)
                            ? Math.max(14, Math.min(40, Math.round(draftLiveReadFontSize || DEFAULT_LIVE_READ_FONT_SIZE)))
                            : Math.max(14, Math.min(40, Math.round(parsed)));
                          setDraftLiveReadFontSize(clampedSize);
                          setDraftLiveReadFontSizeText(String(clampedSize));
                          const updated = setScheduleWindowConfig({
                            defaultLiveReadFontSize: clampedSize,
                            defaultLiveReadFontFamily: draftLiveReadFontFamily,
                          });
                          if (onSaveScheduleWindowConfig) {
                            await onSaveScheduleWindowConfig(updated);
                          }
                          setFontEditStage('locked');
                          const savedFontOpt = getLiveReadFontFamilyOption(updated.defaultLiveReadFontFamily);
                          setFontStatusMessage(
                            `Default Live Read typography saved (${updated.defaultLiveReadFontSize}px · ${savedFontOpt.shortLabel}).`
                          );
                        } finally {
                          setIsSavingFont(false);
                        }
                      }}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isSavingFont ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Save Font &amp; Size</span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Live Read Text Sample Preview */}
              <div ref={fontSampleRef} className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    Live Read Text Sample ({previewFontSize}px &middot; {previewFontOption.shortLabel})
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Default: {DEFAULT_LIVE_READ_FONT_SIZE}px &middot; Inter / System Sans
                  </span>
                </div>
                <div
                  className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 shadow-inner leading-relaxed select-text"
                  style={{
                    fontSize: `${previewFontSize}px`,
                    fontFamily: getLiveReadFontFamilyCss(previewFontFamily),
                    lineHeight: 1.6,
                  }}
                >
                  You are listening to <strong className="font-black text-slate-900">Community Radio</strong> <strong className="font-black italic text-slate-900">(RAY-dee-oh)</strong>. Coming up at the top of the hour, join <em className="italic text-slate-700">Host 1</em> for <u className="underline decoration-2 underline-offset-4">local arts and community updates</u>.
                </div>
              </div>
            </div>

            {/* In-Modal Confirmation Panel */}
            {confirmAction && (
              <div
                className={`p-4 rounded-lg border text-left space-y-3 transition-all ${
                  confirmAction === 'keep_folders'
                    ? 'bg-amber-50/90 border-amber-300 text-amber-950'
                    : 'bg-rose-50/90 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    className={`w-5 h-5 shrink-0 ${
                      confirmAction === 'keep_folders' ? 'text-amber-600' : 'text-rose-600'
                    }`}
                  />
                  <span className="text-sm font-black uppercase tracking-tight">
                    {confirmAction === 'keep_folders'
                      ? 'Confirm: Reset Preferences (Keep Folders)'
                      : 'Confirm: Full Factory Reset'}
                  </span>
                </div>

                <div className="text-xs leading-relaxed space-y-1">
                  {confirmAction === 'keep_folders' ? (
                    <>
                      <p>
                        <strong>Kept:</strong> Main station folder path, subfolder links, and operating mode.
                      </p>
                      <p>
                        <strong>Reset:</strong> Display theme, calendar modes, issue filters, lookahead windows, and cached tokens will be reverted to factory defaults.
                      </p>
                    </>
                  ) : (
                    <p>
                      <strong>Warning:</strong> All folder definitions, server configurations, credentials, and local preferences will be permanently wiped. You will need to select your station folders again upon restart.
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div className="text-xs font-mono font-bold flex items-center gap-1.5 text-slate-700 bg-white/80 p-2 rounded border border-slate-200">
                    {isProcessing ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    )}
                    <span>{statusMessage}</span>
                  </div>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => {
                      setConfirmAction(null);
                      setStatusMessage(null);
                    }}
                    className="w-full sm:w-auto px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-bold transition-all cursor-pointer disabled:opacity-50 text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleExecuteReset(confirmAction === 'keep_folders')}
                    title={
                      confirmAction === 'keep_folders'
                        ? 'Reset Preferences Now'
                        : 'Erase Everything & Reset'
                    }
                    className={`w-full sm:w-auto px-3 py-1.5 text-white rounded text-xs font-black uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5 ${
                      confirmAction === 'keep_folders'
                        ? 'bg-amber-600 hover:bg-amber-700'
                        : 'bg-rose-600 hover:bg-rose-700'
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <span>
                        {confirmAction === 'keep_folders'
                          ? 'Confirm Reset'
                          : 'Erase & Reset'}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Action Cards (Hidden while confirming) */}
            {!confirmAction && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {/* Button 1: Reset Preferences (Keep Folders) */}
                <div className="p-3 sm:p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between text-left space-y-2.5">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <RotateCcw className="w-4 h-4 text-amber-600 shrink-0" />
                      <strong className="text-slate-900 font-bold text-sm">
                        Reset Preferences
                      </strong>
                    </div>
                    <span className="text-slate-600 text-xs block leading-relaxed">
                      Reverts themes, calendar views, and window offsets to factory defaults. Leaves your configured AMP folder paths and network links intact.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmAction('keep_folders');
                      setStatusMessage(null);
                    }}
                    title="Reset Preferences (Keep Folders)"
                    className="w-full mt-auto px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>Reset Prefs</span>
                  </button>
                </div>

                {/* Button 2: Full Factory Reset */}
                <div className="p-3 sm:p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between text-left space-y-2.5">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                      <strong className="text-slate-900 font-bold text-sm">
                        Full Factory Reset
                      </strong>
                    </div>
                    <span className="text-slate-600 text-xs block leading-relaxed">
                      Clears all folder links, server settings, and local preferences. The app restarts into a fresh unconfigured installation state.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmAction('full');
                      setStatusMessage(null);
                    }}
                    title="Full Factory Reset"
                    className="w-full mt-auto px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-300 rounded text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                    <span>Factory Reset</span>
                  </button>
                </div>
              </div>
            )}

            {/* Buried Admin Diagnostic Console (#64) */}
            {isAdmin && typeof window !== 'undefined' && !!window.electronAPI?.openDevTools && (
              <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>Advanced Admin Diagnostics</span>
                <button
                  type="button"
                  onClick={() => {
                    window.electronAPI?.openDevTools?.();
                  }}
                  className="px-2 py-1 text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded border border-transparent hover:border-slate-300 transition-colors cursor-pointer"
                >
                  Open Diagnostic Console
                </button>
              </div>
            )}

            {/* Buried Admin Backup Recovery (Placed below Reset Preferences & Full Factory Reset) */}
            {isAdmin && (
              <BackupRecoverySection
                autoOpenTarget={autoOpenBackupTarget}
                onAutoOpenHandled={onClearAutoOpenBackupTarget}
                onBackupRestored={onBackupRestored}
              />
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end px-3 py-2 sm:px-4 sm:py-2.5 border-t border-slate-200 bg-slate-50/80 shrink-0">
          <button
            type="button"
            onClick={handleRequestClose}
            className="w-full sm:w-auto px-3 py-1.5 sm:py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer font-sans text-center"
          >
            Close Guide
          </button>
        </div>
        </>
        )}
      </div>

      {/* Centered Pop-Up Modal for Unsaved Changes Warning (#137) */}
      {showUnsavedCloseConfirm && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setShowUnsavedCloseConfirm(false)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-sm border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 sm:p-3.5 sm:px-4 bg-amber-50 border-b border-amber-200 flex items-center gap-2.5">
              <div className="bg-amber-600 p-1.5 rounded text-white shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-black text-amber-950 uppercase tracking-widest leading-none">
                  Unsaved Changes
                </h4>
                <p className="text-xs text-amber-800 font-bold mt-1">
                  You have unsaved settings edits.
                </p>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 text-xs font-medium text-slate-600 leading-relaxed">
              Closing this guide will discard any unsaved edits. Are you sure you want to leave?
            </div>

            <div className="p-3 sm:px-4 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowUnsavedCloseConfirm(false)}
                className="w-full sm:w-auto px-3.5 py-1.5 border border-slate-300 rounded text-xs font-black text-slate-700 hover:bg-slate-100 uppercase tracking-wider bg-white cursor-pointer text-center"
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllEditStates();
                  onClose();
                }}
                className="w-full sm:w-auto px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded text-xs font-black uppercase tracking-wider cursor-pointer text-center"
              >
                Discard &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
