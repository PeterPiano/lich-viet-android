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

// =========================================================================
// 1. DRAWABLES CHO TỔNG CỘNG 5 STYLE WIDGET ĐỂ NGƯỜI DÙNG CHỌN TRÊN ANDROID
// =========================================================================

// Style 1 (Có sẵn từ v5): Kính tối bán trong suốt + Danh ngôn & Can Chi
const widgetGlassBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#6E141820" />
    <corners android:radius="18dp" />
    <stroke android:width="1dp" android:color="#2EFFFFFF" />
</shape>
`;

const widgetDividerXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#33FFFFFF" />
</shape>
`;

// Style 2: Blốc Lịch Truyền Thống (Tờ lịch đỏ vàng cổ điển, kem ngà sang trọng)
const blocTradBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#FFFDF9"
        android:endColor="#FDF3E7"
        android:angle="135" />
    <corners android:radius="20dp" />
    <stroke android:width="1.5dp" android:color="#D97706" />
</shape>
`;

const blocTradHeaderXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#C81E1E"
        android:endColor="#881337"
        android:angle="0" />
    <corners
        android:topLeftRadius="18dp"
        android:topRightRadius="18dp"
        android:bottomLeftRadius="0dp"
        android:bottomRightRadius="0dp" />
</shape>
`;

const blocTradFooterXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FEF2F2" />
    <corners
        android:topLeftRadius="0dp"
        android:topRightRadius="0dp"
        android:bottomLeftRadius="18dp"
        android:bottomRightRadius="18dp" />
</shape>
`;

// Style 3: Kính Sáng Thanh Lịch (Light Frosted Glass — nền trắng sương mờ, chữ đậm sắc nét)
const lightFrostedBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#D9FFFFFF"
        android:endColor="#C8F1F5F9"
        android:angle="135" />
    <corners android:radius="22dp" />
    <stroke android:width="1dp" android:color="#80FFFFFF" />
</shape>
`;

const lightPillLunarXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FEE2E2" />
    <corners android:radius="99dp" />
</shape>
`;

// Style 4: Sơn Mài Đỏ Vàng Tết & Lễ Hội (Imperial Red & Gold Lacquer)
const imperialRedBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#991B1B"
        android:centerColor="#7F1D1D"
        android:endColor="#450A0A"
        android:angle="135" />
    <corners android:radius="22dp" />
    <stroke android:width="1.5dp" android:color="#FBBF24" />
</shape>
`;

const imperialGoldBadgeXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#26FACC15" />
    <corners android:radius="12dp" />
    <stroke android:width="1dp" android:color="#66FACC15" />
</shape>
`;

// Style 5: Tối Giản Trong Suốt Hoàn Toàn (Pure Transparent Minimalist — không khung nền, chỉ chữ nổi đổ bóng)
const pureTransparentBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#00000000" />
</shape>
`;

fs.writeFileSync(path.join(drawableDir, 'widget_glass_bg.xml'), widgetGlassBgXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_v_divider.xml'), widgetDividerXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_bloc_trad_bg.xml'), blocTradBgXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_bloc_trad_header.xml'), blocTradHeaderXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_bloc_trad_footer.xml'), blocTradFooterXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_light_frosted_bg.xml'), lightFrostedBgXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_light_pill_lunar.xml'), lightPillLunarXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_imperial_red_bg.xml'), imperialRedBgXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_imperial_gold_badge.xml'), imperialGoldBadgeXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_pure_transparent_bg.xml'), pureTransparentBgXml, 'utf8');

// =========================================================================
// 2. LAYOUT XML CHO 5 KIỂU WIDGET
// =========================================================================

