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
// 1. DRAWABLES TRONG SUỐT & HIỆU ỨNG PHÁT SÁNG MỀM CHO CẢ 5 STYLE
// =========================================================================
const pureTransparentBgXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#00000000" />
</shape>
`;

const glowLineGoldXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#00FACC15"
        android:centerColor="#CCFACC15"
        android:endColor="#00FACC15"
        android:angle="0" />
    <corners android:radius="99dp" />
</shape>
`;

const glowLineCyanXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#0038BDF8"
        android:centerColor="#CC38BDF8"
        android:endColor="#0038BDF8"
        android:angle="0" />
    <corners android:radius="99dp" />
</shape>
`;

const vGlowDividerXml = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:startColor="#00FFFFFF"
        android:centerColor="#B3FFFFFF"
        android:endColor="#00FFFFFF"
        android:angle="90" />
    <corners android:radius="99dp" />
</shape>
`;

fs.writeFileSync(path.join(drawableDir, 'widget_pure_transparent_bg.xml'), pureTransparentBgXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_glow_line_gold.xml'), glowLineGoldXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_glow_line_cyan.xml'), glowLineCyanXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'widget_v_glow_divider.xml'), vGlowDividerXml, 'utf8');

// =========================================================================
// 2. LAYOUT XML — CẢ 5 STYLE ĐỀU DÙNG MẪU NỀN TRONG SUỐT ĐẸP NHẤT + HIỆU ỨNG RIÊNG
// =========================================================================

// STYLE 1: Trong Suốt Chuẩn Cân Giữa (Trắng & Vàng Sáng — Đổ bóng sắc nét)
const layoutStyle1 = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:gravity="center"
    android:background="@drawable/widget_pure_transparent_bg"
    android:paddingLeft="10dp"
    android:paddingRight="10dp"
    android:paddingTop="4dp"
    android:paddingBottom="4dp">

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:gravity="center_vertical">

        <TextClock
            android:id="@+id/tc_clock"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:format24Hour="HH:mm"
            android:format12Hour="hh:mm"
            android:timeZone="Asia/Ho_Chi_Minh"
            android:text="17:59"
            android:textColor="#FFFFFF"
            android:textSize="39sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="6" />

        <TextView
            android:id="@+id/tv_temp_badge"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginLeft="10dp"
            android:text="⛅ 32°C"
            android:textColor="#FFFFFF"
            android:textSize="22sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="6" />
    </LinearLayout>

    <TextView
        android:id="@+id/tv_solar_line"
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
        android:id="@+id/tv_lunar_line"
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

    <TextView
        android:id="@+id/tv_weather_detail"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="📍 Đang cập nhật thời tiết..."
        android:textColor="#E0F2FE"
        android:textSize="11.5sp"
        android:textStyle="bold"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="4"
        android:maxLines="1"
        android:ellipsize="end" />
</LinearLayout>
`;

// STYLE 2: Trong Suốt Ánh Vàng Kim (Gold Glow — Sang trọng, hợp ảnh Tết/áo dài đỏ)
const layoutStyle2Gold = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:gravity="center"
    android:background="@drawable/widget_pure_transparent_bg"
    android:paddingLeft="10dp"
    android:paddingRight="10dp"
    android:paddingTop="4dp"
    android:paddingBottom="4dp">

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:gravity="center_vertical">

        <TextClock
            android:id="@+id/tc_clock"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:format24Hour="HH:mm"
            android:format12Hour="hh:mm"
            android:timeZone="Asia/Ho_Chi_Minh"
            android:text="17:59"
            android:textColor="#FEF08A"
            android:textSize="40sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#D978350F"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="8" />

        <TextView
            android:id="@+id/tv_temp_badge"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginLeft="10dp"
            android:text="⛅ 32°C"
            android:textColor="#FDE047"
            android:textSize="21sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#D978350F"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="7" />
    </LinearLayout>

    <LinearLayout
        android:layout_width="160dp"
        android:layout_height="1.5dp"
        android:layout_marginTop="3dp"
        android:layout_marginBottom="4dp"
        android:background="@drawable/widget_glow_line_gold" />

    <TextView
        android:id="@+id/tv_solar_line"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="THỨ TƯ, 16 THÁNG 12, 2026"
        android:textColor="#FFFBEB"
        android:textSize="12.5sp"
        android:textStyle="bold"
        android:letterSpacing="0.05"
        android:shadowColor="#E6451A03"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="5"
        android:maxLines="1" />

    <TextView
        android:id="@+id/tv_lunar_line"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="Âm lịch: 08/11 (Giáp Tý) • Hoàng Đạo"
        android:textColor="#FACC15"
        android:textSize="12sp"
        android:textStyle="bold"
        android:shadowColor="#E6451A03"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="5"
        android:maxLines="1"
        android:ellipsize="end" />

    <TextView
        android:id="@+id/tv_weather_detail"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="📍 Đang cập nhật thời tiết..."
        android:textColor="#FEF3C7"
        android:textSize="11.5sp"
        android:textStyle="bold"
        android:shadowColor="#E6451A03"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="5"
        android:maxLines="1"
        android:ellipsize="end" />
</LinearLayout>
`;

