import fs from 'fs';
import path from 'path';

const androidMain = path.join('android', 'app', 'src', 'main');
const pkgPath = path.join('com', 'lichviet', 'vannien');
const javaDir = path.join(androidMain, 'java', pkgPath);
const layoutDir = path.join(androidMain, 'res', 'layout');
const xmlDir = path.join(androidMain, 'res', 'xml');
const drawableDir = path.join(androidMain, 'res', 'drawable');
const valuesDir = path.join(androidMain, 'res', 'values');

for (const d of [javaDir, layoutDir, xmlDir, drawableDir, valuesDir]) {
  fs.mkdirSync(d, { recursive: true });
}

// 1. Drawables cho khung Widget Lịch Việt truyền thống
const widgetBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FFFFFF" />
    <corners android:radius="20dp" />
    <stroke android:width="1.5dp" android:color="#E5E0D8" />
</shape>
`;

const widgetHeaderBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#B91C1C"
        android:endColor="#881337"
        android:angle="0" />
    <corners
        android:topLeftRadius="19dp"
        android:topRightRadius="19dp"
        android:bottomLeftRadius="0dp"
        android:bottomRightRadius="0dp" />
</shape>
`;

const widgetLunarBadgeXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FEF2F2" />
    <corners android:radius="10dp" />
    <stroke android:width="1dp" android:color="#FECACA" />
</shape>
`;

fs.writeFileSync(path.join(drawableDir, 'widget_lich_bg.xml'), widgetBgXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_lich_header_bg.xml'), widgetHeaderBgXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_lunar_badge.xml'), widgetLunarBadgeXml, 'utf8');

// 2. Layout XML cho Home Screen Widget (hiển thị cả Dương lịch & Âm lịch rõ nét)
const widgetLayoutXml = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:background="@drawable/widget_lich_bg">

    <!-- Thanh tiêu đề đỏ: Tháng Dương & Thứ -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:background="@drawable/widget_lich_header_bg"
        android:orientation="horizontal"
        android:gravity="center_vertical"
        android:paddingLeft="12dp"
        android:paddingRight="12dp"
        android:paddingTop="6dp"
        android:paddingBottom="6dp">

        <TextView
            android:id="@+id/tv_solar_month_year"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_weight="1"
            android:text="THÁNG 12 • 2026"
            android:textColor="#FFFFFF"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1"
            android:ellipsize="end" />

        <TextView
            android:id="@+id/tv_weekday"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="THỨ HAI"
            android:textColor="#FDE047"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1" />
    </LinearLayout>

    <!-- Phần thân chính: Số ngày Dương lịch lớn + Khối Âm lịch -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="0dp"
        android:layout_weight="1"
        android:orientation="horizontal"
        android:gravity="center_vertical"
        android:paddingLeft="12dp"
        android:paddingRight="12dp"
        android:paddingTop="6dp"
        android:paddingBottom="6dp">

        <!-- Ngày Dương lịch -->
        <LinearLayout
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_weight="0.95"
            android:orientation="vertical"
            android:gravity="center">

            <TextView
                android:id="@+id/tv_solar_day"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="14"
                android:textColor="#B91C1C"
                android:textSize="40sp"
                android:textStyle="bold"
                android:includeFontPadding="false" />

            <TextView
                android:id="@+id/tv_day_status"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginTop="2dp"
                android:text="Hoàng Đạo"
                android:textColor="#15803D"
                android:textSize="10sp"
                android:textStyle="bold"
                android:maxLines="1" />
        </LinearLayout>

        <!-- Khối Âm lịch & Can Chi -->
        <LinearLayout
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_weight="1.25"
            android:orientation="vertical"
            android:background="@drawable/widget_lunar_badge"
            android:paddingLeft="9dp"
            android:paddingRight="9dp"
            android:paddingTop="6dp"
            android:paddingBottom="6dp">

            <TextView
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="ÂM LỊCH"
                android:textColor="#991B1B"
                android:textSize="9sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tv_lunar_day_month"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginTop="1dp"
                android:text="06 / 11 ÂL"
                android:textColor="#B91C1C"
                android:textSize="16sp"
                android:textStyle="bold"
                android:maxLines="1" />

            <TextView
                android:id="@+id/tv_lunar_year_canchi"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginTop="1dp"
                android:text="Năm Bính Ngọ"
                android:textColor="#334155"
                android:textSize="10.5sp"
                android:textStyle="bold"
                android:maxLines="1"
                android:ellipsize="end" />

            <TextView
                android:id="@+id/tv_lunar_day_canchi"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Ngày Giáp Tý"
                android:textColor="#64748B"
                android:textSize="10sp"
                android:maxLines="1"
                android:ellipsize="end" />
        </LinearLayout>
    </LinearLayout>
</LinearLayout>
`;

fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget.xml'), widgetLayoutXml, 'utf8');

// 3. AppWidgetProviderInfo XML
const widgetInfoXml = `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="180dp"
    android:minHeight="90dp"
    android:targetCellWidth="3"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/lich_viet_widget"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen"
    android:description="@string/widget_description" />
`;

fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_info.xml'), widgetInfoXml, 'utf8');

// Thêm chuỗi mô tả widget vào strings.xml
const stringsXmlPath = path.join(valuesDir, 'strings.xml');
let stringsXml = fs.readFileSync(stringsXmlPath, 'utf8');
if (!stringsXml.includes('widget_description')) {
  stringsXml = stringsXml.replace(
    '</resources>',
    '    <string name="widget_description">Lịch Việt Vạn Niên — Hiển thị ngày Dương lịch và Âm lịch tự động cập nhật mỗi ngày</string>\n</resources>'
  );
  fs.writeFileSync(stringsXmlPath, stringsXml, 'utf8');
}

// 4. Thuật toán Lịch Âm Việt Nam (UTC+7) & Can Chi viết bằng Java thuần trong Android
const lunarCalcJava = `package com.lichviet.vannien;

import java.util.Calendar;
import java.util.TimeZone;

public class VietnameseLunarCalc {
    private static final String[] CAN = {"Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"};
    private static final String[] CHI = {"Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"};
    private static final String[] DOW_NAMES = {"CHỦ NHẬT", "THỨ HAI", "THỨ BA", "THỨ TƯ", "THỨ NĂM", "THỨ SÁU", "THỨ BẢY"};

    private static final int[][] HOANG_DAO_BY_MONTH = {
        {},
        {0, 1, 4, 5, 7, 10}, // Tháng 1
        {2, 3, 6, 7, 9, 0},  // Tháng 2
        {4, 5, 8, 9, 11, 2}, // Tháng 3
        {6, 7, 10, 11, 1, 4},// Tháng 4
        {8, 9, 0, 1, 3, 6},  // Tháng 5
        {10, 11, 2, 3, 5, 8},// Tháng 6
        {0, 1, 4, 5, 7, 10}, // Tháng 7
        {2, 3, 6, 7, 9, 0},  // Tháng 8
        {4, 5, 8, 9, 11, 2}, // Tháng 9
        {6, 7, 10, 11, 1, 4},// Tháng 10
        {8, 9, 0, 1, 3, 6},  // Tháng 11
        {10, 11, 2, 3, 5, 8} // Tháng 12
    };

    public static class DayInfo {
        public int solarDay;
        public int solarMonth;
        public int solarYear;
        public String weekdayName;
        public boolean isSunday;
        public int lunarDay;
        public int lunarMonth;
        public int lunarYear;
        public boolean isLeap;
        public String yearCanChi;
        public String dayCanChi;
        public boolean isHoangDao;
    }

    private static int jdFromDate(int dd, int mm, int yy) {
        int a = (14 - mm) / 12;
        int y = yy + 4800 - a;
        int m = mm + 12 * a - 3;
        int jd = dd + (153 * m + 2) / 5 + 365 * y + y / 4 - y / 100 + y / 400 - 32045;
        if (jd < 2299161) {
            jd = dd + (153 * m + 2) / 5 + 365 * y + y / 4 - 32083;
        }
        return jd;
    }

    private static int getNewMoonDay(int k, double timeZone) {
        double T = k / 1236.85;
        double T2 = T * T;
        double T3 = T2 * T;
        double dr = Math.PI / 180.0;
        double Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
        Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
        double M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
        double Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
        double F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
        double C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
        C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
        C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
        C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
        C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
        C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
        C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
        double deltat;
        if (T < -11) {
            deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
        } else {
            deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
        }
        double JdNew = Jd1 + C1 - deltat;
        return (int) Math.floor(JdNew + 0.5 + timeZone / 24.0);
    }

    private static int getSunLongitude(int jdn, double timeZone) {
        double T = (jdn - 2451545.5 - timeZone / 24.0) / 36525.0;
        double T2 = T * T;
        double dr = Math.PI / 180.0;
        double M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
        double L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
        double DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
        DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
        double L = (L0 + DL) * dr;
        L = L - Math.PI * 2.0 * Math.floor(L / (Math.PI * 2.0));
        return (int) Math.floor(L / Math.PI * 6.0);
    }

    private static int getLunarMonth11(int yy, double timeZone) {
        double off = jdFromDate(31, 12, yy) - 2415021.0;
        int k = (int) Math.floor(off / 29.530588853);
        int nm = getNewMoonDay(k, timeZone);
        int sunLong = getSunLongitude(nm, timeZone);
        if (sunLong >= 9) {
            nm = getNewMoonDay(k - 1, timeZone);
        }
        return nm;
    }

    private static int getLeapMonthOffset(int a11, double timeZone) {
        int k = (int) Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
        int last = 0;
        int i = 1;
        int arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        do {
            last = arc;
            i++;
            arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        } while (arc != last && i < 14);
        return i - 1;
    }

    public static DayInfo getTodayVietnam() {
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Ho_Chi_Minh"));
        int dd = cal.get(Calendar.DAY_OF_MONTH);
        int mm = cal.get(Calendar.MONTH) + 1;
        int yy = cal.get(Calendar.YEAR);
        int dow = cal.get(Calendar.DAY_OF_WEEK); // 1=Sun ... 7=Sat

        double timeZone = 7.0;
        int dayNumber = jdFromDate(dd, mm, yy);
        int k = (int) Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
        int monthStart = getNewMoonDay(k + 1, timeZone);
        if (monthStart > dayNumber) {
            monthStart = getNewMoonDay(k, timeZone);
        }
        int a11 = getLunarMonth11(yy, timeZone);
        int b11 = a11;
        int lunarYear;
        if (a11 >= monthStart) {
            lunarYear = yy;
            a11 = getLunarMonth11(yy - 1, timeZone);
        } else {
            lunarYear = yy + 1;
            b11 = getLunarMonth11(yy + 1, timeZone);
        }
        int lunarDay = dayNumber - monthStart + 1;
        int diff = (monthStart - a11) / 29;
        boolean lunarLeap = false;
        int lunarMonth = diff + 11;
        if (b11 - a11 > 365) {
            int leapMonthDiff = getLeapMonthOffset(a11, timeZone);
            if (diff >= leapMonthDiff) {
                lunarMonth = diff + 10;
                if (diff == leapMonthDiff) {
                    lunarLeap = true;
                }
            }
        }
        if (lunarMonth > 12) lunarMonth -= 12;
        if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;

        int yearCanIdx = (lunarYear + 6) % 10;
        int yearChiIdx = (lunarYear + 8) % 12;
        int dayCanIdx = (dayNumber + 9) % 10;
        int dayChiIdx = (dayNumber + 1) % 12;

        boolean hd = false;
        if (lunarMonth >= 1 && lunarMonth <= 12) {
            for (int c : HOANG_DAO_BY_MONTH[lunarMonth]) {
                if (c == dayChiIdx) {
                    hd = true;
                    break;
                }
            }
        }

        DayInfo info = new DayInfo();
        info.solarDay = dd;
        info.solarMonth = mm;
        info.solarYear = yy;
        info.weekdayName = DOW_NAMES[dow - 1];
        info.isSunday = (dow == Calendar.SUNDAY);
        info.lunarDay = lunarDay;
        info.lunarMonth = lunarMonth;
        info.lunarYear = lunarYear;
        info.isLeap = lunarLeap;
        info.yearCanChi = "Năm " + CAN[yearCanIdx] + " " + CHI[yearChiIdx];
        info.dayCanChi = "Ngày " + CAN[dayCanIdx] + " " + CHI[dayChiIdx];
        info.isHoangDao = hd;
        return info;
    }
}
`;

