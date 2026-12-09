// Where a visitor without AI Wallet goes to get it. On a computer the visitor adds the wallet to the browser
// (`walletInstallUrl`). On an iPhone the wallet comes with the AI Wallet app: Safari answers through the app's
// Safari extension, and every other iPhone browser hands the page over, either to Safari through Apple's
// `x-safari-https://` scheme (iOS 17 and later) or to the app's own browser through a universal link on
// tensorpass.app that carries the page's address. On Android, Chrome and the other Chromium browsers use the
// TensorPass app on the phone over the local connection (localConnection/), and Firefox adds the wallet from
// Firefox Add-ons. A web view inside another app, which neither hands over nor takes an extension, and any
// other Android browser keep the wallet's page. An iPad takes the iPhone's route, also when it presents itself
// as a Mac, as iPadOS does by default since version 13.

import { browserOf, walletInstallUrl, visitorSignals } from './visitorBrowser.ts';
import type { BrowserSignals, VisitorBrowser } from './visitorBrowser.ts';

export type WalletRoute =
  // A computer, Firefox for Android or another Android browser: the wallet's page for this browser.
  | { kind: 'install'; browser: VisitorBrowser; url: string }
  // Chrome, Samsung Internet, Edge, Opera, Brave or another Chromium browser on Android: Use TensorPass, which
  // opens the TensorPass app (`AiConnect.handOverToApp`).
  | { kind: 'androidApp' }
  // Safari on an iPhone: the AI Wallet app, whose Safari extension answers the page.
  | { kind: 'iphoneSafari'; appUrl: string }
  // Any other iPhone browser: the page again in Safari, where iOS has the scheme, or in the app's browser.
  | { kind: 'iphoneBrowser'; safariUrl: string | null; appUrl: string };

const APP_LINK = 'https://tensorpass.app/open';
// The first iOS whose Safari opens `x-safari-https://` addresses.
const SAFARI_SCHEME_SINCE = 17;
const IOS_DEVICE = /\b(iPhone|iPad|iPod)\b/;
// An iPad in desktop mode sends a Mac's user agent, and only its touch screen tells it apart: a Mac reports
// no touch point and an iPad five, so more than one marks an iPad.
const MAC = /\bMacintosh\b/;
const IOS_VERSION = /\bOS (\d+)_\d+/;
// The tokens other iPhone browsers and in app browsers add to Safari's own user agent.
const OTHER_IOS_BROWSER = /\b(CriOS|FxiOS|EdgiOS|OPiOS|OPT|GSA|DuckDuckGo|Ddg|YaBrowser|Brave|Focus)\//;

// Android's browsers as the route tells them apart.
export type AndroidBrowser = 'chromium' | 'firefox' | 'webview' | 'other';

const ANDROID = /\bAndroid\b/;
// The token Android's WebView adds inside the parentheses of the Chrome it runs on.
const ANDROID_WEBVIEW = /;\s*wv\)/;
// Chrome on Android with Desktop site on, which large tablets turn on by default, drops the Android token
// and claims `X11; Linux x86_64`. `navigator.platform` still names the ARM CPU. A Linux computer names the
// same CPU in both places, so an x86 touch laptop and an ARM machine with no touch screen stay on the
// desktop route.
const LINUX_DESKTOP_CLAIM = /\(X11;\s*Linux x86_64\)/;
const ARM_CPU = /\b(?:armv7l|armv8l|aarch64)\b/i;

/** The Android browser the user agent names, or null for any other device. */
export function androidBrowserOf(userAgent: string): AndroidBrowser | null {
  if (!ANDROID.test(userAgent)) {
    return null;
  }
  if (/\bFirefox\//.test(userAgent)) {
    return 'firefox';
  }
  if (ANDROID_WEBVIEW.test(userAgent)) {
    return 'webview';
  }
  return /\bChrome\/\d/.test(userAgent) ? 'chromium' : 'other';
}

function androidRoute(android: AndroidBrowser): WalletRoute {
  if (android === 'chromium') {
    return { kind: 'androidApp' };
  }
  const browser: VisitorBrowser = android === 'firefox' ? 'firefox' : 'other';
  return { kind: 'install', browser, url: walletInstallUrl(browser) };
}

interface IosBrowser {
  safari: boolean;
  version: number;
}

/**
 * The iPhone or iPad browser the user agent names, or the iPad browser a Mac's user agent hides on a touch
 * screen, or null for any other device. A Mac's user agent carries a frozen `Mac OS X 10_15_7` and no iPadOS
 * version, so such an iPad reads as version 0.
 */
export function iosBrowserOf(userAgent: string, touchPoints = 0): IosBrowser | null {
  const ipadAsMac = MAC.test(userAgent) && touchPoints > 1;
  if (!IOS_DEVICE.test(userAgent) && !ipadAsMac) {
    return null;
  }
  const version = ipadAsMac ? 0 : Number(IOS_VERSION.exec(userAgent)?.[1] ?? 0);
  const safari = /\bVersion\/[\d.]+.*\bSafari\//.test(userAgent) && !OTHER_IOS_BROWSER.test(userAgent);
  return { safari, version };
}

/** The address that opens the page in the AI Wallet app, or on tensorpass.app when the app is missing. */
export function walletAppLink(pageUrl: string): string {
  return `${APP_LINK}?url=${encodeURIComponent(pageUrl)}`;
}

/** The address that opens the page in Safari from another iPhone browser, or null for a page that is not web. */
export function safariLink(pageUrl: string): string | null {
  return /^https?:\/\//.test(pageUrl) ? `x-safari-${pageUrl}` : null;
}

// Chrome on Android presenting a desktop site: an ARM platform and more than one touch point, the same
// count that tells an iPad from a Mac. The user agent itself has no Android token.
function chromeAndroidAsDesktop(signals: BrowserSignals): boolean {
  return LINUX_DESKTOP_CLAIM.test(signals.userAgent)
    && /\bChrome\/\d/.test(signals.userAgent)
    && ARM_CPU.test(signals.platform ?? '')
    && (signals.touchPoints ?? 0) > 1;
}

/** Where a visitor with these signals, on the page at `pageUrl`, gets AI Wallet. */
export function walletRouteOf(signals: BrowserSignals, pageUrl: string): WalletRoute {
  const android = androidBrowserOf(signals.userAgent) ?? (chromeAndroidAsDesktop(signals) ? 'chromium' : null);
  if (android) {
    return androidRoute(android);
  }
  const ios = iosBrowserOf(signals.userAgent, signals.touchPoints);
  if (!ios) {
    const browser = browserOf(signals);
    return { kind: 'install', browser, url: walletInstallUrl(browser) };
  }
  if (ios.safari) {
    return { kind: 'iphoneSafari', appUrl: walletInstallUrl('safari') };
  }
  const safariUrl = ios.version >= SAFARI_SCHEME_SINCE ? safariLink(pageUrl) : null;
  return { kind: 'iphoneBrowser', safariUrl, appUrl: walletAppLink(pageUrl) };
}

/** Where the visitor of this page gets AI Wallet; a server, with no visitor, gets the general wallet page. */
export function visitorWalletRoute(): WalletRoute {
  const signals = visitorSignals();
  if (!signals) {
    return { kind: 'install', browser: 'other', url: walletInstallUrl('other') };
  }
  const pageUrl = (globalThis as { location?: { href?: string } }).location?.href ?? '';
  return walletRouteOf(signals, pageUrl);
}
