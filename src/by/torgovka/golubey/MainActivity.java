package by.torgovka.golubey;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.graphics.Color;

public class MainActivity extends Activity {
    private WebView wv;
    private String serverUrl = "http://192.168." + "100.14:8090";

    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.parseColor("#cfd8e3"));

        LinearLayout topBar = new LinearLayout(this);
        topBar.setOrientation(LinearLayout.HORIZONTAL);
        topBar.setBackgroundColor(Color.parseColor("#1a497d"));
        topBar.setPadding(8, 6, 8, 6);

        TextView title = new TextView(this);
        title.setText("TORGOVKA GOLUBEY");
        title.setTextColor(Color.parseColor("#ffcc00"));
        title.setTextSize(14);
        title.setPadding(4, 4, 10, 4);
        topBar.addView(title);

        Button btnHome = new Button(this);
        btnHome.setText("Домой");
        btnHome.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { wv.loadUrl(serverUrl); }
        });
        topBar.addView(btnHome);

        Button btnUrl = new Button(this);
        btnUrl.setText("Адрес");
        btnUrl.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) {
                final EditText input = new EditText(MainActivity.this);
                input.setText(serverUrl);
                new AlertDialog.Builder(MainActivity.this)
                    .setTitle("Адрес сервера (Wi-Fi)")
                    .setView(input)
                    .setPositiveButton("Открыть", new DialogInterface.OnClickListener() {
                        public void onClick(DialogInterface d, int w) {
                            serverUrl = input.getText().toString();
                            wv.loadUrl(serverUrl);
                        }
                    })
                    .setNegativeButton("Отмена", null)
                    .show();
            }
        });
        topBar.addView(btnUrl);

        wv = new WebView(this);
        wv.getSettings().setJavaScriptEnabled(true);
        wv.getSettings().setBuiltInZoomControls(true);
        wv.setWebViewClient(new WebViewClient());
        wv.loadUrl(serverUrl);

        root.addView(topBar);
        root.addView(wv, new LinearLayout.LayoutParams(-1, -1));
        setContentView(root);
    }

    public void onBackPressed() {
        if (wv != null && wv.canGoBack()) { wv.goBack(); }
        else { super.onBackPressed(); }
    }
}