fs.writeFileSync(path.join(javaDir, 'VietnameseLunarCalc.java'), lunarCalcJava, 'utf8');

// 5. LichVietWidgetProvider.java — tự động cập nhật đúng 00:00 mỗi đêm, khi đổi ngày/múi giờ, khi mở khóa & bấm mở app
const widgetProviderJava = `package com.lichviet.vannien;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.widget.RemoteViews;

import java.util.Calendar;
import java.util.Locale;
import java.util.TimeZone;

public class LichVietWidgetProvider extends AppWidgetProvider {
    public static final String ACTION_MIDNIGHT_UPDATE = "com.lichviet.vannien.ACTION_MIDNIGHT_UPDATE";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
        scheduleMidnightAlarm(context);
    }

    @Override
    public void onEnabled(Context context) {
        super.onEnabled(context);
        scheduleMidnightAlarm(context);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        String action = intent != null ? intent.getAction() : null;
        if (ACTION_MIDNIGHT_UPDATE.equals(action)
                || Intent.ACTION_DATE_CHANGED.equals(action)
                || Intent.ACTION_TIME_CHANGED.equals(action)
                || Intent.ACTION_TIMEZONE_CHANGED.equals(action)
                || Intent.ACTION_BOOT_COMPLETED.equals(action)
                || Intent.ACTION_USER_PRESENT.equals(action)) {
            refreshAllWidgets(context);
            scheduleMidnightAlarm(context);
        }
    }

    public static void refreshAllWidgets(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        ComponentName component = new ComponentName(context, LichVietWidgetProvider.class);
        int[] ids = manager.getAppWidgetIds(component);
        if (ids != null && ids.length > 0) {
            for (int id : ids) {
                updateAppWidget(context, manager, id);
            }
        }
    }

    public static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        VietnameseLunarCalc.DayInfo info = VietnameseLunarCalc.getTodayVietnam();
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.lich_viet_widget);

        views.setTextViewText(
            R.id.tv_solar_month_year,
            String.format(Locale.US, "THÁNG %02d • %d", info.solarMonth, info.solarYear)
        );
        views.setTextViewText(R.id.tv_weekday, info.weekdayName);
        views.setTextViewText(R.id.tv_solar_day, String.format(Locale.US, "%02d", info.solarDay));
        views.setTextColor(R.id.tv_solar_day, info.isSunday ? Color.parseColor("#DC2626") : Color.parseColor("#B91C1C"));

        if (info.isHoangDao) {
            views.setTextViewText(R.id.tv_day_status, "✨ Hoàng Đạo");
            views.setTextColor(R.id.tv_day_status, Color.parseColor("#15803D"));
        } else {
            views.setTextViewText(R.id.tv_day_status, "Ngày Hắc Đạo");
            views.setTextColor(R.id.tv_day_status, Color.parseColor("#64748B"));
        }

        String leapSuffix = info.isLeap ? "N" : "";
        views.setTextViewText(
            R.id.tv_lunar_day_month,
            String.format(Locale.US, "%02d / %02d%s ÂL", info.lunarDay, info.lunarMonth, leapSuffix)
        );
        views.setTextViewText(R.id.tv_lunar_year_canchi, info.yearCanChi);
        views.setTextViewText(R.id.tv_lunar_day_canchi, info.dayCanChi);

        // Chạm vào Widget để mở thẳng ứng dụng Lịch Việt
        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getActivity(context, 0, launchIntent, flags);
        views.setOnClickPendingIntent(R.id.widget_root, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    public static void scheduleMidnightAlarm(Context context) {
        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) return;

        Intent intent = new Intent(context, LichVietWidgetProvider.class);
        intent.setAction(ACTION_MIDNIGHT_UPDATE);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getBroadcast(context, 1001, intent, flags);

        Calendar nextMidnight = Calendar.getInstance(TimeZone.getTimeZone("Asia/Ho_Chi_Minh"));
        nextMidnight.add(Calendar.DAY_OF_YEAR, 1);
        nextMidnight.set(Calendar.HOUR_OF_DAY, 0);
        nextMidnight.set(Calendar.MINUTE, 0);
        nextMidnight.set(Calendar.SECOND, 3);
        nextMidnight.set(Calendar.MILLISECOND, 0);

        long triggerAt = nextMidnight.getTimeInMillis();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent);
            } else {
                alarmManager.set(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent);
            }
        } catch (Exception ignored) {}
    }
}
`;

