# Lịch Việt — Lịch Vạn Niên & Âm Dương Lịch (Android APK)

Ứng dụng **Lịch Việt** dành cho điện thoại Android với giao diện Lịch Blốc truyền thống kết hợp Lịch Tháng Âm – Dương trực quan, chạy offline 100%, tích hợp đầy đủ tính năng tra cứu ngày tốt/xấu, ngày lễ, ngày nghỉ, ghi chú kế hoạch, đồng bộ Google Calendar và báo thức nhắc nhở.

## Các tính năng chính
1. **Lịch Blốc Ngày & Đồng Hồ Thời Gian Thực:** Hiển thị rõ ràng Dương lịch, Âm lịch (Ngày, Tháng, Năm Can Chi, Tiết khí, Trực, Sao), đồng hồ chạy từng giây 24/24 và các câu danh ngôn/tục ngữ Việt Nam mỗi ngày.
2. **Lịch Tháng Âm – Dương Trực Quan:** Xem toàn cảnh tháng, đánh dấu ngày Hoàng Đạo (chấm xanh), ngày Hắc Đạo (chấm đỏ), ngày Lễ/Tết, ngày nghỉ lễ theo quy định và chấm nhắc sự kiện cá nhân. Chuyển đổi nhanh ngày Dương ↔ Âm bất kỳ.
3. **Xem Ngày Tốt / Xấu & Phong Thủy Chi Tiết:** Tự động tính toán chuẩn xác ngày Hoàng Đạo / Hắc Đạo, 12 Giờ Hoàng Đạo trong ngày, Thập Nhị Kiến Trừ (12 Trực), Nhị Thập Bát Tú (28 Sao), hướng xuất hành (Hỷ Thần, Tài Thần), tuổi xung khắc và việc nên làm / nên kiêng kỵ.
4. **Danh Sách Ngày Lễ Lớn & Ngày Nghỉ Lễ Việt Nam:** Phân loại rõ **Ngày được nghỉ lễ hưởng nguyên lương** theo Bộ luật Lao động (Tết Dương lịch, Tết Nguyên Đán, Giỗ Tổ Hùng Vương, 30/4, 1/5, Quốc khánh 2/9) và **Các ngày lễ lớn / kỷ niệm văn hóa – lịch sử** (Rằm tháng Giêng, Hàn Thực, Phật Đản, Vu Lan, Trung Thu, Ngày Nhà giáo 20/11, Giáng Sinh...) kèm bộ đếm ngược số ngày còn lại.
5. **Ghi Chú, Kế Hoạch, Báo Thức & Thêm Lịch Hẹn Google:**
   - Tạo ghi chú, kế hoạch công việc theo từng ngày.
   - Bật **Báo thức / Nhắc nhở** ngay trong ứng dụng với chuông báo khi đến giờ.
   - Nút **1 chạm thêm thẳng sự kiện vào Google Calendar** (tự động mở ứng dụng Lịch Google trên điện thoại với đầy đủ tiêu đề, ngày giờ, địa điểm và mô tả) hoặc tải file `.ics`.

## Hướng dẫn xuất file `lich-viet.apk` tự động trên GitHub
1. Giải nén file `lich-viet-android.zip`.
2. Đăng nhập **GitHub.com** → bấm **+** → **New repository** (đặt tên ví dụ `lich-viet-android`) → **Create repository**.
3. Đẩy toàn bộ các file và thư mục bên trong `lich-viet-android` (lưu ý **phải có cả thư mục ẩn `.github` và thư mục `assets`**) lên nhánh `main` của kho vừa tạo.
4. Vào tab **Actions** trên GitHub, chờ 2–3 phút để tiến trình **Build Lich Viet APK** chạy xong (hiện dấu tích xanh ✅).
5. Bấm vào tiến trình đó, kéo xuống mục **Artifacts**, tải **LichViet-APK** về giải nén lấy file `lich-viet.apk` và cài lên điện thoại Android.

## Đưa Widget Lịch Việt (Dương & Âm Lịch) ra màn hình chính Android
Sau khi cài đặt `lich-viet.apk` lên điện thoại:
1. Chạm và giữ vào **vùng trống** trên màn hình chính điện thoại (Samsung / Android).
2. Chọn mục **Widget** (Tiện ích) → tìm **Lịch Việt**.
3. Nhấn **Thêm** (hoặc kéo thả ra màn hình chính). Ô lịch sẽ hiển thị đồng thời **Ngày Dương lịch, Thứ, Ngày/Tháng Âm lịch, Năm & Ngày Can Chi, Hoàng Đạo/Hắc Đạo** và tự động nhảy sang ngày mới lúc **00:00** mỗi đêm.