// STYLE 1: Kính Tối Trong Suốt + Danh Ngôn (Mẫu gốc v5)
const layoutStyle1Glass = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="horizontal"
    android:gravity="center_vertical"
    android:background="@drawable/widget_glass_bg"
    android:paddingLeft="12dp"
    android:paddingRight="12dp"
    android:paddingTop="8dp"
    android:paddingBottom="8dp">

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:minWidth="86dp"
        android:orientation="vertical"
        android:gravity="center_horizontal"
        android:paddingRight="10dp">

        <TextView
            android:id="@+id/tv_weekday"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="THỨ TƯ"
            android:textColor="#4ADE80"
            android:textSize="13sp"
            android:textStyle="bold"
            android:shadowColor="#B3000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="2"
            android:maxLines="1" />

        <TextView
            android:id="@+id/tv_solar_day_month"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="1dp"
            android:text="16 - 12"
            android:textColor="#FFFFFF"
            android:textSize="19sp"
            android:textStyle="bold"
            android:shadowColor="#B3000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="3"
            android:includeFontPadding="false"
            android:maxLines="1" />

        <TextView
            android:id="@+id/tv_lunar_day_month"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="2dp"
            android:text="8 - 11"
            android:textColor="#FDE047"
            android:textSize="15.5sp"
            android:textStyle="bold"
            android:shadowColor="#B3000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="2"
            android:includeFontPadding="false"
            android:maxLines="1" />

        <TextView
            android:id="@+id/tv_solar_year"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="2dp"
            android:text="2026"
            android:textColor="#4ADE80"
            android:textSize="13.5sp"
            android:textStyle="bold"
            android:shadowColor="#B3000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="2"
            android:includeFontPadding="false"
            android:maxLines="1" />
    </LinearLayout>

    <LinearLayout
        android:layout_width="1dp"
        android:layout_height="match_parent"
        android:layout_marginTop="4dp"
        android:layout_marginBottom="4dp"
        android:background="@drawable/widget_v_divider" />

    <LinearLayout
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:orientation="vertical"
        android:paddingLeft="11dp">

        <TextView
            android:id="@+id/tv_daily_quote"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="“Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây.”"
            android:textColor="#FFFFFF"
            android:textSize="12sp"
            android:textStyle="italic"
            android:lineSpacingMultiplier="1.15"
            android:shadowColor="#CC000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="3"
            android:maxLines="3"
            android:ellipsize="end" />

        <TextView
            android:id="@+id/tv_main_highlight"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="5dp"
            android:gravity="center_horizontal"
            android:text="NGÀY HOÀNG ĐẠO (TỐT)"
            android:textColor="#FACC15"
            android:textSize="11.5sp"
            android:textStyle="bold"
            android:shadowColor="#CC000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="3"
            android:maxLines="1"
            android:ellipsize="end" />

        <TextView
            android:id="@+id/tv_canchi_detail"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="2dp"
            android:gravity="center_horizontal"
            android:text="Ngày Giáp Tý • Tháng Canh Tý • Năm Bính Ngọ"
            android:textColor="#F8FAFC"
            android:textSize="11sp"
            android:shadowColor="#CC000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="3"
            android:maxLines="1"
            android:ellipsize="end" />
    </LinearLayout>
</LinearLayout>
`;

// STYLE 2: Tờ Lịch Blốc Truyền Thống (2x2 gọn gàng — Tờ lịch treo tường đỏ kem)
const layoutStyle2Bloc = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:background="@drawable/widget_bloc_trad_bg">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:background="@drawable/widget_bloc_trad_header"
        android:gravity="center"
        android:paddingTop="6dp"
        android:paddingBottom="6dp"
        android:paddingLeft="8dp"
        android:paddingRight="8dp">

        <TextView
            android:id="@+id/tv_bloc_month_year"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="THÁNG 12 • 2026"
            android:textColor="#FDE047"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1" />
    </LinearLayout>

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="0dp"
        android:layout_weight="1"
        android:orientation="vertical"
        android:gravity="center"
        android:paddingLeft="8dp"
        android:paddingRight="8dp">

        <TextView
            android:id="@+id/tv_bloc_solar_day"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="16"
            android:textColor="#B91C1C"
            android:textSize="44sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:maxLines="1" />

        <TextView
            android:id="@+id/tv_bloc_weekday"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="2dp"
            android:text="THỨ TƯ"
            android:textColor="#1E293B"
            android:textSize="12sp"
            android:textStyle="bold"
            android:maxLines="1" />
    </LinearLayout>

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:background="@drawable/widget_bloc_trad_footer"
        android:orientation="vertical"
        android:gravity="center"
        android:paddingTop="5dp"
        android:paddingBottom="6dp"
        android:paddingLeft="8dp"
        android:paddingRight="8dp">

        <TextView
            android:id="@+id/tv_bloc_lunar"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="08/11 ÂL • Giáp Tý"
            android:textColor="#991B1B"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1"
            android:ellipsize="end" />
    </LinearLayout>
</LinearLayout>
`;

