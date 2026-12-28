// @description Convert a Vencord settings backup into a Sunbird plugin list 
// @version 1.0.0
// @author szczurey
// @permissions files

(() => {
  const MAX_INPUT_BYTES = 10 * 1024 * 1024;
  const MAX_OUTPUT_BYTES = 1024 * 1024;
  const STORAGE_KEY = "lastResultV2";

  const PUBLISHED = new Set([
    "active-account-badge",
    "always-expand-roles",
    "always-super",
    "anonymise-file-names",
    "audio-spectrum",
    "better-folders",
    "better-youtube-embeds",
    "bigger-stream-preview",
    "block-keywords",
    "blur-nsfw",
    "call-timer",
    "character-counter",
    "clear-urls",
    "clip-upload",
    "collapse-channels",
    "copy-user-urls",
    "ctrl-enter-send",
    "cursor-screenshare",
    "custom-idle",
    "custom-sounds",
    "custom-timestamps",
    "dearrow",
    "desktop-themes",
    "disable-call-idle",
    "double-click-voice-channel",
    "edit-users",
    "emoji-spam",
    "fake-profile-themes",
    "fakenitro",
    "favorite-anything",
    "fix-embeds",
    "font-changer",
    "game-activity-toggle",
    "gif-links",
    "gif-names",
    "gif-paste",
    "gif-provider-switcher",
    "gif-shuffle",
    "global-badges",
    "hide-composer-buttons",
    "hide-media",
    "horizontal-server-list",
    "ignore-calls",
    "image-zoom",
    "keyword-notify",
    "magnet-links",
    "member-count",
    "mention-avatars",
    "message-latency",
    "message-logger",
    "message-tags",
    "middle-click-autoscroll",
    "more-quick-reactions",
    "native-titlebar",
    "new-guild-settings",
    "no-accidental-calls",
    "no-ads",
    "no-animations",
    "no-blocked-messages",
    "no-f1",
    "no-haptics",
    "no-pending-count",
    "no-profile-themes",
    "no-reply-mention",
    "no-telemetry",
    "no-unblock-to-jump",
    "notification-volume",
    "one-ping-per-dm",
    "permissions-viewer",
    "pin-dms",
    "platform-indicators",
    "preview-message",
    "questify",
    "quick-delete",
    "quick-mention",
    "read-all",
    "relationship-notifier",
    "reverse-image-search",
    "reviewdb",
    "role-color-everywhere",
    "scroll-speed-fix",
    "send-and-forget",
    "send-timestamps",
    "server-details",
    "server-list-indicators",
    "session-notifier",
    "shader-background",
    "shortcut-screenshare",
    "show-all-message-buttons",
    "show-me-your-name",
    "show-timeout-duration",
    "silent-message-toggle",
    "silent-typing",
    "spoiler-mode",
    "spotify-tweaks",
    "stream-codec-selector",
    "taptap",
    "text-replace",
    "translate",
    "typing-indicator",
    "unindent",
    "unsuppress-embeds",
    "valid-user",
    "view-icons",
    "view-raw",
    "voice-indicator",
    "voice-message-button",
    "who-reacted"
  ]);

  const EQUIVALENTS = {
    AlwaysExpandRoles: "always-expand-roles",
    AnonymiseFileNames: "anonymise-file-names",
    BetterFolders: "better-folders",
    BetterSessions: "session-notifier",
    BetterYouTubeEmbeds: "better-youtube-embeds",
    BetterYoutubeEmbeds: "better-youtube-embeds",
    BiggerStreamPreview: "bigger-stream-preview",
    BlurNSFW: "blur-nsfw",
    CallTimer: "call-timer",
    CharacterCounter: "character-counter",
    ClearURLs: "clear-urls",
    ClientTheme: "client-theme",
    CopyUserURLs: "copy-user-urls",
    CtrlEnterSend: "ctrl-enter-send",
    CustomCommands: "message-tags",
    CustomIdle: "custom-idle",
    Dearrow: "dearrow",
    DisableCallIdle: "disable-call-idle",
    DontRoundMyTimestamps: "custom-timestamps",
    EditUsers: "edit-users",
    FakeNitro: "fakenitro",
    FakeProfileThemes: "fake-profile-themes",
    FxTwitter: "fix-embeds",
    GameActivityToggle: "game-activity-toggle",
    GifPaste: "gif-paste",
    GifProviderSwitcher: "gif-provider-switcher",
    HideAttachments: "hide-media",
    HideMedia: "hide-media",
    ImageZoom: "image-zoom",
    MemberCount: "member-count",
    MentionAvatars: "mention-avatars",
    MessageClickActions: "quick-delete",
    MessageLatency: "message-latency",
    MessageLogger: "message-logger",
    MoreQuickReactions: "more-quick-reactions",
    NewGuildSettings: "new-guild-settings",
    NoBlockedMessages: "no-blocked-messages",
    NoF1: "no-f1",
    NoPendingCount: "no-pending-count",
    NoProfileThemes: "no-profile-themes",
    NoReplyMention: "no-reply-mention",
    NoTrack: "no-telemetry",
    NoTypingAnimation: "no-animations",
    NoUnblockToJump: "no-unblock-to-jump",
    NotificationVolume: "notification-volume",
    OnePingPerDM: "one-ping-per-dm",
    PermissionsViewer: "permissions-viewer",
    PinDMs: "pin-dms",
    PlatformIndicators: "platform-indicators",
    PreviewMessage: "preview-message",
    QuickMention: "quick-mention",
    ReadAllNotificationsButton: "read-all",
    RelationshipNotifier: "relationship-notifier",
    ReverseImageSearch: "reverse-image-search",
    ReviewDB: "reviewdb",
    RoleColorEverywhere: "role-color-everywhere",
    SendTimestamps: "send-timestamps",
    ServerInfo: "server-details",
    ServerListIndicators: "server-list-indicators",
    ShowAllMessageButtons: "show-all-message-buttons",
    ShowMeYourName: "show-me-your-name",
    ShowTimeoutDuration: "show-timeout-duration",
    SilentMessageToggle: "silent-message-toggle",
    SilentTyping: "silent-typing",
    SpotifyCrack: "spotify-tweaks",
    SuperReactionTweaks: "always-super",
    TextReplace: "text-replace",
    Translate: "translate",
    TypingIndicator: "typing-indicator",
    Unindent: "unindent",
    UnsuppressEmbeds: "unsuppress-embeds",
    UserVoiceShow: "voice-indicator",
    ValidUser: "valid-user",
    ViewIcons: "view-icons",
    ViewRaw: "view-raw",
    VoiceChatDoubleClick: "double-click-voice-channel",
    VoiceMessages: "voice-message-button",
    WhoReacted: "who-reacted",
    iLoveSpam: "emoji-spam"
  };

  const EMOJI_SIZES = new Set(["32", "48", "64", "96", "128", "160"]);
  const STICKER_SIZES = new Set(["80", "160", "320", "512"]);
  const TRANSLATE_SERVICES = new Set(["google", "kagi", "kagi-best"]);

  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const bool = value => typeof value === "boolean" ? value : undefined;
  const str = value => typeof value === "string" ? value : undefined;
  const range = (min, max) => value => typeof value === "number" && Number.isFinite(value) && value >= min && value <= max ? value : undefined;
  const same = (keys, convert) => keys.map(key => [key, key, convert]);
  const sizeChoice = allowed => value => {
    const key = String(value);
    return allowed.has(key) ? key : undefined;
  };

  const RULES = {
    AnonymiseFileNames: [
      ["method", "method", value => Number.isInteger(value) ? ["random", "consistent", "timestamp"][value] : undefined],
      ...same(["randomisedLength"], range(1, 32)),
      ...same(["consistent"], str)
    ],
    BetterFolders: same(["sidebar", "closeAllFolders", "closeAllHomeButton", "closeOthers", "closeServerFolder", "forceOpen"], bool),
    CustomIdle: [["idleTimeout", "minutes", value => value === 0 ? 0 : range(10, 60)(value)]],
    FakeNitro: [
      ...same(["enableStreamQualityBypass", "useHyperLinks"], bool),
      ...same(["hyperLinkText"], str),
      ["emojiSize", "emojiSize", sizeChoice(EMOJI_SIZES)],
      ["stickerSize", "stickerSize", sizeChoice(STICKER_SIZES)]
    ],
    FakeProfileThemes: same(["nitroFirst"], bool),
    ImageZoom: [
      ...same(["saveZoomValues", "invertScroll", "nearestNeighbour", "square"], bool),
      ...same(["zoom"], range(1, 50)),
      ...same(["size"], range(50, 1000)),
      ...same(["zoomSpeed"], range(0.1, 5))
    ],
    MessageLogger: [
      ["logDeletes", "keepDeleted", bool],
      ["logEdits", "keepEdits", bool],
      ["logDeletedAttachments", "keepAttachments", bool],
      ["deleteStyle", "deleteStyle", value => value === "text" || value === "overlay" ? value : undefined],
      ...same(["collapseDeleted", "inlineEdits", "ignoreBots", "ignoreSelf"], bool),
      ...same(["ignoreUsers", "ignoreChannels", "ignoreGuilds"], str)
    ],
    NoTrack: [
      ["disableAnalytics", "science", bool],
      ["disableAnalytics", "metrics", bool]
    ],
    NotificationVolume: [["notificationVolume", "volume", range(0, 100)]],
    PlatformIndicators: [
      ["list", "memberList", bool],
      ["messages", "messageHeaders", bool],
      ["badges", "profileBadges", bool]
    ],
    ServerListIndicators: [["mode", "mode", value => Number.isInteger(value) ? [undefined, "servers", "friends", "both"][value] : undefined]],
    ShowTimeoutDuration: [["displayStyle", "displayStyle", value => value === "ssalggnikool" ? "inline" : value === "tooltip" ? value : undefined]],
    SilentTyping: [
      ["isEnabled", "enabled", bool],
      ["showIcon", "show_button", bool]
    ],
    Translate: [
      ["service", "service", value => typeof value === "string" && TRANSLATE_SERVICES.has(value) ? value : undefined],
      ["receivedOutput", "target", value => typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined]
    ]
  };

  function utf8ByteLength(text) {
    let bytes = 0;
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code < 0x80) {
        bytes += 1;
      } else if (code < 0x800) {
        bytes += 2;
      } else if (code >= 0xd800 && code <= 0xdbff) {
        bytes += 4;
        i += 1;
      } else {
        bytes += 3;
      }
    }
    return bytes;
  }

  function decodeUtf8(bytes) {
    const out = [];
    let i = 0;
    const len = bytes.length;
    while (i < len) {
      const b0 = bytes[i++];
      if (b0 < 0x80) {
        out.push(b0);
      } else if ((b0 & 0xe0) === 0xc0 && i < len) {
        const b1 = bytes[i++];
        out.push(((b0 & 0x1f) << 6) | (b1 & 0x3f));
      } else if ((b0 & 0xf0) === 0xe0 && i + 1 < len) {
        const b1 = bytes[i++];
        const b2 = bytes[i++];
        out.push(((b0 & 0x0f) << 12) | ((b1 & 0x3f) << 6) | (b2 & 0x3f));
      } else if ((b0 & 0xf8) === 0xf0 && i + 2 < len) {
        const b1 = bytes[i++];
        const b2 = bytes[i++];
        const b3 = bytes[i++];
        const cp = ((b0 & 0x07) << 18) | ((b1 & 0x3f) << 12) | ((b2 & 0x3f) << 6) | (b3 & 0x3f);
        if (cp >= 0x10000) {
          const adj = cp - 0x10000;
          out.push(0xd800 + (adj >> 10), 0xdc00 + (adj & 0x3ff));
        } else {
          out.push(cp);
        }
      } else {
        out.push(0xfffd);
      }
    }
    let result = "";
    const chunk = 8192;
    for (let j = 0; j < out.length; j += chunk) {
      result += String.fromCharCode.apply(null, out.slice(j, j + chunk));
    }
    return result;
  }

  function convertBackup(raw, options) {
    const includeDisabled = options?.includeDisabled !== false;
    const onlyPublished = options?.onlyPublished === true;
    const sourceLabel = options?.sourceLabel || "pasted JSON";

    if (typeof raw !== "string" || raw.trim().length === 0) {
      throw new Error("Load a Vencord backup with /vtsc or paste the JSON first.");
    }
    if (utf8ByteLength(raw) > MAX_INPUT_BYTES) {
      throw new Error("Backup is over 10 MiB.");
    }

    let backup;
    try {
      backup = JSON.parse(raw.replace(/^\uFEFF/, ""));
    } catch {
      throw new Error("Invalid JSON. Pick a fresh Vencord settings backup file and try again.");
    }

    const input = backup?.settings?.plugins;
    if (!isObject(input)) {
      throw new Error("Missing settings.plugins in that file. Use Vencord's Export Settings backup.");
    }

    const byTarget = new Map();
    const report = [];

    for (const [source, config] of Object.entries(input)) {
      const target = hasOwn(EQUIVALENTS, source) ? EQUIVALENTS[source] : undefined;
      if (!isObject(config) || typeof config.enabled !== "boolean" || !target) {
        report.push({
          source,
          target,
          enabled: config?.enabled === true,
          reason: !target
            ? (/API$/.test(source) ? "Vencord API entry" : "No official Sunbird match")
            : "Missing enabled switch"
        });
        continue;
      }

      if (onlyPublished && !PUBLISHED.has(target)) {
        report.push({
          source,
          target,
          enabled: config.enabled,
          reason: "Outside bundled catalog snapshot"
        });
        continue;
      }

      if (!includeDisabled && !config.enabled) {
        report.push({
          source,
          target,
          enabled: false,
          reason: "Disabled in backup"
        });
        continue;
      }

      const enabled = config.enabled;
      const settingsObj = {};
      if (source === "NoTypingAnimation" && enabled) {
        settingsObj.typingDots = true;
        settingsObj.messageFade = false;
      }
      if (source === "FxTwitter" && enabled) {
        settingsObj.twitter = true;
        settingsObj.instagram = false;
        settingsObj.tiktok = false;
      }

      const skipped = new Set(Object.keys(config).filter(key => key !== "enabled"));
      const pluginRules = hasOwn(RULES, source) ? RULES[source] : [];
      for (const [from, to, convert] of pluginRules) {
        if (!hasOwn(config, from)) continue;
        const value = convert(config[from]);
        if (value === undefined) continue;
        settingsObj[to] = value;
        skipped.delete(from);
      }

      const settingCount = Object.keys(settingsObj).length;
      const entry = {
        name: target,
        enabled,
        ...(settingCount ? { settings: settingsObj } : {})
      };

      const existing = byTarget.get(target);
      if (existing) {
        existing.enabled = existing.enabled || enabled;
        if (enabled && settingCount) {
          existing.settings = { ...(existing.settings || {}), ...settingsObj };
        } else if (!existing.settings && settingCount) {
          existing.settings = settingsObj;
        }
      } else {
        byTarget.set(target, entry);
      }

      report.push({
        source,
        target,
        enabled,
        settingCount,
        published: PUBLISHED.has(target),
        skipped: [...skipped]
      });
    }

    const plugins = [...byTarget.values()].sort((a, b) => a.name.localeCompare(b.name));
    const json = JSON.stringify({ sunbird: 1, plugins }, null, 2) + "\n";
    const bytes = utf8ByteLength(json);
    if (bytes > MAX_OUTPUT_BYTES) {
      throw new Error("The converted file is over Sunbird's 1 MiB import limit.");
    }

    return {
      json,
      bytes,
      sourceLabel,
      report,
      count: plugins.length,
      enabledCount: plugins.filter(p => p.enabled).length,
      settingsPluginCount: plugins.filter(p => p.settings && Object.keys(p.settings).length > 0).length
    };
  }

  function loadSaved() {
    try {
      const raw = phoenix.storage.get(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      phoenix.log.warn("Could not read saved result: " + String(err));
      return null;
    }
  }

  function saveResult(result) {
    try {
      phoenix.storage.set(STORAGE_KEY, JSON.stringify(result));
    } catch (err) {
      phoenix.log.warn("Could not save result: " + String(err));
    }
  }

  function clearSaved() {
    try {
      phoenix.storage.set(STORAGE_KEY, "");
    } catch (err) {
      phoenix.log.warn("Could not clear result: " + String(err));
    }
  }

  function notify(text) {
    try {
      phoenix.ui.toast(text);
    } catch {
      phoenix.log.info(text);
    }
  }

  let rawBuffer = "";
  let rawLabel = "";
  let lastResult = loadSaved();
  let lastError = "";
  let activeTab = "summary";
  let panelHandle = null;

  function formatSummary(res) {
    const skippedCount = res.report.filter(entry => entry.reason).length;
    const withSettings = res.settingsPluginCount ?? res.report.filter(entry => !entry.reason && entry.settingCount > 0).length;
    const lines = [
      "Source: " + (res.sourceLabel || "backup"),
      "Exported: " + res.count + " plugins (" + res.enabledCount + " enabled)",
      "Settings copied: " + withSettings + " plugins",
      "Skipped entries: " + skippedCount,
      "Size: " + res.bytes + " bytes",
      "",
      "Import in Sunbird under Plugins -> Import Plugin List."
    ];
    return lines.join("\n");
  }

  function formatConverted(res) {
    const rows = res.report
      .filter(entry => !entry.reason)
      .sort((a, b) => Number(b.enabled) - Number(a.enabled) || a.target.localeCompare(b.target))
      .map(entry => {
        const state = entry.enabled ? "ON " : "OFF";
        const cfg = entry.settingCount ? " (" + entry.settingCount + " settings)" : "";
        const skip = entry.skipped && entry.skipped.length ? " | skipped: " + entry.skipped.join(", ") : "";
        return "[" + state + "] " + entry.source + " -> " + entry.target + cfg + skip;
      });
    return rows.length ? rows.join("\n") : "No plugins converted.";
  }

  function formatSkipped(res) {
    const rows = res.report
      .filter(entry => entry.reason)
      .sort((a, b) => Number(b.enabled) - Number(a.enabled) || a.source.localeCompare(b.source))
      .map(entry => "[" + (entry.enabled ? "ON " : "OFF") + "] " + entry.source + " - " + entry.reason);
    return rows.length ? rows.join("\n") : "Nothing skipped.";
  }

  function copyJson(res) {
    const target = res || lastResult;
    if (!target || !target.json) {
      notify("Nothing to copy yet. Convert a backup first.");
      return;
    }
    try {
      phoenix.ui.copy(target.json);
      notify("Copied sunbird-plugins.json (" + target.count + " plugins).");
    } catch (err) {
      notify("Clipboard copy failed: " + (err && err.message ? err.message : String(err)));
    }
  }

  async function saveJsonFile(res) {
    const target = res || lastResult;
    if (!target || !target.json) {
      notify("Nothing to save yet. Convert a backup first.");
      return;
    }
    if (!phoenix.files || typeof phoenix.files.saveAs !== "function") {
      copyJson(target);
      return;
    }
    try {
      const savedName = await phoenix.files.saveAs("sunbird-plugins.json", target.json);
      if (savedName) {
        notify("Saved " + savedName);
      }
    } catch (err) {
      notify(err && err.message ? err.message : "Could not save file.");
    }
  }

  function convertCurrent(inputText, label) {
    const text = inputText !== undefined ? inputText : (rawBuffer || settings.backup || "");
    const sourceLabel = label || rawLabel || "pasted JSON";
    try {
      const res = convertBackup(text, {
        includeDisabled: settings.includeDisabled,
        onlyPublished: settings.onlyPublished,
        sourceLabel
      });
      lastResult = res;
      lastError = "";
      saveResult(res);
      refreshPanel();
      return res;
    } catch (err) {
      lastError = err && err.message ? err.message : String(err);
      notify(lastError);
      refreshPanel();
      return null;
    }
  }

  function buildPanelSections() {
    const sections = [];

    if (lastError) {
      sections.push({
        type: "notice",
        title: "Conversion error",
        text: lastError,
        variant: "danger"
      });
    } else if (!lastResult) {
      sections.push({
        type: "notice",
        title: "Pick a backup file",
        text: "Run /vtsc in chat to open the file picker for your Vencord .json backup (it stays local and is never uploaded), or paste the JSON below."
      });
    }

    sections.push({
      type: "buttons",
      buttons: [
        {
          label: "Convert",
          primary: true,
          onPress() {
            const res = convertCurrent();
            if (res) {
              copyJson(res);
            }
          }
        },
        {
          label: "Save .json",
          onPress() {
            saveJsonFile();
          }
        },
        {
          label: "Copy JSON",
          onPress() {
            copyJson();
          }
        },
        {
          label: "Clear",
          danger: true,
          onPress() {
            rawBuffer = "";
            rawLabel = "";
            lastResult = null;
            lastError = "";
            clearSaved();
            refreshPanel();
          }
        }
      ]
    });

    sections.push({
      type: "switch",
      title: "Include disabled plugins",
      description: "Carry over plugins turned off in Vencord",
      value: settings.includeDisabled,
      onToggle(on) {
        settings.includeDisabled = on;
        if (rawBuffer || settings.backup) convertCurrent();
        else refreshPanel();
      }
    });

    sections.push({
      type: "switch",
      title: "Catalog plugins only",
      description: "Skip anything outside the " + PUBLISHED.size + "-plugin snapshot",
      value: settings.onlyPublished,
      onToggle(on) {
        settings.onlyPublished = on;
        if (rawBuffer || settings.backup) convertCurrent();
        else refreshPanel();
      }
    });

    if (lastResult) {
      sections.push({
        type: "select",
        title: "View",
        value: activeTab,
        options: [
          { value: "summary", label: "Summary" },
          { value: "converted", label: "Converted (" + lastResult.count + ")" },
          { value: "skipped", label: "Skipped (" + lastResult.report.filter(e => e.reason).length + ")" },
          { value: "json", label: "Output JSON" }
        ],
        onChange(value) {
          activeTab = value;
          refreshPanel();
        }
      });

      if (activeTab === "summary") {
        sections.push({
          type: "code",
          title: "Summary",
          text: formatSummary(lastResult),
          monospace: false
        });
      } else if (activeTab === "converted") {
        sections.push({
          type: "code",
          title: "Converted plugins",
          text: formatConverted(lastResult),
          monospace: true
        });
      } else if (activeTab === "skipped") {
        sections.push({
          type: "code",
          title: "Skipped entries",
          text: formatSkipped(lastResult),
          monospace: true
        });
      } else if (activeTab === "json") {
        sections.push({
          type: "code",
          title: "sunbird-plugins.json",
          text: lastResult.json,
          monospace: true
        });
      }
    }

    sections.push({
      type: "field",
      title: "Paste backup JSON (optional)",
      description: rawLabel ? "Loaded from " + rawLabel : "Use /vtsc to pick a file instead",
      value: rawBuffer,
      multiline: true,
      onInput(text) {
        rawBuffer = text;
        rawLabel = "pasted JSON";
      }
    });

    return sections;
  }

  function buildHeaderItems() {
    if (!lastResult) return [];
    return [{ type: "badge", text: lastResult.count + " plugins" }];
  }

  function refreshPanel() {
    if (!panelHandle) return;
    const ok = panelHandle.update({
      title: "Vencord to Sunbird",
      sections: buildPanelSections(),
      width: 480,
      maxHeight: 560
    });
    if (!ok) {
      panelHandle = null;
      return;
    }
    if (typeof panelHandle.setHeader === "function") {
      panelHandle.setHeader(buildHeaderItems());
    }
  }

  function openMobilePage() {
    const sections = [];
    if (lastError) {
      sections.push({ type: "notice", title: "Error", text: lastError, variant: "danger" });
    }
    if (lastResult) {
      sections.push({ type: "text", title: "Summary", text: formatSummary(lastResult) });
      sections.push({
        type: "buttons",
        buttons: [
          {
            label: "Copy JSON",
            primary: true,
            onPress() { copyJson(); }
          },
          {
            label: "Save .json",
            onPress() { saveJsonFile(); }
          }
        ]
      });
      sections.push({ type: "code", title: "Converted", text: formatConverted(lastResult), monospace: true });
      sections.push({ type: "code", title: "Skipped", text: formatSkipped(lastResult), monospace: true });
    } else {
      sections.push({
        type: "text",
        title: "No conversion yet",
        text: "Paste a Vencord backup in the plugin settings and press Convert backup."
      });
    }
    try {
      phoenix.ui.openPage({ title: "Vencord to Sunbird", sections });
    } catch (err) {
      phoenix.log.warn("Could not open page: " + String(err));
      notify(lastResult ? "Converted " + lastResult.count + " plugins." : "No conversion yet.");
    }
  }

  function openConverterUI() {
    if (typeof phoenix.ui.showFloatingPanel === "function") {
      if (panelHandle) {
        refreshPanel();
        if (panelHandle) return;
      }
      try {
        panelHandle = phoenix.ui.showFloatingPanel({
          title: "Vencord to Sunbird",
          sections: buildPanelSections(),
          header: buildHeaderItems(),
          width: 480,
          maxHeight: 560,
          minimizable: true,
          closable: true,
          onClose() {
            panelHandle = null;
          }
        });
        return;
      } catch (err) {
        phoenix.log.warn("Floating panel failed, falling back to page: " + String(err));
        panelHandle = null;
      }
    }
    openMobilePage();
  }

  const settings = phoenix.settings.define({
    info: {
      type: "notice",
      title: "Pick a file or open the converter",
      description: "On desktop, run /vtsc in any chat to open a real file picker for your Vencord .json backup (read locally, never uploaded). Or press Open converter below."
    },
    openPanel: {
      type: "button",
      title: "Open converter",
      onPress: openConverterUI
    },
    includeDisabled: {
      type: "switch",
      title: "Include disabled plugins",
      description: "Carry over plugins turned off in Vencord",
      default: true
    },
    onlyPublished: {
      type: "switch",
      title: "Catalog plugins only",
      description: "Skip entries outside the bundled Sunbird catalog (" + PUBLISHED.size + " plugins)",
      default: false
    },
    backup: {
      type: "text",
      title: "Vencord backup JSON (fallback)",
      description: "Paste JSON here if you aren't using /vtsc, then press Enter/Go before converting",
      multiline: true,
      default: ""
    },
    convert: {
      type: "button",
      title: "Convert pasted backup",
      onPress() {
        const res = convertCurrent(settings.backup || rawBuffer, "pasted JSON");
        if (res) {
          copyJson(res);
          openConverterUI();
        }
      }
    },
    saveFile: {
      type: "button",
      title: "Save sunbird-plugins.json (Desktop)",
      onPress() {
        saveJsonFile();
      }
    },
    copyOutput: {
      type: "button",
      title: "Copy sunbird-plugins.json",
      onPress() {
        copyJson();
      }
    }
  });

  const unregisterFile = phoenix.commands.register({
    name: "vtsc",
    description: "Pick a Vencord backup .json file and convert it to Sunbird",
    options: [
      {
        name: "backup",
        description: "Vencord settings backup (.json)",
        type: "attachment",
        required: true
      }
    ],
    execute(_args, ctx) {
      const file = ctx.options && ctx.options.backup;
      if (!file || typeof file !== "object" || !file.data) {
        ctx.reply("Pick a Vencord backup .json file when running /vtsc.");
        return;
      }
      if (file.data.length > MAX_INPUT_BYTES) {
        ctx.reply("That file is over 10 MiB.");
        return;
      }
      const text = decodeUtf8(file.data);
      rawBuffer = text;
      rawLabel = file.filename || "backup.json";
      const res = convertCurrent(text, rawLabel);
      if (!res) {
        ctx.reply(lastError || "Could not convert that file.");
        return;
      }
      copyJson(res);
      activeTab = "summary";
      openConverterUI();
      ctx.reply("Converted " + res.count + " plugins (" + res.enabledCount + " enabled) from " + rawLabel + ". Copied sunbird-plugins.json to clipboard.");
    }
  });

  const unregisterPanel = phoenix.commands.register({
    name: "vtsc-ui",
    description: "Open the Vencord to Sunbird converter window",
    execute() {
      openConverterUI();
    }
  });

  phoenix.onUnload(() => {
    if (panelHandle) {
      panelHandle.close();
      panelHandle = null;
    }
    unregisterFile();
    unregisterPanel();
  });
})();
