# ROADMAP.md — Chuẩn bị & Hoàn tất chuyển giao mã nguồn ERP–MES

> Cập nhật gần nhất: 2026-12-29

## Cập nhật nghiệp vụ gần đây
- [x] **(2026-12-29)** `YCSXManager.tsx`: Thêm checkpoint `err_code = 15` kiểm tra `PO_NO` rỗng khi `userData?.JOB_NAME !== "Leader"` ở `handle_checkYCSXHangLoat`, `handle_upYCSXHangLoat`, và `handle_add_1YCSX` trước `f_insertYCSX`, trả lỗi `"NG: PO NO đang rỗng"`.
- [x] **(2026-12-29)** `QuotationManager.tsx`: Tự động phê duyệt (`pheduyetgia` theo `G_CODE`, `CUST_CD`, `MOQ`, `PRICE_DATE`, `FINAL: "Y"`, khớp backend) ngay sau mỗi sản phẩm up giá thành công trong hàm `uploadgia` và đồng bộ lại bảng giá dọc (`loadBangGia2`).

## Giai đoạn 1: Định giá & Bộ hồ sơ thương mại (Hoàn thành)
- [x] Kiểm kê quy mô mã nguồn, số lượng API commands, phân hệ và nợ kỹ thuật.
- [x] Chốt khung định giá chuyển giao không độc quyền cho khách cũ (đã mua bản build 250 triệu): đồng bộ niêm yết `2,50 tỷ` → giảm tri ân `350 triệu` → còn **`2,15 tỷ VNĐ` (NET)**.
- [x] Loại bỏ hoàn toàn No-Code/Low-Code và phân bổ lại chi phí sang các phân hệ nghiệp vụ chính trên cả HTML lẫn 03 file `.docx`.
- [x] Xuất file Báo giá chuẩn chuyên nghiệp bản mới nhất (`docs_ban_source/01_Bao_Gia_Chuyen_Giao_Ma_Nguon_ERP_MES_v2.docx`).
- [x] Xuất file Hợp đồng chuyển giao mã nguồn kèm Phụ lục 01 & 02 (`docs_ban_source/02_Hop_Dong_Chuyen_Giao_Ma_Nguon_Phan_Mem.docx`).
- [x] Xuất file Mẫu tin nhắn Zalo, Email & kịch bản đàm phán (`docs_ban_source/03_Mau_Tin_Nhan_Va_Email_Gui_Giam_Doc.docx`).
- [x] Kiểm tra trực quan (page_image + page_text) cả 3 file `.docx`, đảm bảo không lỗi font, số tiền chính xác và không có trang trắng.
- [x] Tạo file HTML checklist chọn gói & tính tiền tương tác offline cho khách hàng (`docs_ban_source/04_Bang_Chon_Goi_Va_Tinh_Gia_ERP_MES.html`) và kiểm thử logic JS + đọc số tiền tiếng Việt.

## Giai đoạn 2: Đàm phán & Ký kết hợp đồng (Sắp tới)
- [ ] Điền đầy đủ thông tin `[...]` của Bên bán, Bên mua, tài khoản ngân hàng, tỉnh/thành Tòa án và model thiết bị C# (ZKTeco/Zebra/TSC/Scanner...) trong file Báo giá và Hợp đồng.
- [ ] Chốt hình thức ký kết (cá nhân hoặc pháp nhân) và xác nhận điều khoản thuế (NET thực nhận).
- [ ] Gửi tin nhắn + 02 file Báo giá & Dự thảo Hợp đồng (tuyệt đối **không** gửi file `03_Mau_Tin_Nhan...` vì có bảng giá sàn nội bộ).
- [ ] Ký Hợp đồng và nhận thanh toán Đợt 1 (`50%`).

## Giai đoạn 3: Làm sạch mã nguồn & Đóng gói bàn giao (07–10 ngày sau Đợt 1)
- [ ] Xóa/tách toàn bộ hardcode công ty khác (`CMS`, `PVN`, `NHATHAN`, domain cũ, dữ liệu cá nhân mẫu) khỏi `src/api/Api.ts`, `src/redux/slices/globalSlice.ts`, `src/AppRoutes.tsx` và thư mục `public/`.
- [ ] Xóa file rác/backup (`Home copy.tsx`, `MACHINE_backup.tsx`, `QUICKPLAN2_backup.tsx`).
- [ ] Rà soát thay đổi chưa commit tại `Home.tsx` và `TINHLIEU.tsx`.
- [ ] Đóng gói riêng Backend Server + SQL Script (Schema/SP/Views) + 03 App C# đầu cuối.
- [ ] Viết tài liệu hướng dẫn dựng môi trường, cấu hình `.env`, build & deploy cơ bản (PDF/DOCX).
- [ ] Loại bỏ `.git/`, `docs_ban_source/`, `CONTEXT.md`, `ROADMAP.md` khỏi gói source bàn giao.

## Giai đoạn 4: Kiểm chứng Build, Thanh toán Đợt 2 & Chuyển giao kỹ thuật
- [ ] Demo build trực tiếp Web + Backend + DB + 03 App C# khớp 100% trên máy test Bên mua.
- [ ] Nhận thanh toán Đợt 2 (`50%`), bàn giao gói source sạch và ký Phụ lục 02 (Nghiệm thu – Thanh lý).
- [ ] Thực hiện 05 buổi chuyển giao kỹ thuật & hỗ trợ lỗi môi trường/build trong 30 ngày đầu.
- [ ] Chào bán thêm gói Cố vấn chuyên sâu 03 tháng (`120 triệu`) hoặc hợp đồng CR (`4–5 triệu/man-day`).
