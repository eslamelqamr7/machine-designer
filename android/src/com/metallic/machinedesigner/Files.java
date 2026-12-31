package com.metallic.machinedesigner;
import android.content.*;import android.database.*;import android.net.Uri;import android.os.ParcelFileDescriptor;import java.io.*;
public class Files extends ContentProvider{
  File f(Uri u)throws FileNotFoundException{String n=u.getLastPathSegment();File d=new File(getContext().getCacheDir(),"share");File x=new File(d,n==null?"":n);try{if(!x.getCanonicalPath().startsWith(d.getCanonicalPath()+File.separator)||!x.isFile())throw new FileNotFoundException();}catch(IOException e){throw new FileNotFoundException();}return x;}
  @Override public boolean onCreate(){return true;}
  @Override public ParcelFileDescriptor openFile(Uri u,String m)throws FileNotFoundException{return ParcelFileDescriptor.open(f(u),ParcelFileDescriptor.MODE_READ_ONLY);}
  @Override public Cursor query(Uri u,String[] p,String s,String[] a,String o){try{File x=f(u);if(p==null)p=new String[]{"_display_name","_size"};MatrixCursor c=new MatrixCursor(p);Object[] r=new Object[p.length];for(int i=0;i<p.length;i++)r[i]="_display_name".equals(p[i])?(Object)x.getName():"_size".equals(p[i])?(Object)Long.valueOf(x.length()):null;c.addRow(r);return c;}catch(FileNotFoundException e){return null;}}
  @Override public String getType(Uri u){String n=u.getLastPathSegment();return n!=null&&n.endsWith(".zip")?"application/zip":"application/octet-stream";}
  @Override public Uri insert(Uri u,ContentValues v){return null;}
  @Override public int delete(Uri u,String s,String[] a){return 0;}
  @Override public int update(Uri u,ContentValues v,String s,String[] a){return 0;}
}