// STYLE 3: Trong Suốt Neon Xanh Ngọc (Cyan Glow — Ánh sáng hiện đại, nổi bật trên mọi nền)
const layoutStyle3Cyan = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:gravity="center"
    android:background="@drawable/widget_pure_transparent_bg"
    android:paddingLeft="10dp"
    android:paddingRight="10dp"
    android:paddingTop="4dp"
    android:paddingBottom="4dp">

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:gravity="center_vertical">

        <TextClock
            android:id="@+id/tc_clock"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:format24Hour="HH:mm"
            android:format12Hour="hh:mm"
            android:timeZone="Asia/Ho_Chi_Minh"
            android:text="17:59"
            android:textColor="#FFFFFF"
            android:textSize="40sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#E60284C7"
            android:shadowDx="0"
            android:shadowDy="0"
            android:shadowRadius="10" />

        <TextView
            android:id="@+id/tv_temp_badge"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginLeft="10dp"
            android:text="⛅ 32°C"
            android:textColor="#7DD3FC"
            android:textSize="21sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#E60369A1"
            android:shadowDx="0"
            android:shadowDy="0"
            android:shadowRadius="8" />
    </LinearLayout>

    <LinearLayout
        android:layout_width="160dp"
        android:layout_height="1.5dp"
        android:layout_marginTop="3dp"
        android:layout_marginBottom="4dp"
        android:background="@drawable/widget_glow_line_cyan" />

    <TextView
        android:id="@+id/tv_solar_line"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="THỨ TƯ, 16 THÁNG 12, 2026"
        android:textColor="#F0F9FF"
        android:textSize="12.5sp"
        android:textStyle="bold"
        android:letterSpacing="0.05"
        android:shadowColor="#E60C4A6E"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="6"
        android:maxLines="1" />

    <TextView
        android:id="@+id/tv_lunar_line"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="Âm lịch: 08/11 (Giáp Tý) • Hoàng Đạo"
        android:textColor="#38BDF8"
        android:textSize="12sp"
        android:textStyle="bold"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="5"
        android:maxLines="1"
        android:ellipsize="end" />

    <TextView
        android:id="@+id/tv_weather_detail"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="📍 Đang cập nhật thời tiết..."
        android:textColor="#E0F2FE"
        android:textSize="11.5sp"
        android:textStyle="bold"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="5"
        android:maxLines="1"
        android:ellipsize="end" />