// STYLE 3: Kính Sáng Thanh Lịch + Đồng Hồ (Light Frosted Glass — hiện đại kiểu One UI / iOS)
const layoutStyle3LightGlass = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="horizontal"
    android:gravity="center_vertical"
    android:background="@drawable/widget_light_frosted_bg"
    android:paddingLeft="14dp"
    android:paddingRight="14dp"
    android:paddingTop="10dp"
    android:paddingBottom="10dp">

    <!-- Cột trái: Giờ trực tiếp + Ngày Dương -->
    <LinearLayout
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1.15"
        android:orientation="vertical">

        <TextClock
            android:id="@+id/tc_light_clock"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:format24Hour="HH:mm"
            android:format12Hour="hh:mm"
            android:timeZone="Asia/Ho_Chi_Minh"
            android:text="04:17"
            android:textColor="#0F172A"
            android:textSize="32sp"
            android:textStyle="bold"
            android:includeFontPadding="false" />

        <TextView
            android:id="@+id/tv_light_solar"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="4dp"
            android:text="Thứ Tư, 16/12/2026"
            android:textColor="#334155"
            android:textSize="12.5sp"
            android:textStyle="bold"
            android:maxLines="1"
            android:ellipsize="end" />
    </LinearLayout>

    <!-- Cột phải: Viên thuốc Âm lịch + Can Chi -->
    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:gravity="end">

        <TextView
            android:id="@+id/tv_light_lunar_pill"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:background="@drawable/widget_light_pill_lunar"
            android:paddingLeft="10dp"
            android:paddingRight="10dp"
            android:paddingTop="4dp"
            android:paddingBottom="4dp"
            android:text="🌙 08/11 Âm lịch"
            android:textColor="#B91C1C"
            android:textSize="12sp"
            android:textStyle="bold"
            android:maxLines="1" />

        <TextView
            android:id="@+id/tv_light_canchi"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="5dp"
            android:text="Giáp Tý • Bính Ngọ"
            android:textColor="#475569"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1" />

        <TextView
            android:id="@+id/tv_light_status"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="2dp"
            android:text="✨ Ngày Hoàng Đạo"
            android:textColor="#15803D"
            android:textSize="10.5sp"
            android:textStyle="bold"
            android:maxLines="1" />
    </LinearLayout>
</LinearLayout>
`;

// STYLE 4: Sơn Mài Đỏ Vàng Tết & Lễ Hội (Imperial Red & Gold)
const layoutStyle4Imperial = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="horizontal"
    android:gravity="center_vertical"
    android:background="@drawable/widget_imperial_red_bg"
    android:paddingLeft="14dp"
    android:paddingRight="14dp"
    android:paddingTop="10dp"
    android:paddingBottom="10dp">

    <!-- Cột trái: Số ngày vàng kim nổi bật -->
    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:minWidth="84dp"
        android:orientation="vertical"
        android:gravity="center"
        android:paddingRight="12dp">

        <TextView
            android:id="@+id/tv_imp_month"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="THÁNG 12"
            android:textColor="#FDE047"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1" />

        <TextView
            android:id="@+id/tv_imp_day"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="16"
            android:textColor="#FACC15"
            android:textSize="42sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#80000000"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="4" />

        <TextView
            android:id="@+id/tv_imp_weekday"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="THỨ TƯ"
            android:textColor="#FFFBEB"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1" />
    </LinearLayout>

    <!-- Khung viền vàng bên phải: Âm lịch, Can Chi & Ngày Lễ -->
    <LinearLayout
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:orientation="vertical"
        android:background="@drawable/widget_imperial_gold_badge"
        android:paddingLeft="11dp"
        android:paddingRight="11dp"
        android:paddingTop="8dp"
        android:paddingBottom="8dp">

        <TextView
            android:id="@+id/tv_imp_lunar"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="🏮 Mùng 08 Tháng 11 ÂL"
            android:textColor="#FDE047"
            android:textSize="13.5sp"
            android:textStyle="bold"
            android:maxLines="1"
            android:ellipsize="end" />

        <TextView
            android:id="@+id/tv_imp_canchi"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="3dp"
            android:text="Ngày Giáp Tý • Năm Bính Ngọ"
            android:textColor="#FEF3C7"
            android:textSize="11.5sp"
            android:maxLines="1"
            android:ellipsize="end" />

        <TextView
            android:id="@+id/tv_imp_event"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="3dp"
            android:text="✨ Ngày Hoàng Đạo (Tốt)"
            android:textColor="#FFFFFF"
            android:textSize="11sp"
            android:textStyle="bold"
            android:maxLines="1"
            android:ellipsize="end" />
    </LinearLayout>
</LinearLayout>
`;

