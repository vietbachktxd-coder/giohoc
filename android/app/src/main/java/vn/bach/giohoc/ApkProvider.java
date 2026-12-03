package vn.bach.giohoc;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

/** Chia sẻ file APK bản cập nhật cho trình cài đặt của Android (thay FileProvider, không cần thư viện). */
public class ApkProvider extends ContentProvider {
    static final String AUTH = "vn.bach.giohoc.apk";
    static File file(android.content.Context c) { File d = new File(c.getCacheDir(), "upd"); d.mkdirs(); return new File(d, "GioHoc.apk"); }
    static Uri uri() { return Uri.parse("content://" + AUTH + "/GioHoc.apk"); }
    @Override public boolean onCreate() { return true; }
    @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException {
        return ParcelFileDescriptor.open(file(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public String getType(Uri u) { return "application/vnd.android.package-archive"; }
    @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
        MatrixCursor c = new MatrixCursor(new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE});
        c.addRow(new Object[]{"GioHoc.apk", file(getContext()).length()}); return c;
    }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
