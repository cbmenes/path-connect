import { registerPlugin, type PluginListenerHandle } from "@capacitor/core";
import { isAndroidApp } from "./admob.ts";

/**
 * The opt-in Daily reminder: one local notification at 6 PM on days the Daily is still open.
 *
 * Nothing asks for notification permission at launch. The player is offered the reminder
 * once, right after a Daily they finish, and can switch it in the game menu at any time.
 *
 * Android has no "repeat daily, starting tomorrow" schedule, so the app keeps a rolling
 * week of one-off reminders. Each launch, resume, new day, and Daily finish replaces them,
 * and a finished day drops out, so the reminder never fires on a day already played.
 * A player who stops opening the app stops hearing from it after a week.
 */

export interface ReminderPrefs {
  /** The player turned the reminder on. */
  enabled: boolean;
  /** The one-time offer after a Daily was already shown. */
  asked: boolean;
}

export type ReminderOutcome = "on" | "denied" | "unavailable";

export const REMINDER_HOUR = 18;
export const REMINDER_DAYS = 7;
/** Fixed ids, so each refresh replaces the same notifications. */
export const REMINDER_IDS = Array.from({ length: REMINDER_DAYS }, (_, index) => 6101 + index);
export const REMINDER_TITLE = "Today's Daily is ready";
export const REMINDER_BODY = "A fresh Path Connect board is waiting. Keep your streak going.";

const PREFS_KEY = "path-connect-daily-reminder";
const OFF: ReminderPrefs = { enabled: false, asked: false };

interface PermissionStatus {
  display: "prompt" | "prompt-with-rationale" | "granted" | "denied";
}

interface LocalNotificationsPlugin {
  schedule(options: {
    notifications: {
      id: number;
      title: string;
      body: string;
      schedule: { at: Date; allowWhileIdle?: boolean };
      smallIcon?: string;
      iconColor?: string;
      autoCancel?: boolean;
      isExactNotification?: boolean;
    }[];
  }): Promise<unknown>;
  cancel(options: { notifications: { id: number }[] }): Promise<void>;
  checkPermissions(): Promise<PermissionStatus>;
  requestPermissions(): Promise<PermissionStatus>;
  addListener(
    eventName: "localNotificationActionPerformed",
    listener: (action: { notification: { id: number } }) => void,
  ): Promise<PluginListenerHandle>;
}

/** Kept local like the Share and AdMob bridges, so the web build never imports the plugin package. */
const LocalNotifications = registerPlugin<LocalNotificationsPlugin>("LocalNotifications");

/** Android only for now. The web has nothing to schedule, and iOS has not been synced or tested. */
export function reminderSupported(): boolean {
  return isAndroidApp();
}

export function parseReminderPrefs(raw: string | null): ReminderPrefs {
  if (!raw) return OFF;
  try {
    const parsed = JSON.parse(raw) as Partial<ReminderPrefs>;
    return { enabled: parsed.enabled === true, asked: parsed.asked === true };
  } catch {
    return OFF;
  }
}

export function readReminderPrefs(): ReminderPrefs {
  if (typeof localStorage === "undefined") return OFF;
  try {
    return parseReminderPrefs(localStorage.getItem(PREFS_KEY));
  } catch {
    return OFF;
  }
}

export function writeReminderPrefs(prefs: ReminderPrefs): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Storage can be full or blocked. The choice holds for this session.
  }
}

/** Offer the reminder once, after a counted Daily finish, to a player who has not chosen yet. */
export function shouldOfferReminder(input: { supported: boolean; counted: boolean; prefs: ReminderPrefs }): boolean {
  return input.supported && input.counted && !input.prefs.enabled && !input.prefs.asked;
}

/**
 * The next reminder times at REMINDER_HOUR local time. Today is skipped once its Daily
 * is finished or the hour has passed, so the first reminder can be tomorrow.
 */
export function reminderTimes(now: Date, doneToday: boolean, days = REMINDER_DAYS, hour = REMINDER_HOUR): Date[] {
  const todayAt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, 0, 0, 0);
  const first = doneToday || now.getTime() >= todayAt.getTime() ? 1 : 0;
  return Array.from(
    { length: days },
    (_, index) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + first + index, hour, 0, 0, 0),
  );
}

async function cancelAll(): Promise<void> {
  await LocalNotifications.cancel({ notifications: REMINDER_IDS.map((id) => ({ id })) });
}

async function scheduleWeek(doneToday: boolean): Promise<void> {
  await cancelAll();
  const times = reminderTimes(new Date(), doneToday);
  await LocalNotifications.schedule({
    notifications: times.map((at, index) => ({
      id: REMINDER_IDS[index]!,
      title: REMINDER_TITLE,
      body: REMINDER_BODY,
      // Inexact on purpose: a daily nudge needs no exact-alarm permission.
      schedule: { at, allowWhileIdle: true },
      isExactNotification: false,
      smallIcon: "ic_stat_path_connect",
      iconColor: "#C27A2C",
      autoCancel: true,
    })),
  });
}

/** Asks for notification permission (this is the only place that does) and schedules the week. */
export async function enableReminder(doneToday: boolean): Promise<ReminderOutcome> {
  if (!reminderSupported()) return "unavailable";
  try {
    let status = await LocalNotifications.checkPermissions();
    if (status.display !== "granted") status = await LocalNotifications.requestPermissions();
    if (status.display !== "granted") return "denied";
    await scheduleWeek(doneToday);
    return "on";
  } catch {
    return "unavailable";
  }
}

export async function disableReminder(): Promise<void> {
  if (!reminderSupported()) return;
  try {
    await cancelAll();
  } catch {
    // Nothing was scheduled, or the plugin is missing. Either way nothing will fire.
  }
}

/** Refreshes the rolling week. Never prompts: if permission was taken away, it does nothing. */
export async function syncReminder(doneToday: boolean): Promise<void> {
  if (!reminderSupported()) return;
  try {
    const status = await LocalNotifications.checkPermissions();
    if (status.display !== "granted") return;
    await scheduleWeek(doneToday);
  } catch {
    // A failed refresh keeps whatever was scheduled before.
  }
}

/** Calls back when the player taps a Daily reminder. Returns a cleanup. */
export function onReminderTapped(callback: () => void): () => void {
  if (!reminderSupported()) return () => {};
  let handle: PluginListenerHandle | null = null;
  let stopped = false;
  LocalNotifications.addListener("localNotificationActionPerformed", (action) => {
    if (REMINDER_IDS.includes(action.notification.id)) callback();
  })
    .then((next) => {
      if (stopped) void next.remove();
      else handle = next;
    })
    .catch(() => {});
  return () => {
    stopped = true;
    void handle?.remove();
  };
}