</LinearLayout>
`;

// STYLE 4: Trong Suốt 2 Cột Gọn Ngang (Split Transparent — Đồng hồ & Nhiệt độ trái, Lịch & Thời tiết phải)
const layoutStyle4Split = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="horizontal"
    android:gravity="center_vertical"
    android:background="@drawable/widget_pure_transparent_bg"
    android:paddingLeft="10dp"
    android:paddingRight="10dp"
    android:paddingTop="4dp"
    android:paddingBottom="4dp">

    <!-- Cột trái: Đồng hồ + Nhiệt độ -->
    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:gravity="center_horizontal"
        android:paddingRight="11dp">

        <TextClock
            android:id="@+id/tc_clock"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:format24Hour="HH:mm"
            android:format12Hour="hh:mm"
            android:timeZone="Asia/Ho_Chi_Minh"
            android:text="17:59"
            android:textColor="#FFFFFF"
            android:textSize="36sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="6" />

        <TextView
            android:id="@+id/tv_temp_badge"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="2dp"
            android:text="⛅ 32°C"
            android:textColor="#E0F2FE"
            android:textSize="14sp"
            android:textStyle="bold"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="5" />
    </LinearLayout>

    <!-- Đường sáng dọc mảnh ngăn cách -->
    <LinearLayout
        android:layout_width="1.5dp"
        android:layout_height="54dp"
        android:background="@drawable/widget_v_glow_divider" />

    <!-- Cột phải: Dương lịch, Âm lịch, Thời tiết -->
    <LinearLayout
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:orientation="vertical"
        android:paddingLeft="11dp">

        <TextView
            android:id="@+id/tv_solar_line"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="THỨ TƯ, 16/12/2026"
            android:textColor="#FFFFFF"
            android:textSize="13sp"
            android:textStyle="bold"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="5"
            android:maxLines="1"
            android:ellipsize="end" />

        <TextView
            android:id="@+id/tv_lunar_line"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="3dp"
            android:text="Âm: 08/11 (Giáp Tý) • Hoàng Đạo"
            android:textColor="#FDE047"
            android:textSize="12sp"
            android:textStyle="bold"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="5"
            android:maxLines="1"
            android:ellipsize="end" />

        <TextView
            android:id="@+id/tv_weather_detail"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="3dp"
            android:text="📍 Đang cập nhật thời tiết..."
            android:textColor="#BAE6FD"
            android:textSize="11.5sp"
            android:textStyle="bold"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="1"
            android:shadowRadius="5"
            android:maxLines="1"
            android:ellipsize="end" />
    </LinearLayout>
</LinearLayout>
`;

// STYLE 5: Trong Suốt Kèm Câu Danh Ngôn Việt Nam (Transparent + Quote)
const layoutStyle5Quote = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:gravity="center"
    android:background="@drawable/widget_pure_transparent_bg"
    android:paddingLeft="10dp"
    android:paddingRight="10dp"
    android:paddingTop="4dp"
    android:paddingBottom="4dp">

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:gravity="center_vertical">

        <TextClock
            android:id="@+id/tc_clock"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:format24Hour="HH:mm"
            android:format12Hour="hh:mm"
            android:timeZone="Asia/Ho_Chi_Minh"
            android:text="17:59"
            android:textColor="#FFFFFF"
            android:textSize="36sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="6" />

        <TextView
            android:id="@+id/tv_temp_badge"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginLeft="10dp"
            android:text="⛅ 32°C"
            android:textColor="#FFFFFF"
            android:textSize="20sp"
            android:textStyle="bold"
            android:includeFontPadding="false"
            android:shadowColor="#E6000000"
            android:shadowDx="0"
            android:shadowDy="2"
            android:shadowRadius="6" />
    </LinearLayout>

    <TextView
        android:id="@+id/tv_solar_line"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="THỨ TƯ, 16 THÁNG 12, 2026"
        android:textColor="#FFFFFF"
        android:textSize="12sp"
        android:textStyle="bold"
        android:letterSpacing="0.04"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="4"
        android:maxLines="1" />

    <TextView
        android:id="@+id/tv_lunar_line"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="Âm lịch: 08/11 (Giáp Tý) • Hoàng Đạo"
        android:textColor="#FDE047"
        android:textSize="11.5sp"
        android:textStyle="bold"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="4"
        android:maxLines="1"
        android:ellipsize="end" />

    <TextView
        android:id="@+id/tv_weather_detail"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="1dp"
        android:text="📍 Đang cập nhật thời tiết..."
        android:textColor="#E0F2FE"
        android:textSize="11sp"
        android:textStyle="bold"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="4"
        android:maxLines="1"
        android:ellipsize="end" />

    <TextView
        android:id="@+id/tv_quote_line"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="3dp"
        android:gravity="center"
        android:text="“Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây.”"
        android:textColor="#F8FAFC"
        android:textSize="11sp"
        android:textStyle="italic"
        android:shadowColor="#E6000000"
        android:shadowDx="0"
        android:shadowDy="1"
        android:shadowRadius="4"
        android:maxLines="1"
        android:ellipsize="end" />
</LinearLayout>
`;

fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget.xml'), layoutStyle1, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_bloc.xml'), layoutStyle2Gold, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_light.xml'), layoutStyle3Cyan, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_imperial.xml'), layoutStyle4Split, 'utf8');
fs.writeFileSync(path.join(layoutDir, 'lich_viet_widget_minimal.xml'), layoutStyle5Quote, 'utf8');

// =========================================================================
// 3. APPWIDGET PROVIDER INFO XML CHO CẢ 5 STYLE TRONG SUỐT
// =========================================================================
const makeInfoXml = (layoutName, descKey, minH) => `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="250dp"
    android:minHeight="${minH}dp"
    android:targetCellWidth="4"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/${layoutName}"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen"
    android:description="@string/${descKey}" />
