import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Native iOS and Android shell around the existing Path Connect web client.
 *
 * The website build is unchanged. `npm run build:native` writes a static copy
 * of that client to `dist/client`, and `npx cap sync` copies it into the
 * Android and iOS projects. Those copies are build output and are not kept in
 * git, so run `npm run cap:sync` before opening Android Studio or Xcode.
 * Each WebView then loads that copy from the device.
 * There is no remote `server.url`. iOS requests AdMob ads through the Capacitor plugin.
 *
 * The WebView origin is a secure local host (`https://localhost` on Android,
 * `capacitor://localhost` on iOS). Progress and the hidden unlock flag use the
 * same localStorage keys and the same `?dev=unlock-all` rule as the website.
 * That storage belongs to the app, so it is not shared with the mobile browser.
 *
 * Still to do before a store submission:
 * - Replace the default app icons. Android uses mipmap resources, iOS uses the
 *   AppIcon asset catalog. The website favicon is not a store icon.
 * - Add splash screens for phone and tablet. The generated launch screen is only
 *   a placeholder.
 * - Keep `com.cbmenes.pathconnect` only if that is the final publisher id. It
 *   becomes the iOS bundle id and the Android application id, and a published
 *   id cannot be changed for the same listing.
 * - iOS: Apple Developer Program, signing certificate, provisioning profile,
 *   privacy labels, screenshots, and a check that the board clears the status
 *   bar and home indicator on a real device.
 * - Android: Play Console, an upload keystore you can keep, the target SDK Play
 *   currently requires, screenshots, and the data-safety form.
 * - iOS AdMob is connected. The application id lives in Info.plist, and the
 *   interstitial and rewarded units are requested from the existing ad breaks.
 *   Android still uses the in-game stand-in until it has its own units.
 * - Remove Ads is the non-consumable App Store product `remove_ads` at $2.99.
 *   Create that product in App Store Connect. The app asks StoreKit for it.
 * - Open a release build on a device before submitting. This repo cannot
 *   compile the Xcode or Gradle projects by itself.
 */
const config: CapacitorConfig = {
  appId: "com.cbmenes.pathconnect",
  appName: "Path Connect",
  webDir: "dist/client",
  // Matches the page background so the WebView does not flash white before the client paints.
  backgroundColor: "#f6f1e8",
  server: {
    // Defaults, set on purpose. https on Android keeps routing and query
    // strings working. localhost is a secure context, so localStorage works.
    androidScheme: "https",
    hostname: "localhost",
  },
  plugins: {
    // The launch splash is the Splash artwork, held until the game has painted.
    // Android: the system icon splash comes first (cream background, set in
    // android/app/src/main/res/values/styles.xml), then MainActivity.java draws
    // the art over the page until the app calls hideSplash() (src/lib/path-connect/splash.ts).
    // That is why launchShowDuration is 0 and launchAutoHide is false: the plugin
    // must not hold the system splash or hide anything on a timer. The page hides
    // it after the first paint, with a safety timeout so it never gets stuck.
    // iOS: PathConnectViewController (ios/App/App/SceneDelegate.swift) draws the same art.
    SplashScreen: {
      launchShowDuration: 0,
      launchAutoHide: false,
      launchFadeOutDuration: 300,
      backgroundColor: "#FAEAD2",
      showSpinner: false,
    },
  },
};

export default config;