// STYLE 5: Tối Giản Trong Suốt Hoàn Toàn (Pure Transparent — không hộp nền, hòa thẳng vào ảnh nền điện thoại)
const layoutStyle5Minimal = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:gravity="center"
    android:background="@drawable/widget_pure_transparent_bg"
    android:paddingLeft="10dp"
    android:paddingRight="10dp"
    android:paddingTop="6dp"
    android:paddingBottom="6dp">

    <TextClock
        android:id="@+id/tc_min_clock"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:format24Hour="HH:mm"
        android:format12Hour="hh:mm"
        android:timeZone="Asia/Ho_Chi_Minh"
        android:text="04:17"
        android:textColor="#FFFFFF"
        android:textSize="38sp"
        android:textStyle="bold"
        android:includeFontPadding="false"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="2"
        android:shadowRadius="5" />

    <TextView
        android:id="@+id/tv_min_solar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="THỨ TƯ, 16 THÁNG 12, 2026"
        android:textColor="#FFFFFF"
        android:textSize="12.5sp"
        android:textStyle="bold"
        android:letterSpacing="0.04"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="4"
        android:maxLines="1" />

    <TextView
        android:id="@+id/tv_min_lunar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="Âm lịch: 08/11 (Giáp Tý) • Hoàng Đạo"
        android:textColor="#FDE047"
        android:textSize="12sp"
        android:textStyle="bold"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="4"
        android:maxLines="1"
        android:ellipsize="end" />
</LinearLayout>
`;

fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget.xml'), layoutStyle1Glass, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_bloc.xml'), layoutStyle2Bloc, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_light.xml'), layoutStyle3LightGlass, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_imperial.xml'), layoutStyle4Imperial, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_minimal.xml'), layoutStyle5Minimal, 'utf8');

// =========================================================================
// 3. APPWIDGET PROVIDER INFO XML CHO CẢ 5 STYLE
// =========================================================================
const infoStyle1 = `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="260dp"
    android:minHeight="84dp"
    android:targetCellWidth="4"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/lich_viet_widget"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen"
    android:description="@string/widget_desc_1" />
`;

const infoStyle2 = `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="120dp"
    android:minHeight="120dp"
    android:targetCellWidth="2"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/lich_viet_widget_bloc"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen"
    android:description="@string/widget_desc_2" />
`;

const infoStyle3 = `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="250dp"
    android:minHeight="80dp"
    android:targetCellWidth="4"
    android:targetCellHeight="1"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/lich_viet_widget_light"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen"
    android:description="@string/widget_desc_3" />
`;

const infoStyle4 = `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="250dp"
    android:minHeight="84dp"
    android:targetCellWidth="4"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/lich_viet_widget_imperial"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen"
    android:description="@string/widget_desc_4" />
`;

const infoStyle5 = `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="250dp"
    android:minHeight="80dp"
    android:targetCellWidth="4"
    android:targetCellHeight="1"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/lich_viet_widget_minimal"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen"
    android:description="@string/widget_desc_5" />
`;

fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_info.xml'), infoStyle1, 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_bloc_info.xml'), infoStyle2, 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_light_info.xml'), infoStyle3, 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_imperial_info.xml'), infoStyle4, 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_minimal_info.xml'), infoStyle5, 'utf8');

const stringsXmlPath = path.join(valuesDir, 'strings.xml');
let stringsXml = fs.readFileSync(stringsXmlPath, 'utf8');
if (!stringsXml.includes('widget_desc_1')) {
  stringsXml = stringsXml.replace(
    '</resources>',
    `    <string name="widget_desc_1">Kiểu 1: Kính Tối Trong Suốt — Ngày Dương/Âm, Danh ngôn &amp; Can Chi</string>
    <string name="widget_desc_2">Kiểu 2: Lịch Blốc Truyền Thống (2x2) — Tờ lịch đỏ kem nhỏ gọn</string>
    <string name="widget_desc_3">Kiểu 3: Kính Sáng Hiện Đại — Đồng hồ giờ thực tế, Dương &amp; Âm lịch</string>
    <string name="widget_desc_4">Kiểu 4: Sơn Mài Đỏ Vàng Tết — Nổi bật ngày Âm, Lễ Tết &amp; Hoàng Đạo</string>
    <string name="widget_desc_5">Kiểu 5: Tối Giản Trong Suốt Hoàn Toàn — Không khung nền, hòa ảnh nền</string>
</resources>`
  );
  fs.writeFileSync(stringsXmlPath, stringsXml, 'utf8');
}

// =========================================================================
// 4. THUẬT TOÁN LỊCH ÂM VIỆT NAM (UTC+7)
// =========================================================================
const lunarCalcJava = `package com.lichviet.vannien;

import java.util.Calendar;
import java.util.TimeZone;

public class VietnameseLunarCalc {
    private static final String[] CAN = {"Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"};
    private static final String[] CHI = {"Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"};
    private static final String[] DOW_NAMES = {"CHỦ NHẬT", "THỨ HAI", "THỨ BA", "THỨ TƯ", "THỨ NĂM", "THỨ SÁU", "THỨ BẢY"};
    private static final String[] DOW_TITLE = {"Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"};

