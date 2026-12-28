package fr.manaen46.vu2341;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
/** Affiche le jeu, qui est entièrement dans l'appli. Aucune permission, aucun accès à Internet. */
public class Principal extends Activity {
  private WebView vue;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    vue = new WebView(this);
    vue.setBackgroundColor(0xff12343b);
    vue.getSettings().setJavaScriptEnabled(true);
    vue.getSettings().setDomStorageEnabled(true);
    vue.getSettings().setTextZoom(100);
    setContentView(vue);
    vue.loadUrl("file:///android_asset/index.html");
  }
  @Override public void onBackPressed() {
    vue.evaluateJavascript("window.retourArriere ? retourArriere() : false", r -> { if (!"true".equals(r)) finish(); });
  }
  @Override protected void onPause() { super.onPause(); vue.onPause(); }
  @Override protected void onResume() { super.onResume(); vue.onResume(); }
}
