package com.metallic.machinedesigner;
import android.app.Activity;import android.content.Intent;import android.content.SharedPreferences;import android.net.Uri;import android.os.Bundle;import android.webkit.*;
import java.io.*;import java.net.*;import java.security.MessageDigest;import org.json.JSONObject;
public class MainActivity extends Activity {
  static final String HOST="app.machinedesigner.local", HOME="https://"+HOST+"/index.html";
  WebView w; SharedPreferences sp;
  File ota(){return new File(getFilesDir(),"web.html");}
  int code(){try{return getPackageManager().getPackageInfo(getPackageName(),0).versionCode;}catch(Exception e){return 1;}}
  @Override public void onCreate(Bundle b){super.onCreate(b);sp=getSharedPreferences("u",0);
    // تحديث الـ APK نفسه بيلغي أي محتوى قديم نازل
    if(sp.getInt("apk",0)!=code()){drop();sp.edit().putInt("apk",code()).commit();}
    // لو آخر تحديث مفتحش سليم مرتين نرجع للنسخة الأصلية
    if(ota().exists()){int n=sp.getInt("boot",0);if(n>=2)drop();else sp.edit().putInt("boot",n+1).commit();}
    w=new WebView(this);setContentView(w);WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setTextZoom(100);
    w.setOverScrollMode(2);w.addJavascriptInterface(new Bridge(),"Native");
    w.setWebViewClient(new WebViewClient(){
      @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
        if("data".equals(r.getUrl().getScheme()))return null;
        try{if(HOST.equals(r.getUrl().getHost())&&"/index.html".equals(r.getUrl().getPath())){InputStream in=ota().exists()?new FileInputStream(ota()):getAssets().open("index.html");return new WebResourceResponse("text/html","utf-8",in);}}catch(IOException e){}
        return new WebResourceResponse("text/plain","utf-8",new ByteArrayInputStream(new byte[0]));}
      public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return !HOST.equals(r.getUrl().getHost());}
    });
    w.loadUrl(HOME);}
  void drop(){ota().delete();sp.edit().putInt("boot",0).commit();}
  @Override protected void onPause(){super.onPause();w.onPause();}
  @Override protected void onResume(){super.onResume();w.onResume();}
  @Override protected void onDestroy(){w.destroy();super.onDestroy();}
  @Override public void onBackPressed(){w.evaluateJavascript("window.__back?window.__back():false",new ValueCallback<String>(){public void onReceiveValue(String v){if(!"true".equals(v))finish();}});}
  void reply(final int id,final boolean ok,final String d){runOnUiThread(new Runnable(){public void run(){if(!isDestroyed())w.evaluateJavascript("window.__native("+id+","+ok+","+JSONObject.quote(d)+")",null);}});}
  byte[] get(String u,int max)throws Exception{URL x=new URL(u);if(!"https".equals(x.getProtocol())||!"raw.githubusercontent.com".equals(x.getHost()))throw new Exception("host");
    HttpURLConnection c=(HttpURLConnection)x.openConnection();c.setInstanceFollowRedirects(false);c.setConnectTimeout(12000);c.setReadTimeout(30000);c.setUseCaches(false);
    try{int r=c.getResponseCode();if(r!=200)throw new Exception("HTTP "+r);InputStream in=c.getInputStream();ByteArrayOutputStream o=new ByteArrayOutputStream();byte[] b=new byte[16384];int n;while((n=in.read(b))>0){o.write(b,0,n);if(o.size()>max)throw new Exception("size");}return o.toByteArray();}finally{c.disconnect();}}
  String msg(Exception e){return e instanceof IOException?"مفيش نت أو GitHub مش بيرد":String.valueOf(e.getMessage());}
  // حفظ ومشاركة الملفات
  byte[] pend;
  @Override protected void onActivityResult(int q,int r,Intent d){super.onActivityResult(q,r,d);if(q!=71)return;final byte[] b=pend;pend=null;if(r!=RESULT_OK||d==null||d.getData()==null||b==null)return;try{OutputStream o=getContentResolver().openOutputStream(d.getData());o.write(b);o.close();android.widget.Toast.makeText(this,"اتحفظ",0).show();}catch(Exception e){android.widget.Toast.makeText(this,"الحفظ منجحش",1).show();}}
  class Bridge{
    @JavascriptInterface public void saveFile(final String n,final String m,final String b64){final byte[] b=android.util.Base64.decode(b64,0);runOnUiThread(new Runnable(){public void run(){try{pend=b;Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT);i.addCategory(Intent.CATEGORY_OPENABLE);i.setType(m);i.putExtra(Intent.EXTRA_TITLE,n);startActivityForResult(i,71);}catch(Exception e){pend=null;android.widget.Toast.makeText(MainActivity.this,"مفيش برنامج ملفات على الموبايل",1).show();}}});}
    @JavascriptInterface public void shareFile(final String n,final String m,final String b64){try{File d=new File(getCacheDir(),"share");d.mkdirs();File[] old=d.listFiles();if(old!=null)for(File f:old)f.delete();String nn=n.replaceAll("[/\\\\]","_");FileOutputStream o=new FileOutputStream(new File(d,nn));o.write(android.util.Base64.decode(b64,0));o.close();final Uri u=new Uri.Builder().scheme("content").authority(getPackageName()+".files").appendPath(nn).build();runOnUiThread(new Runnable(){public void run(){Intent i=new Intent(Intent.ACTION_SEND);i.setType(m);i.putExtra(Intent.EXTRA_STREAM,u);i.setClipData(android.content.ClipData.newRawUri(n,u));i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);startActivity(Intent.createChooser(i,null));}});}catch(Exception e){}}
    @JavascriptInterface public int versionCode(){return code();}
    @JavascriptInterface public void ready(){sp.edit().putInt("boot",0).commit();}
    @JavascriptInterface public void fetchText(final int id,final String u){new Thread(new Runnable(){public void run(){try{reply(id,true,new String(get(u,200000),"UTF-8"));}catch(Exception e){reply(id,false,msg(e));}}}).start();}
    @JavascriptInterface public void applyUpdate(final int id,final String u,final String sha,final int ver){new Thread(new Runnable(){public void run(){try{
      byte[] d=get(u,20000000);StringBuilder h=new StringBuilder();for(byte x:MessageDigest.getInstance("SHA-256").digest(d))h.append(String.format("%02x",x&255));
      if(!h.toString().equalsIgnoreCase(sha))throw new Exception("الملف ناقص أو متغير (sha256)");
      File t=new File(getFilesDir(),"web.tmp");FileOutputStream f=new FileOutputStream(t);f.write(d);f.getFD().sync();f.close();if(!t.renameTo(ota()))throw new Exception("rename");
      sp.edit().putInt("boot",1).commit();runOnUiThread(new Runnable(){public void run(){w.loadUrl(HOME);}});
    }catch(Exception e){reply(id,false,msg(e));}}}).start();}
    @JavascriptInterface public void rollback(){runOnUiThread(new Runnable(){public void run(){drop();w.loadUrl(HOME);}});}
    @JavascriptInterface public void openUrl(final String u){if(!u.startsWith("https://github.com/"))return;runOnUiThread(new Runnable(){public void run(){try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(u)));}catch(Exception e){}}});}
    @JavascriptInterface public void print(final String n){runOnUiThread(new Runnable(){public void run(){try{android.print.PrintManager m=(android.print.PrintManager)getSystemService(PRINT_SERVICE);m.print(n,w.createPrintDocumentAdapter(n),new android.print.PrintAttributes.Builder().setMediaSize(android.print.PrintAttributes.MediaSize.ISO_A4).build());}catch(Exception e){}}});}
    @JavascriptInterface public void share(final String t){runOnUiThread(new Runnable(){public void run(){Intent i=new Intent(Intent.ACTION_SEND);i.setType("text/plain");i.putExtra(Intent.EXTRA_TEXT,t.length()>90000?t.substring(0,90000):t);startActivity(Intent.createChooser(i,null));}});}
  }
}