fs.writeFileSync(path.join(javaDir, 'LichVietWidgetProvider.java'), widgetProviderJava, 'utf8');

// 6. Đăng ký Widget Receiver vào AndroidManifest.xml
const manifestPath = path.join(androidMain, 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');

if (!manifest.includes('RECEIVE_BOOT_COMPLETED')) {
  manifest = manifest.replace(
    '<application',
    '    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />\n\n    <application'
  );
}

const receiverXml = `
        <receiver
            android:name=".LichVietWidgetProvider"
            android:exported="true"
            android:label="Lịch Việt (Dương &amp; Âm Lịch)">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
                <action android:name="com.lichviet.vannien.ACTION_MIDNIGHT_UPDATE" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.USER_PRESENT" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/lich_viet_widget_info" />
        </receiver>
`;

if (!manifest.includes('LichVietWidgetProvider')) {
  manifest = manifest.replace('</application>', receiverXml + '\n    </application>');
}

fs.writeFileSync(manifestPath, manifest, 'utf8');
const mainActPath = path.join(javaDir, 'MainActivity.java');
if (fs.existsSync(mainActPath)) {
  let mainAct = fs.readFileSync(mainActPath, 'utf8');
  if (!mainAct.includes('refreshAllWidgets')) {
    mainAct = mainAct.replace(
      'public class MainActivity extends BridgeActivity {}',
      `public class MainActivity extends BridgeActivity {
    @Override
    public void onResume() {
        super.onResume();
        LichVietWidgetProvider.refreshAllWidgets(this);
    }
}`
    );
    fs.writeFileSync(mainActPath, mainAct, 'utf8');
  }
}
console.log('✅ Đã tích hợp thành công Android Home Screen Widget (Dương lịch + Âm lịch)!');
