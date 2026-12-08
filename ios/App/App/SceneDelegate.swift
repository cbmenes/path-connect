import UIKit
import WebKit
import Capacitor

/// Capacitor makes the web view the whole screen, so the page starts under the
/// status bar and Dynamic Island. This passes the real top safe-area inset to
/// the page as `--pc-native-top`, and keeps it set if React rewrites <html>.
/// The website never loads this controller.
class PathConnectViewController: CAPBridgeViewController {
    static let safeAreaScript = """
    !function(){var t="__TOP__";window.__pcNativeTop=t;var a=function(){var d=document.documentElement;if(!d)return;if(d.style.getPropertyValue("--pc-native-top")!==t)d.style.setProperty("--pc-native-top",t);if(d.getAttribute("data-native")!=="ios")d.setAttribute("data-native","ios");};var w=function(){var d=document.documentElement;if(!d||d.__pcSafeArea)return;d.__pcSafeArea=1;new MutationObserver(function(){a();}).observe(d,{attributes:true,attributeFilter:["style","data-native"]});};a();w();document.addEventListener("DOMContentLoaded",function(){a();w();});window.addEventListener("load",a);}();
    """

    private var appliedTop: CGFloat = -1

    /// Longest the launch artwork stays up if the page never reports that the game has
    /// painted. The page's own watchdog (SPLASH_SAFETY_MS, 5s) comes first; this one only
    /// covers a page that never loads, so the splash can never be stuck.
    static let splashMaxHold: TimeInterval = 6.5
    private var splashView: UIImageView?

    /// The page calls window.webkit.messageHandlers.pcSplash.postMessage("hide") from
    /// hideSplash() in src/lib/path-connect/splash.ts, after the first board has painted.
    private final class SplashHandler: NSObject, WKScriptMessageHandler {
        weak var owner: PathConnectViewController?
        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            owner?.dismissSplash()
        }
    }

    /// The same Splash artwork the launch screen and the SplashScreen plugin use,
    /// added here as well so it shows even when the simulator reuses a cached
    /// launch screen or the plugin has not been synced into the build yet.
    /// It stays until the game has painted, then fades (Android does the same).
    override func viewDidLoad() {
        let handler = SplashHandler()
        handler.owner = self
        webView?.configuration.userContentController.add(handler, name: "pcSplash")
        super.viewDidLoad()
        guard let image = UIImage(named: "Splash") else { return }
        let splash = UIImageView(image: image)
        splash.contentMode = .scaleAspectFill
        splash.clipsToBounds = true
        // #FAEAD2, the same cream as the Android splash and the launch screen.
        splash.backgroundColor = UIColor(red: 250.0 / 255.0, green: 234.0 / 255.0, blue: 210.0 / 255.0, alpha: 1)
        splash.frame = view.bounds
        splash.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(splash)
        splashView = splash
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        if let splash = splashView { view.bringSubviewToFront(splash) }
        DispatchQueue.main.asyncAfter(deadline: .now() + Self.splashMaxHold) { [weak self] in
            self?.dismissSplash()
        }
    }

    /// Fades the launch artwork away. Safe to call more than once.
    func dismissSplash() {
        guard let splash = splashView else { return }
        splashView = nil
        UIView.animate(withDuration: 0.25, delay: 0, options: [.curveEaseOut]) {
            splash.alpha = 0
        } completion: { _ in
            splash.removeFromSuperview()
        }
    }

    override func viewSafeAreaInsetsDidChange() {
        super.viewSafeAreaInsetsDidChange()
        applySafeAreaTop()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        applySafeAreaTop()
    }

    private func applySafeAreaTop() {
        guard let webView = webView else { return }
        let top = max(view.safeAreaInsets.top, view.window?.safeAreaInsets.top ?? 0)
        guard top > 0, top != appliedTop else { return }
        appliedTop = top
        let source = Self.safeAreaScript.replacingOccurrences(of: "__TOP__", with: "\(Int(top.rounded(.up)))px")
        // Covers every later page load; the newest script runs last, so its value wins.
        webView.configuration.userContentController.addUserScript(
            WKUserScript(source: source, injectionTime: .atDocumentStart, forMainFrameOnly: true)
        )
        webView.evaluateJavaScript(source, completionHandler: nil)
    }
}

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = PathConnectViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}
