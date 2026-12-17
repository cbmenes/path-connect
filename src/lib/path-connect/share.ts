import { registerPlugin } from "@capacitor/core";
import { isAdMobApp } from "./admob.ts";
import { PLAY_STORE_URL } from "./review.ts";

export const SHARE_MESSAGE = "I'm hooked on Path Connect, a cozy pipe puzzle. Try it:";
export const SHARE_TITLE = "Path Connect Puzzle";

interface SharePlugin {
  share(options: { title?: string; text?: string; url?: string; dialogTitle?: string }): Promise<unknown>;
}

/** Kept local like the AdMob bridge, so the web build never imports the plugin package. */
const Share = registerPlugin<SharePlugin>("Share");

export type ShareOutcome = "shared" | "copied" | "cancelled" | "failed";

function cancelled(error: unknown): boolean {
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error ?? "");
  return /abort|cancel/i.test(text);
}

/**
 * Shares text and the Play link. The apps use the system share sheet. The web uses
 * navigator.share where it exists and otherwise copies the text and link to the clipboard.
 */
async function shareContent(input: { text: string; dialogTitle: string; joiner: string }): Promise<ShareOutcome> {
  const { text, dialogTitle, joiner } = input;
  const url = PLAY_STORE_URL;
  try {
    if (isAdMobApp()) {
      await Share.share({ title: SHARE_TITLE, text, url, dialogTitle });
      return "shared";
    }
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      await navigator.share({ title: SHARE_TITLE, text, url });
      return "shared";
    }
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(`${text}${joiner}${url}`);
      return "copied";
    }
    return "failed";
  } catch (error) {
    return cancelled(error) ? "cancelled" : "failed";
  }
}

/** Shares the message and the Play link from the game menu. */
export function shareApp(): Promise<ShareOutcome> {
  return shareContent({ text: SHARE_MESSAGE, dialogTitle: "Share Path Connect", joiner: " " });
}

/** Shares a finished Daily, built by dailyShareText, with the Play link under it. */
export function shareDailyResult(text: string): Promise<ShareOutcome> {
  return shareContent({ text, dialogTitle: "Share your Daily", joiner: "\n" });
}