    private static final int[][] HOANG_DAO_BY_MONTH = {
        {},
        {0, 1, 4, 5, 7, 10},
        {2, 3, 6, 7, 9, 0},
        {4, 5, 8, 9, 11, 2},
        {6, 7, 10, 11, 1, 4},
        {8, 9, 0, 1, 3, 6},
        {10, 11, 2, 3, 5, 8},
        {0, 1, 4, 5, 7, 10},
        {2, 3, 6, 7, 9, 0},
        {4, 5, 8, 9, 11, 2},
        {6, 7, 10, 11, 1, 4},
        {8, 9, 0, 1, 3, 6},
        {10, 11, 2, 3, 5, 8}
    };

    private static final String[] QUOTES_VN = {
        "“Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây.”",
        "“Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.”",
        "“Có công mài sắt, có ngày nên kim.”",
        "“Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng nhau.”",
        "“Đi một ngày đàng, học một sàng khôn.”",
        "“Tốt gỗ hơn tốt nước sơn, xấu người đẹp nết còn hơn đẹp người.”",
        "“Thuận vợ thuận chồng tát biển Đông cũng cạn.”",
        "“Gần mực thì đen, gần đèn thì rạng.”",
        "“Gia hòa vạn sự hưng — Gia đình hòa thuận mọi việc hanh thông.”",
        "“Thương người như thể thương thân.”",
        "“Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.”",
        "“Học ăn, học nói, học gói, học mở.”"
    };

    public static class DayInfo {
        public int solarDay;
        public int solarMonth;
        public int solarYear;
        public String weekdayName;
        public String weekdayTitle;
        public boolean isSunday;
        public int lunarDay;
        public int lunarMonth;
        public int lunarYear;
        public boolean isLeap;
        public String dayCanChiShort;
        public String yearCanChiShort;
        public String highlightLine;
        public String canChiLine;
        public String quote;
        public boolean isHoangDao;
        public boolean isHoliday;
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

    private static String checkVietnamHoliday(int dd, int mm, int ld, int lm, boolean leap) {
        if (dd == 1 && mm == 1) return "TẾT DƯƠNG LỊCH (NGHỈ LỄ)";
        if (dd == 3 && mm == 2) return "KỶ NIỆM THÀNH LẬP ĐẢNG CSVN";
        if (dd == 27 && mm == 2) return "NGÀY THẦY THUỐC VIỆT NAM";
        if (dd == 8 && mm == 3) return "NGÀY QUỐC TẾ PHỤ NỮ 8/3";
        if (dd == 30 && mm == 4) return "GIẢI PHÓNG MIỀN NAM 30/4 (NGHỈ LỄ)";
        if (dd == 1 && mm == 5) return "QUỐC TẾ LAO ĐỘNG 1/5 (NGHỈ LỄ)";
        if (dd == 19 && mm == 5) return "NGÀY SINH CHỦ TỊCH HỒ CHÍ MINH";
        if (dd == 1 && mm == 6) return "NGÀY QUỐC TẾ THIẾU NHI 1/6";
        if (dd == 28 && mm == 6) return "NGÀY GIA ĐÌNH VIỆT NAM";
        if (dd == 27 && mm == 7) return "NGÀY THƯƠNG BINH LIỆT SĨ 27/7";
        if (dd == 2 && mm == 9) return "LỄ QUỐC KHÁNH 2/9 (NGHỈ LỄ)";
        if (dd == 20 && mm == 10) return "NGÀY PHỤ NỮ VIỆT NAM 20/10";
        if (dd == 20 && mm == 11) return "NGÀY NHÀ GIÁO VIỆT NAM 20/11";
        if (dd == 25 && mm == 12) return "LỄ GIÁNG SINH (NOEL)";

        if (!leap) {
            if (lm == 1 && ld == 1) return "MÙNG 1 TẾT NGUYÊN ĐÁN (NGHỈ LỄ)";
            if (lm == 1 && ld == 2) return "MÙNG 2 TẾT NGUYÊN ĐÁN (NGHỈ LỄ)";
            if (lm == 1 && ld == 3) return "MÙNG 3 TẾT NGUYÊN ĐÁN (NGHỈ LỄ)";
            if (lm == 1 && ld == 15) return "RẰM THÁNG GIÊNG (TẾT NGUYÊN TIÊU)";
            if (lm == 3 && ld == 3) return "TẾT HÀN THỰC (3/3 ÂM LỊCH)";
            if (lm == 3 && ld == 10) return "GIỖ TỔ HÙNG VƯƠNG (NGHỈ LỄ)";
            if (lm == 4 && ld == 15) return "ĐẠI LỄ PHẬT ĐẢN (15/4 ÂL)";
            if (lm == 5 && ld == 5) return "TẾT ĐOAN NGỌ (5/5 ÂM LỊCH)";
            if (lm == 7 && ld == 15) return "LỄ VU LAN BÁO HIẾU (15/7 ÂL)";
            if (lm == 8 && ld == 15) return "TẾT TRUNG THU (15/8 ÂM LỊCH)";
            if (lm == 12 && ld == 23) return "LỄ ÔNG CÔNG ÔNG TÁO (23 CHẠP)";
        }
        return null;
    }