`;

fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_info.xml'), makeInfoXml('lich_viet_widget', 'widget_desc_1', 96), 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_bloc_info.xml'), makeInfoXml('lich_viet_widget_bloc', 'widget_desc_2', 100), 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_light_info.xml'), makeInfoXml('lich_viet_widget_light', 'widget_desc_3', 100), 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_imperial_info.xml'), makeInfoXml('lich_viet_widget_imperial', 'widget_desc_4', 82), 'utf8');
fs.writeFileSync(path.join(xmlDir, 'lich_viet_widget_minimal_info.xml'), makeInfoXml('lich_viet_widget_minimal', 'widget_desc_5', 110), 'utf8');

const stringsXmlPath = path.join(valuesDir, 'strings.xml');
let stringsXml = fs.readFileSync(stringsXmlPath, 'utf8');
if (!stringsXml.includes('widget_desc_1')) {
  stringsXml = stringsXml.replace(
    '</resources>',
    `    <string name="widget_desc_1">Kiểu 1: Trong Suốt Chuẩn — Trắng &amp; Vàng Sáng (4x2)</string>
    <string name="widget_desc_2">Kiểu 2: Trong Suốt Ánh Vàng Kim — Hiệu ứng Gold Glow (4x2)</string>
    <string name="widget_desc_3">Kiểu 3: Trong Suốt Neon Xanh Ngọc — Hiệu ứng Cyan Glow (4x2)</string>
    <string name="widget_desc_4">Kiểu 4: Trong Suốt 2 Cột Gọn Ngang — Thanh ánh sáng dọc (4x1)</string>
    <string name="widget_desc_5">Kiểu 5: Trong Suốt Kèm Câu Danh Ngôn Việt Nam (4x2)</string>
</resources>`
  );
  fs.writeFileSync(stringsXmlPath, stringsXml, 'utf8');
}

// =========================================================================
// 4 & 5. WEATHERHELPER.JAVA + VIETNAMESELUNARCALC.JAVA
// =========================================================================
const weatherHelperJava = `package com.lichviet.vannien;

