package com.cbmenes.pathconnect.removeads;

import android.app.Activity;
import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Google Play Billing for the one-time (INAPP) product `remove_ads`.
 * Mirrors the iOS StoreKit plugin: purchase({productId}) resolves {status}
 * ("purchased" | "cancelled" | "pending" | "unavailable"), and
 * owned({productId}) resolves {owned}.
 */
@CapacitorPlugin(name = "RemoveAds")
public class RemoveAdsPlugin extends Plugin implements PurchasesUpdatedListener {

    private static final String DEFAULT_PRODUCT_ID = "remove_ads";

    private BillingClient billingClient;
    private final List<Runnable> waitingForConnection = new ArrayList<>();
    private final List<Runnable> waitingForFailure = new ArrayList<>();
    private boolean connecting = false;

    /** The purchase flow in progress, resolved from onPurchasesUpdated. */
    private PluginCall purchaseCall;
    private String purchaseProductId;

    @Override
    public void load() {
        billingClient = BillingClient.newBuilder(getContext())
            .setListener(this)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .build();
    }

    @Override
    protected void handleOnDestroy() {
        if (billingClient != null) billingClient.endConnection();
    }

    @PluginMethod
    public void purchase(PluginCall call) {
        final String productId = productId(call);
        withConnection(() -> {
            QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(
                    Collections.singletonList(
                        QueryProductDetailsParams.Product.newBuilder()
                            .setProductId(productId)
                            .setProductType(BillingClient.ProductType.INAPP)
                            .build()
                    )
                )
                .build();
            billingClient.queryProductDetailsAsync(params, (billingResult, result) -> {
                if (billingResult.getResponseCode() != BillingClient.BillingResponseCode.OK || result == null) {
                    resolveStatus(call, "unavailable");
                    return;
                }
                List<ProductDetails> list = result.getProductDetailsList();
                if (list == null || list.isEmpty()) {
                    resolveStatus(call, "unavailable");
                    return;
                }
                launchPurchase(call, productId, list.get(0));
            });
        }, () -> resolveStatus(call, "unavailable"));
    }

    @PluginMethod
    public void owned(PluginCall call) {
        final String productId = productId(call);
        withConnection(() -> {
            QueryPurchasesParams params = QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build();
            billingClient.queryPurchasesAsync(params, (billingResult, purchases) -> {
                boolean owns = false;
                if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && purchases != null) {
                    for (Purchase purchase : purchases) {
                        if (!purchase.getProducts().contains(productId)) continue;
                        if (purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED) continue;
                        owns = true;
                        acknowledge(purchase);
                    }
                }
                JSObject ret = new JSObject();
                ret.put("owned", owns);
                call.resolve(ret);
            });
        }, () -> {
            JSObject ret = new JSObject();
            ret.put("owned", false);
            call.resolve(ret);
        });
    }

    private void launchPurchase(PluginCall call, String productId, ProductDetails details) {
        Activity activity = getActivity();
        if (activity == null) {
            resolveStatus(call, "unavailable");
            return;
        }
        activity.runOnUiThread(() -> {
            if (purchaseCall != null) {
                // A second tap while the sheet is open. Let the first flow answer.
                resolveStatus(call, "cancelled");
                return;
            }
            purchaseCall = call;
            purchaseProductId = productId;
            BillingFlowParams flowParams = BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(
                    Collections.singletonList(BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(details).build())
                )
                .build();
            BillingResult launch = billingClient.launchBillingFlow(activity, flowParams);
            int code = launch.getResponseCode();
            if (code == BillingClient.BillingResponseCode.OK) return; // onPurchasesUpdated answers.
            finishPurchase(statusForFailure(code));
        });
    }

    @Override
    public void onPurchasesUpdated(BillingResult billingResult, List<Purchase> purchases) {
        int code = billingResult.getResponseCode();
        if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
            String productId = purchaseProductId != null ? purchaseProductId : DEFAULT_PRODUCT_ID;
            String status = "unavailable";
            for (Purchase purchase : purchases) {
                if (!purchase.getProducts().contains(productId)) continue;
                int state = purchase.getPurchaseState();
                if (state == Purchase.PurchaseState.PURCHASED) {
                    acknowledge(purchase);
                    status = "purchased";
                } else if (state == Purchase.PurchaseState.PENDING && !"purchased".equals(status)) {
                    status = "pending";
                }
            }
            finishPurchase(status);
            return;
        }
        finishPurchase(statusForFailure(code));
    }

    private String statusForFailure(int code) {
        if (code == BillingClient.BillingResponseCode.USER_CANCELED) return "cancelled";
        // Google Play already has this non-consumable on the account.
        if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) return "purchased";
        return "unavailable";
    }

    private void finishPurchase(String status) {
        PluginCall call = purchaseCall;
        purchaseCall = null;
        purchaseProductId = null;
        if (call != null) resolveStatus(call, status);
    }

    /** Play refunds purchases that are not acknowledged within three days. */
    private void acknowledge(Purchase purchase) {
        if (purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED || purchase.isAcknowledged()) return;
        AcknowledgePurchaseParams params = AcknowledgePurchaseParams.newBuilder().setPurchaseToken(purchase.getPurchaseToken()).build();
        billingClient.acknowledgePurchase(params, result -> {
            // Retried by the next owned() or purchase() call if this one fails.
        });
    }

    private void resolveStatus(PluginCall call, String status) {
        JSObject ret = new JSObject();
        ret.put("status", status);
        call.resolve(ret);
    }

    private String productId(PluginCall call) {
        String id = call.getString("productId");
        return id == null || id.isEmpty() ? DEFAULT_PRODUCT_ID : id;
    }

    /** Runs onReady once Play Billing is connected, or onFailure if it cannot connect. */
    private synchronized void withConnection(Runnable onReady, Runnable onFailure) {
        if (billingClient.isReady()) {
            onReady.run();
            return;
        }
        waitingForConnection.add(onReady);
        waitingForFailure.add(onFailure);
        if (connecting) return;
        connecting = true;
        billingClient.startConnection(
            new BillingClientStateListener() {
                @Override
                public void onBillingSetupFinished(BillingResult result) {
                    List<Runnable> run;
                    synchronized (RemoveAdsPlugin.this) {
                        connecting = false;
                        boolean ok = result.getResponseCode() == BillingClient.BillingResponseCode.OK;
                        run = new ArrayList<>(ok ? waitingForConnection : waitingForFailure);
                        waitingForConnection.clear();
                        waitingForFailure.clear();
                    }
                    for (Runnable r : run) r.run();
                }

                @Override
                public void onBillingServiceDisconnected() {
                    List<Runnable> run;
                    synchronized (RemoveAdsPlugin.this) {
                        connecting = false;
                        run = new ArrayList<>(waitingForFailure);
                        waitingForConnection.clear();
                        waitingForFailure.clear();
                    }
                    for (Runnable r : run) r.run();
                }
            }
        );
    }
}