    public static DayInfo getTodayVietnam() {
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Ho_Chi_Minh"));
        int dd = cal.get(Calendar.DAY_OF_MONTH);
        int mm = cal.get(Calendar.MONTH) + 1;
        int yy = cal.get(Calendar.YEAR);
        int dow = cal.get(Calendar.DAY_OF_WEEK);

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
        int monthCanIdx = (yearCanIdx * 2 + lunarMonth + 1) % 10;
        int monthChiIdx = (lunarMonth + 1) % 12;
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

        String holidayName = checkVietnamHoliday(dd, mm, lunarDay, lunarMonth, lunarLeap);

        DayInfo info = new DayInfo();
        info.solarDay = dd;
        info.solarMonth = mm;
        info.solarYear = yy;
        info.weekdayName = DOW_NAMES[dow - 1];
        info.weekdayTitle = DOW_TITLE[dow - 1];
        info.isSunday = (dow == Calendar.SUNDAY);
        info.lunarDay = lunarDay;
        info.lunarMonth = lunarMonth;
        info.lunarYear = lunarYear;
        info.isLeap = lunarLeap;
        info.isHoangDao = hd;
        info.isHoliday = (holidayName != null);
        info.dayCanChiShort = CAN[dayCanIdx] + " " + CHI[dayChiIdx];
        info.yearCanChiShort = CAN[yearCanIdx] + " " + CHI[yearChiIdx];
        info.highlightLine = holidayName != null
            ? holidayName
            : (hd ? "NGÀY HOÀNG ĐẠO (TỐT)" : "NGÀY HẮC ĐẠO");
        info.canChiLine = "Ngày " + info.dayCanChiShort
            + " • Tháng " + CAN[monthCanIdx] + " " + CHI[monthChiIdx]
            + " • Năm " + info.yearCanChiShort;
        info.quote = QUOTES_VN[Math.abs(dayNumber) % QUOTES_VN.length];
        return info;
    }
}
`;

fs.writeFileSync(path.join(javaDir, 'VietnameseLunarCalc.java'), lunarCalcJava, 'utf8');

// =========================================================================
// 5. LỚP CƠ SỞ & 5 PROVIDER CHO 5 STYLE WIDGET ĐỘC LẬP
// =========================================================================
const baseProviderJava = `package com.lichviet.vannien;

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

public abstract class BaseLichVietWidgetProvider extends AppWidgetProvider {
    public static final String ACTION_MIDNIGHT_UPDATE = "com.lichviet.vannien.ACTION_MIDNIGHT_UPDATE";

    protected abstract int getStyleIndex();

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        VietnameseLunarCalc.DayInfo info = VietnameseLunarCalc.getTodayVietnam();
        for (int appWidgetId : appWidgetIds) {
            updateWidgetForStyle(context, appWidgetManager, appWidgetId, getStyleIndex(), info);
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
            LichVietWidgetProvider.refreshAllWidgets(context);
            scheduleMidnightAlarm(context);
        }
    }

