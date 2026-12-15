const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  getApps: () => ipcRenderer.invoke("get-apps"),
  getFilesApps: () => ipcRenderer.invoke("get-files-apps"),
  checkChecksum: (id) => ipcRenderer.invoke("check-checksum", id),
  installApp: (app) => ipcRenderer.invoke("install-app", app),
  enqueueInstall: (app) => ipcRenderer.invoke("enqueue-install", app),
  getInstallStatus: () => ipcRenderer.invoke("get-install-status"),
  installProgramById: (id) => ipcRenderer.invoke("install-program-by-id", id),
  getSteamGames: () => ipcRenderer.invoke("get-steam-games"),
  getEpicGames: () => ipcRenderer.invoke("get-epic-games"),
  openApp: (path, requiresSteam) =>
    ipcRenderer.invoke("open-app", path, requiresSteam),
  openAppLocation: (path) => ipcRenderer.invoke("open-app-location", path),
  getAppVersion: () => ipcRenderer.invoke("get-app-version"),
  getReleaseNotesWindowData: () =>
    ipcRenderer.invoke("get-release-notes-window-data"),
  closeReleaseNotesWindow: () =>
    ipcRenderer.send("close-release-notes-window"),
  getInstalledFileAppVersion: (id) =>
    ipcRenderer.invoke("get-installed-fileapp-version", id),
  uninstallApp: (path) => ipcRenderer.invoke("uninstall-app", path),
  deleteAppFolder: (path) => ipcRenderer.invoke("delete-app-folder", path),
  checkTrailerExists: (id) => ipcRenderer.invoke("check-trailer-exists", id),
  checkForUpdates: () => ipcRenderer.invoke("check-for-updates"),
  getUpdateInfo: () => ipcRenderer.invoke("get-update-info"),
  downloadUpdate: () => ipcRenderer.invoke("download-update"),
  installUpdate: () => ipcRenderer.invoke("install-update"),
  onUpdateAvailable: (callback) => ipcRenderer.on("update-available", callback),
  onStartupUpdateStatus: (callback) =>
    ipcRenderer.on("startup-update-status", callback),
  onUpdateNotAvailable: (callback) =>
    ipcRenderer.on("update-not-available", callback),
  onDownloadProgress: (callback) =>
    ipcRenderer.on("download-progress", callback),
  onUpdateDownloaded: (callback) =>
    ipcRenderer.on("update-downloaded", callback),
  onUpdateError: (callback) => ipcRenderer.on("update-error", callback),
  onInstallProgress: (callback) => ipcRenderer.on("install-progress", callback),
  onInstallComplete: (callback) => ipcRenderer.on("install-complete", callback),
  onInstallError: (callback) => ipcRenderer.on("install-error", callback),
  onShowToast: (callback) => ipcRenderer.on("show-toast", callback),
  openBigPicture: () => ipcRenderer.invoke("open-big-picture"),
  openMainView: () => ipcRenderer.invoke("open-main-view"),
  minimizeWindow: () => ipcRenderer.send("window-minimize"),
  maximizeWindow: () => ipcRenderer.send("window-maximize"),
  closeWindow: () => ipcRenderer.send("window-close"),
  isMaximized: () => ipcRenderer.invoke("is-maximized"),
  onWindowMaximized: (callback) => ipcRenderer.on("window-maximized", callback),
  onWindowRestored: (callback) => ipcRenderer.on("window-restored", callback),
  quitApp: () => ipcRenderer.send("app-quit"),
  setDiscordActivity: (activity) =>
    ipcRenderer.send("set-discord-activity", activity),
  getSettings: () => ipcRenderer.invoke("get-settings"),
  saveSettings: (settings) => ipcRenderer.invoke("save-settings", settings),
  ensureSettingsFile: (opts) => ipcRenderer.invoke("ensure-settings-file", opts),
  getSystemInformation: () => ipcRenderer.invoke("get-system-information"),
  launchApp: () => ipcRenderer.send("launch-app"),
  onShowVirusAlert: (callback) => ipcRenderer.on("show-virus-alert", callback),
  sendVirusAlertResponse: (response) =>
    ipcRenderer.send("virus-alert-response", response),
  clearCache: () => ipcRenderer.invoke("clear-cache"),
  setProgressBar: (value) => ipcRenderer.send("set-progress-bar", value),
  syncRemoteData: () => ipcRenderer.invoke("sync-remote-data"),
});
