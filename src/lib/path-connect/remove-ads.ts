import { isAndroidApp, isIosApp } from "./admob.ts";
import { RemoveAds, type RemoveAdsPurchaseStatus } from "./remove-ads-plugin.ts";

const STORAGE_KEY = "path-connect-remove-ads";

/**
 * App Store non-consumable and Google Play one-time (INAPP) product, both $2.99.
 * Create it in App Store Connect and in Play Console with this same id.
 */
export const REMOVE_ADS_PRODUCT_ID = "remove_ads";

export const REMOVE_ADS_PRICE = "$2.99";

export function readAdsRemoved(): boolean {
  if (typeof localStorage === "undefined") return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Records the purchase on this device. A second call leaves it purchased. */
export function writeAdsRemoved(): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Private browsing can refuse storage. The session still treats it as purchased.
  }
}

/** True in the iOS or Android app, where the store plugin handles Remove Ads. */
function hasStore(): boolean {
  return isIosApp() || isAndroidApp();
}

/**
 * In the iOS and Android apps this starts the App Store or Google Play purchase for `remove_ads`.
 * The website has no store, so confirming there still saves the same local flag.
 */
export async function purchaseRemoveAds(): Promise<RemoveAdsPurchaseStatus> {
  if (!hasStore()) {
    writeAdsRemoved();
    return "purchased";
  }
  try {
    const { status } = await RemoveAds.purchase({ productId: REMOVE_ADS_PRODUCT_ID });
    if (status === "purchased") writeAdsRemoved();
    return status;
  } catch {
    return "unavailable";
  }
}

/** Turns the local flag on when the App Store or Google Play still entitles this player. */
export async function restoreRemoveAds(): Promise<boolean> {
  if (!hasStore()) return readAdsRemoved();
  try {
    const { owned } = await RemoveAds.owned({ productId: REMOVE_ADS_PRODUCT_ID });
    if (owned) writeAdsRemoved();
  } catch {
    // Keep the flag already stored on this device.
  }
  return readAdsRemoved();
}