    public static void updateWidgetForStyle(Context context, AppWidgetManager appWidgetManager, int appWidgetId, int styleIndex, VietnameseLunarCalc.DayInfo info) {
        RemoteViews views;
        String leapSuffix = info.isLeap ? "N" : "";
        String lunarPair = String.format(Locale.US, "%02d/%02d%s", info.lunarDay, info.lunarMonth, leapSuffix);

        if (styleIndex == 2) {
            // STYLE 2: Blốc Lịch Truyền Thống (2x2)
            views = new RemoteViews(context.getPackageName(), R.layout.lich_viet_widget_bloc);
            views.setTextViewText(R.id.tv_bloc_month_year, String.format(Locale.US, "THÁNG %02d • %d", info.solarMonth, info.solarYear));
            views.setTextViewText(R.id.tv_bloc_solar_day, String.format(Locale.US, "%02d", info.solarDay));
            views.setTextColor(R.id.tv_bloc_solar_day, info.isSunday ? Color.parseColor("#DC2626") : Color.parseColor("#B91C1C"));
            views.setTextViewText(R.id.tv_bloc_weekday, info.weekdayName);
            views.setTextViewText(R.id.tv_bloc_lunar, lunarPair + " ÂL • " + info.dayCanChiShort);
        } else if (styleIndex == 3) {
            // STYLE 3: Kính Sáng Hiện Đại + Đồng hồ số
            views = new RemoteViews(context.getPackageName(), R.layout.lich_viet_widget_light);
            views.setTextViewText(
                R.id.tv_light_solar,
                String.format(Locale.US, "%s, %02d/%02d/%d", info.weekdayTitle, info.solarDay, info.solarMonth, info.solarYear)
            );
            views.setTextViewText(R.id.tv_light_lunar_pill, "🌙 " + lunarPair + " Âm lịch");
            views.setTextViewText(R.id.tv_light_canchi, info.dayCanChiShort + " • " + info.yearCanChiShort);
            if (info.isHoliday) {
                views.setTextViewText(R.id.tv_light_status, "🏮 " + info.highlightLine);
                views.setTextColor(R.id.tv_light_status, Color.parseColor("#B91C1C"));
            } else if (info.isHoangDao) {
                views.setTextViewText(R.id.tv_light_status, "✨ Ngày Hoàng Đạo");
                views.setTextColor(R.id.tv_light_status, Color.parseColor("#15803D"));
            } else {
                views.setTextViewText(R.id.tv_light_status, "Ngày Hắc Đạo");
                views.setTextColor(R.id.tv_light_status, Color.parseColor("#64748B"));
            }
        } else if (styleIndex == 4) {
            // STYLE 4: Sơn Mài Đỏ Vàng Tết & Lễ Hội
            views = new RemoteViews(context.getPackageName(), R.layout.lich_viet_widget_imperial);
            views.setTextViewText(R.id.tv_imp_month, String.format(Locale.US, "THÁNG %02d", info.solarMonth));
            views.setTextViewText(R.id.tv_imp_day, String.format(Locale.US, "%02d", info.solarDay));
            views.setTextViewText(R.id.tv_imp_weekday, info.weekdayName);
            views.setTextViewText(
                R.id.tv_imp_lunar,
                String.format(Locale.US, "🏮 %02d Tháng %02d%s ÂL", info.lunarDay, info.lunarMonth, leapSuffix)
            );
            views.setTextViewText(R.id.tv_imp_canchi, "Ngày " + info.dayCanChiShort + " • Năm " + info.yearCanChiShort);
            views.setTextViewText(R.id.tv_imp_event, (info.isHoliday ? "🎊 " : "✨ ") + info.highlightLine);
        } else if (styleIndex == 5) {
            // STYLE 5: Tối Giản Trong Suốt Hoàn Toàn (Không khung nền)
            views = new RemoteViews(context.getPackageName(), R.layout.lich_viet_widget_minimal);
            views.setTextViewText(
                R.id.tv_min_solar,
                String.format(Locale.US, "%s, %02d THÁNG %02d, %d", info.weekdayName, info.solarDay, info.solarMonth, info.solarYear)
            );
            views.setTextViewText(
                R.id.tv_min_lunar,
                "Âm lịch: " + lunarPair + " (" + info.dayCanChiShort + ") • " + (info.isHoliday ? info.highlightLine : (info.isHoangDao ? "Hoàng Đạo" : "Hắc Đạo"))
            );
        } else {
            // STYLE 1: Kính Tối Trong Suốt + Danh ngôn (Giống mẫu)
            views = new RemoteViews(context.getPackageName(), R.layout.lich_viet_widget);
            views.setTextViewText(R.id.tv_weekday, info.weekdayName);
            views.setTextColor(R.id.tv_weekday, info.isSunday ? Color.parseColor("#F87171") : Color.parseColor("#4ADE80"));
            views.setTextViewText(R.id.tv_solar_day_month, String.format(Locale.US, "%d - %d", info.solarDay, info.solarMonth));
            views.setTextViewText(R.id.tv_lunar_day_month, String.format(Locale.US, "%d - %d%s", info.lunarDay, info.lunarMonth, leapSuffix));
            views.setTextViewText(R.id.tv_solar_year, String.valueOf(info.solarYear));
            views.setTextViewText(R.id.tv_daily_quote, info.quote);
            views.setTextViewText(R.id.tv_main_highlight, info.highlightLine);
            views.setTextColor(
                R.id.tv_main_highlight,
                (info.isHoliday || info.isHoangDao) ? Color.parseColor("#FACC15") : Color.parseColor("#FCA5A5")
            );
            views.setTextViewText(R.id.tv_canchi_detail, info.canChiLine);
        }

        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getActivity(context, styleIndex, launchIntent, flags);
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

const provider1Java = `package com.lichviet.vannien;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;

public class LichVietWidgetProvider extends BaseLichVietWidgetProvider {
    @Override
    protected int getStyleIndex() { return 1; }

    public static void refreshAllWidgets(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        VietnameseLunarCalc.DayInfo info = VietnameseLunarCalc.getTodayVietnam();
        Class<?>[] providers = new Class<?>[]{
            LichVietWidgetProvider.class,
            LichVietBlocWidgetProvider.class,
            LichVietLightWidgetProvider.class,
            LichVietImperialWidgetProvider.class,
            LichVietMinimalWidgetProvider.class
        };
        for (int i = 0; i < providers.length; i++) {
            int[] ids = manager.getAppWidgetIds(new ComponentName(context, providers[i]));
            if (ids != null) {
                for (int id : ids) {
                    updateWidgetForStyle(context, manager, id, i + 1, info);
                }
            }
        }
    }
}
`;

const provider2Java = `package com.lichviet.vannien;
public class LichVietBlocWidgetProvider extends BaseLichVietWidgetProvider {
    @Override
    protected int getStyleIndex() { return 2; }
}
`;

const provider3Java = `package com.lichviet.vannien;
public class LichVietLightWidgetProvider extends BaseLichVietWidgetProvider {
    @Override
    protected int getStyleIndex() { return 3; }
}
`;

const provider4Java = `package com.lichviet.vannien;
public class LichVietImperialWidgetProvider extends BaseLichVietWidgetProvider {
    @Override
    protected int getStyleIndex() { return 4; }
}
`;

const provider5Java = `package com.lichviet.vannien;
public class LichVietMinimalWidgetProvider extends BaseLichVietWidgetProvider {
    @Override
    protected int getStyleIndex() { return 5; }
}
`;

fs.writeFileSync(path.join(javaDir, 'BaseLichVietWidgetProvider.java'), baseProviderJava, 'utf8');
fs.writeFileSync(path.join(javaDir, 'LichVietWidgetProvider.java'), provider1Java, 'utf8');
fs.writeFileSync(path.join(javaDir, 'LichVietBlocWidgetProvider.java'), provider2Java, 'utf8');
fs.writeFileSync(path.join(javaDir, 'LichVietLightWidgetProvider.java'), provider3Java, 'utf8');
fs.writeFileSync(path.join(javaDir, 'LichVietImperialWidgetProvider.java'), provider4Java, 'utf8');
fs.writeFileSync(path.join(javaDir, 'LichVietMinimalWidgetProvider.java'), provider5Java, 'utf8');

// =========================================================================
// 6. ĐĂNG KÝ CẢ 5 RECEIVER VÀO ANDROIDMANIFEST.XML
// =========================================================================
const manifestPath = path.join(androidMain, 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');

if (!manifest.includes('RECEIVE_BOOT_COMPLETED')) {
  manifest = manifest.replace(
    '<application',
    '    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />\n\n    <application'
  );
}

const makeReceiverXml = (clsName, label, xmlRes) => `
        <receiver
            android:name=".${clsName}"
            android:exported="true"
            android:label="${label}">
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
                android:resource="@xml/${xmlRes}" />
        </receiver>`;

const allReceiversXml = [
  makeReceiverXml('LichVietWidgetProvider', '1. Lịch Việt • Kính Tối Danh Ngôn (4x2)', 'lich_viet_widget_info'),
  makeReceiverXml('LichVietBlocWidgetProvider', '2. Lịch Việt • Lịch Blốc Truyền Thống (2x2)', 'lich_viet_widget_bloc_info'),
  makeReceiverXml('LichVietLightWidgetProvider', '3. Lịch Việt • Kính Sáng &amp; Đồng Hồ (4x1)', 'lich_viet_widget_light_info'),
  makeReceiverXml('LichVietImperialWidgetProvider', '4. Lịch Việt • Đỏ Vàng Lễ Tết (4x2)', 'lich_viet_widget_imperial_info'),
  makeReceiverXml('LichVietMinimalWidgetProvider', '5. Lịch Việt • Tối Giản Trong Suốt (4x1)', 'lich_viet_widget_minimal_info')
].join('\n');

if (!manifest.includes('LichVietBlocWidgetProvider')) {
  manifest = manifest.replace('</application>', allReceiversXml + '\n    </application>');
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
console.log('✅ Đã tích hợp đầy đủ 5 kiểu Style Widget Lịch Việt!');