import android.Manifest;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.location.Address;
import android.location.Geocoder;
import android.location.Location;
import android.location.LocationManager;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class WeatherHelper {
    private static final String PREFS = "lichviet_weather_prefs";
    private static final long CACHE_TTL_MS = 20 * 60 * 1000L; // Cập nhật lại mỗi 20 phút
    private static final ExecutorService EXECUTOR = Executors.newSingleThreadExecutor();
    private static volatile boolean isFetching = false;

    public static class WeatherData {
        public String icon;
        public String tempText;     // VD: "32°C"
        public String shortTemp;    // VD: "32°"
        public String condition;    // VD: "Ít mây"
        public String locationName; // VD: "Ngọc Định" / "Định Quán"
        public int humidity;
        public long updatedAt;

        public String getCompactLine() {
            if (tempText == null || tempText.isEmpty()) {
                return "⛅ Đang cập nhật thời tiết...";
            }
            String loc = (locationName != null && !locationName.isEmpty()) ? (" • " + locationName) : "";
            return icon + " " + tempText + " • " + condition + loc;
        }

        public String getDetailWithHumidity() {
            if (tempText == null || tempText.isEmpty()) {
                return "📍 Đang cập nhật thời tiết...";
            }
            String loc = (locationName != null && !locationName.isEmpty()) ? ("📍 " + locationName + " • ") : "";
            String hum = humidity > 0 ? (" • 💧" + humidity + "%") : "";
            return loc + condition + hum;
        }
    }

    public static WeatherData getCached(Context context) {
        SharedPreferences sp = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        WeatherData d = new WeatherData();
        d.icon = sp.getString("icon", "⛅");
        d.tempText = sp.getString("tempText", "");
        d.shortTemp = sp.getString("shortTemp", "--°");
        d.condition = sp.getString("condition", "Đang tải...");
        d.locationName = sp.getString("locationName", "");
        d.humidity = sp.getInt("humidity", 0);
        d.updatedAt = sp.getLong("updatedAt", 0L);
        return d;
    }

    public static void refreshWeatherAsync(Context context, boolean force) {
        WeatherData cached = getCached(context);
        long now = System.currentTimeMillis();
        if (!force && cached.updatedAt > 0 && (now - cached.updatedAt) < CACHE_TTL_MS) {
            return;
        }
        if (isFetching) return;
        isFetching = true;

        final Context appCtx = context.getApplicationContext();
        EXECUTOR.execute(() -> {
            try {
                double lat = Double.NaN;
                double lon = Double.NaN;
                String placeName = "";

                // 1. Ưu tiên lấy vị trí thực tế từ điện thoại (GPS / Mạng) nếu đã cấp quyền
                boolean hasCoarse = appCtx.checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                boolean hasFine = appCtx.checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                if (hasCoarse || hasFine) {
                    LocationManager lm = (LocationManager) appCtx.getSystemService(Context.LOCATION_SERVICE);
                    if (lm != null) {
                        Location best = null;
                        for (String provider : new String[]{LocationManager.NETWORK_PROVIDER, LocationManager.GPS_PROVIDER, LocationManager.PASSIVE_PROVIDER}) {
                            try {
                                Location loc = lm.getLastKnownLocation(provider);
                                if (loc != null && (best == null || loc.getTime() > best.getTime())) {
                                    best = loc;
                                }
                            } catch (Exception ignored) {}
                        }
                        if (best != null) {
                            lat = best.getLatitude();
                            lon = best.getLongitude();
                            placeName = reverseGeocodeName(appCtx, lat, lon);
                        }
                    }
                }

                // 2. Nếu chưa có GPS, lấy vị trí tương đối qua IP (không cần API key)
                if (Double.isNaN(lat) || Double.isNaN(lon)) {
                    try {
                        String ipJson = httpGet("https://ipwho.is/");
                        if (ipJson != null) {
                            JSONObject obj = new JSONObject(ipJson);
                            if (obj.optBoolean("success", false)) {
                                lat = obj.optDouble("latitude", Double.NaN);
                                lon = obj.optDouble("longitude", Double.NaN);
                                placeName = obj.optString("city", "");
                            }
                        }
                    } catch (Exception ignored) {}
                }

                // 3. Nếu vẫn không lấy được tọa độ, dùng vị trí đã lưu lần trước hoặc mặc định TP.HCM
                SharedPreferences sp = appCtx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
                if (Double.isNaN(lat) || Double.isNaN(lon)) {
                    lat = Double.longBitsToDouble(sp.getLong("lastLat", Double.doubleToLongBits(10.8231)));
                    lon = Double.longBitsToDouble(sp.getLong("lastLon", Double.doubleToLongBits(106.6297)));
                    if (placeName.isEmpty()) {
                        placeName = sp.getString("locationName", "Việt Nam");
                    }
                } else {
                    sp.edit()
                        .putLong("lastLat", Double.doubleToLongBits(lat))
                        .putLong("lastLon", Double.doubleToLongBits(lon))
                        .apply();
                }

                // 4. Gọi Open-Meteo lấy thời tiết hiện tại (Miễn phí, không cần API key)
                String weatherUrl = String.format(
                    Locale.US,
                    "https://api.open-meteo.com/v1/forecast?latitude=%.4f&longitude=%.4f&current=temperature_2m,relative_humidity_2m,is_day,weather_code&timezone=Asia%%2FHo_Chi_Minh",
                    lat, lon
                );
                String wJson = httpGet(weatherUrl);
                if (wJson != null) {
                    JSONObject root = new JSONObject(wJson);
                    JSONObject cur = root.optJSONObject("current");
                    if (cur != null) {
                        int temp = (int) Math.round(cur.optDouble("temperature_2m", 30.0));
                        int hum = cur.optInt("relative_humidity_2m", 0);
                        int isDay = cur.optInt("is_day", 1);
                        int wCode = cur.optInt("weather_code", 1);

                        String[] mapped = mapWmoCode(wCode, isDay == 1);
                        sp.edit()
                            .putString("icon", mapped[0])
                            .putString("condition", mapped[1])
                            .putString("tempText", temp + "°C")
                            .putString("shortTemp", temp + "°")
                            .putInt("humidity", hum)
                            .putString("locationName", placeName.isEmpty() ? "Việt Nam" : placeName)
                            .putLong("updatedAt", System.currentTimeMillis())
                            .apply();

                        // Cập nhật ngay toàn bộ Widget sau khi lấy xong thời tiết
                        LichVietWidgetProvider.refreshAllWidgetsOnlyUI(appCtx);
                    }
                }
            } catch (Exception ignored) {
            } finally {
                isFetching = false;
            }
        });
    }

    private static String reverseGeocodeName(Context ctx, double lat, double lon) {
        try {
            Geocoder geocoder = new Geocoder(ctx, new Locale("vi", "VN"));
            List<Address> list = geocoder.getFromLocation(lat, lon, 1);
            if (list != null && !list.isEmpty()) {
                Address a = list.get(0);
                if (a.getSubLocality() != null && !a.getSubLocality().isEmpty()) return a.getSubLocality();
                if (a.getLocality() != null && !a.getLocality().isEmpty()) return a.getLocality();
                if (a.getSubAdminArea() != null && !a.getSubAdminArea().isEmpty()) return a.getSubAdminArea();
                if (a.getAdminArea() != null && !a.getAdminArea().isEmpty()) return a.getAdminArea();
            }
        } catch (Exception ignored) {}
        return "";
    }

    private static String httpGet(String urlStr) {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(urlStr);
            conn = (HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(8000);
            conn.setReadTimeout(8000);
            conn.setRequestProperty("User-Agent", "LichVietAndroid/1.0");
            if (conn.getResponseCode() == 200) {
                BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
                StringBuilder sb = new StringBuilder();
                String line;
                while ((line = br.readLine()) != null) sb.append(line);
                br.close();
                return sb.toString();
            }
        } catch (Exception ignored) {
        } finally {
            if (conn != null) conn.disconnect();
        }
        return null;
    }

    private static String[] mapWmoCode(int code, boolean isDay) {
        if (code == 0) return new String[]{isDay ? "☀️" : "🌙", isDay ? "Trời nắng quang" : "Trời quang"};
        if (code == 1) return new String[]{isDay ? "🌤️" : "🌙", "Ít mây"};
        if (code == 2) return new String[]{isDay ? "⛅" : "☁️", "Có mây"};
        if (code == 3) return new String[]{"☁️", "Nhiều mây"};
        if (code == 45 || code == 48) return new String[]{"🌫️", "Có sương mù"};
        if (code >= 51 && code <= 57) return new String[]{"🌦️", "Mưa phùn nhẹ"};
        if (code == 61 || code == 80) return new String[]{"🌦️", "Mưa rào nhẹ"};
        if (code == 63 || code == 81) return new String[]{"🌧️", "Trời có mưa"};
        if (code == 65 || code == 82) return new String[]{"🌧️", "Mưa to"};
        if (code >= 95) return new String[]{"⛈️", "Mưa dông"};
        return new String[]{isDay ? "⛅" : "☁️", "Có mây"};
    }
}
`;

fs.writeFileSync(path.join(javaDir, 'WeatherHelper.java'), weatherHelperJava, 'utf8');

// =========================================================================
// 5. THUẬT TOÁN LỊCH ÂM VIỆT NAM (UTC+7)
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
// 6. BASE PROVIDER & 5 PROVIDERS (CẢ 5 STYLE ĐỒNG BỘ MẪU TRONG SUỐT + THỜI TIẾT)
// =========================================================================
const baseProviderJava = `package com.lichviet.vannien;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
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
        WeatherHelper.WeatherData weather = WeatherHelper.getCached(context);
        for (int appWidgetId : appWidgetIds) {
            updateWidgetForStyle(context, appWidgetManager, appWidgetId, getStyleIndex(), info, weather);
        }
        WeatherHelper.refreshWeatherAsync(context, false);
        scheduleMidnightAlarm(context);
    }

    @Override
    public void onEnabled(Context context) {
        super.onEnabled(context);
        WeatherHelper.refreshWeatherAsync(context, true);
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

    public static void updateWidgetForStyle(
            Context context,
            AppWidgetManager appWidgetManager,
            int appWidgetId,
            int styleIndex,
            VietnameseLunarCalc.DayInfo info,
            WeatherHelper.WeatherData weather
    ) {
        int layoutRes = R.layout.lich_viet_widget;
        if (styleIndex == 2) layoutRes = R.layout.lich_viet_widget_bloc;
        else if (styleIndex == 3) layoutRes = R.layout.lich_viet_widget_light;
        else if (styleIndex == 4) layoutRes = R.layout.lich_viet_widget_imperial;
        else if (styleIndex == 5) layoutRes = R.layout.lich_viet_widget_minimal;

        RemoteViews views = new RemoteViews(context.getPackageName(), layoutRes);
        String leapSuffix = info.isLeap ? "N" : "";
        String lunarPair = String.format(Locale.US, "%02d/%02d%s", info.lunarDay, info.lunarMonth, leapSuffix);
        String statusStr = info.isHoliday ? info.highlightLine : (info.isHoangDao ? "Hoàng Đạo" : "Hắc Đạo");

        String tempBadge = (weather.tempText != null && !weather.tempText.isEmpty())
            ? (weather.icon + " " + weather.tempText)
            : "⛅ --°C";

        views.setTextViewText(R.id.tv_temp_badge, tempBadge);

        if (styleIndex == 4) {
            views.setTextViewText(
                R.id.tv_solar_line,
                String.format(Locale.US, "%s, %02d/%02d/%d", info.weekdayName, info.solarDay, info.solarMonth, info.solarYear)
            );
            views.setTextViewText(
                R.id.tv_lunar_line,
                "Âm: " + lunarPair + " (" + info.dayCanChiShort + ") • " + statusStr
            );
        } else {
            views.setTextViewText(
                R.id.tv_solar_line,
                String.format(Locale.US, "%s, %02d THÁNG %02d, %d", info.weekdayName, info.solarDay, info.solarMonth, info.solarYear)
            );
            views.setTextViewText(
                R.id.tv_lunar_line,
                "Âm lịch: " + lunarPair + " (" + info.dayCanChiShort + ") • " + statusStr
            );
        }

        views.setTextViewText(R.id.tv_weather_detail, weather.getDetailWithHumidity());

        if (styleIndex == 5) {
            views.setTextViewText(R.id.tv_quote_line, info.quote);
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
        refreshAllWidgetsOnlyUI(context);
        WeatherHelper.refreshWeatherAsync(context, false);
    }

    public static void refreshAllWidgetsOnlyUI(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        VietnameseLunarCalc.DayInfo info = VietnameseLunarCalc.getTodayVietnam();
        WeatherHelper.WeatherData weather = WeatherHelper.getCached(context);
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
                    updateWidgetForStyle(context, manager, id, i + 1, info, weather);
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
// 7. ANDROIDMANIFEST.XML + MAINACTIVITY.JAVA
// =========================================================================
const manifestPath = path.join(androidMain, 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');

const neededPerms = [
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.ACCESS_COARSE_LOCATION'
];
for (const perm of neededPerms) {
  if (!manifest.includes(perm)) {
    manifest = manifest.replace(
      '<application',
      `    <uses-permission android:name="${perm}" />\n\n    <application`
    );
  }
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
  makeReceiverXml('LichVietWidgetProvider', '1. Trong Suốt Chuẩn • Thời Tiết', 'lich_viet_widget_info'),
  makeReceiverXml('LichVietBlocWidgetProvider', '2. Trong Suốt Vàng Kim • Gold Glow', 'lich_viet_widget_bloc_info'),
  makeReceiverXml('LichVietLightWidgetProvider', '3. Trong Suốt Xanh Ngọc • Cyan Glow', 'lich_viet_widget_light_info'),
  makeReceiverXml('LichVietImperialWidgetProvider', '4. Trong Suốt 2 Cột Gọn Ngang', 'lich_viet_widget_imperial_info'),
  makeReceiverXml('LichVietMinimalWidgetProvider', '5. Trong Suốt + Danh Ngôn VN', 'lich_viet_widget_minimal_info')
].join('\n');

if (!manifest.includes('LichVietBlocWidgetProvider')) {
  manifest = manifest.replace('</application>', allReceiversXml + '\n    </application>');
}

fs.writeFileSync(manifestPath, manifest, 'utf8');

const mainActPath = path.join(javaDir, 'MainActivity.java');
if (fs.existsSync(mainActPath)) {
  const mainActCode = `package com.lichviet.vannien;

import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            if (checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{Manifest.permission.ACCESS_COARSE_LOCATION}, 2026);
            }
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        LichVietWidgetProvider.refreshAllWidgetsOnlyUI(this);
        WeatherHelper.refreshWeatherAsync(this, true);
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == 2026) {
            WeatherHelper.refreshWeatherAsync(this, true);
        }
    }
}
`;
  fs.writeFileSync(mainActPath, mainActCode, 'utf8');
}

console.log('✅ Đã đồng bộ cả 5 kiểu Widget sang mẫu nền trong suốt hoàn toàn + 5 hiệu ứng riêng!');
