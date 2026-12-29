# CONTEXT.md — Dự án ERP–MES (`cmsnewerp`)

> Cập nhật gần nhất: 2026-12-29

## 1. Tổng quan & Trạng thái hiện tại
- **Loại hệ thống:** Web Frontend ERP–MES–QMS–WMS–HRM + No-Code/Low-Code (React 18, TypeScript, Vite, SCSS, Socket.IO, đa ngôn ngữ Việt–Hàn).
- **Quy mô Frontend:** 698 file nguồn (`~206.731` dòng TS/JS + `~51.864` dòng SCSS/CSS ≈ `258.600` LOC).
- **Độ chín & Backend liên kết:** Phát triển từ 07/2022–05/2026 (`1.367` commits), gọi `813` API commands độc lập (`generalQuery`), đi kèm Backend/DB và 03 ứng dụng C# đầu cuối tại xưởng (Scan Lot công đoạn, In tem công đoạn/tem kho, Kết nối & đồng bộ máy chấm công).
- **Trạng thái git trước đó (chưa đụng tới mã nguồn):** Có thay đổi sẵn chưa commit tại `src/pages/home/Home.tsx` và `src/pages/muahang/tinhlieu/TINHLIEU.tsx`.

## 2. Những gì đã thực hiện gần đây
- **(2026-12-29) Cập nhật `src/pages/kinhdoanh/ycsxmanager/YCSXManager.tsx`:** Thêm checkpoint `err_code = 15` chặn `PO_NO` rỗng (`String(... ?? "").trim() === ""`) khi `userData?.JOB_NAME !== "Leader"` trong `handle_checkYCSXHangLoat`, `handle_upYCSXHangLoat`, và `handle_add_1YCSX` (trước khi gọi `f_insertYCSX`), trả về lỗi `"NG: PO NO đang rỗng"`.
- **(2026-12-29) Cập nhật `src/pages/kinhdoanh/quotationmanager/QuotationManager.tsx`:** Trong hàm `uploadgia`, chuyển sang `try / catch` với `await` tuần tự; chuẩn hóa `PRICE_DATE` dạng `YYYY-MM-DD` (UTC) và `REMARK: ?? ""` trước khi gọi `upgiasp`. Ngay sau mỗi dòng `upgiasp` thành công (`tk_status !== "NG"`), gọi `generalQuery("pheduyetgia", { G_CODE, CUST_CD, MOQ, PRICE_DATE, FINAL: "Y" })` khớp điều kiện `WHERE` backend (`CTR_CD` do `generalQuery` tự đính kèm, bỏ `PROD_ID`). Khi hoàn tất không lỗi, hiển thị `"Up giá và phê duyệt thành công"` và gọi `checkBP(userData, ["KD"], ["ALL"], ["ALL"], loadBangGia2)` để đồng bộ lại bảng giá dọc.
- **(2026-12-23)** Quét kiểm kê mã nguồn để định giá thương mại bộ sản phẩm (Web + Backend/DB + 03 App C#) cho khách hàng cùng ngành **đã mua bản build (~250 triệu VNĐ)** và nay muốn mua **Full Source Code không độc quyền**.
- Khởi tạo thư mục `docs_ban_source/` và xuất đồng bộ bộ hồ sơ theo khung giá **niêm yết `2.500.000.000 VNĐ` − ưu đãi khách cũ `350.000.000 VNĐ` = `2.150.000.000 VNĐ` (NET)**, đã loại bỏ hoàn toàn No-Code/Low-Code và phân bổ lại vào các phân hệ nghiệp vụ chính:
  1. `docs_ban_source/01_Bao_Gia_Chuyen_Giao_Ma_Nguon_ERP_MES_v2.docx` — Báo giá thương mại `BG-ERP-2026-01` (3 trang, bản mới nhất; file gốc `01_Bao_Gia...docx` đang mở nên bị khóa khi ghi đè). Tổng thanh toán `2.150.000.000 VNĐ` (Đợt 1/2: `1.075.000.000 VNĐ`).
  2. `docs_ban_source/02_Hop_Dong_Chuyen_Giao_Ma_Nguon_Phan_Mem.docx` — Hợp đồng chuyển giao quyền sử dụng mã nguồn không độc quyền (7 trang, Điều 1–12, Phụ lục 01 & 02 đã đồng bộ `2,5 tỷ / -350tr = 2,15 tỷ`, xóa No-Code/Low-Code).
  3. `docs_ban_source/03_Mau_Tin_Nhan_Va_Email_Gui_Giam_Doc.docx` — Mẫu tin nhắn Zalo/WhatsApp, Email chính thức & bảng bỏ túi đàm phán nội bộ (2 trang — **không gửi khách**, đã đồng bộ `2,5 tỷ / -350tr = 2,15 tỷ`).
  4. `docs_ban_source/04_Bang_Chon_Goi_Va_Tinh_Gia_ERP_MES.html` — File HTML đơn lẻ offline 100% (không CDN, không ghi chú nội bộ), đồng bộ `2.500.000.000 − 350.000.000 = 2.150.000.000 VNĐ`, đã xóa No-Code/Low-Code & kiểm thử tự động toàn bộ phép tính + đọc số tiền tiếng Việt.

## 3. Rủi ro kỹ thuật & Bảo mật cần xử lý trước khi bàn giao source thật
- Còn `335` vị trí hardcode tên công ty/domain khác (`CMS`, `PVN`, `NHATHAN`, `cmsvina4285.com`, `erp.printvietnam.com.vn`) và thông tin cá nhân mẫu trong `src/api/Api.ts`, `src/redux/slices/globalSlice.ts`, `src/AppRoutes.tsx`.
- Còn các file backup/nháp (`Home copy.tsx`, `MACHINE_backup.tsx`, `QUICKPLAN2_backup.tsx`) và các file lớn (2.000–6.000+ dòng).
- Có sử dụng thư viện UI thương mại `devextreme` (`22.2.4`) trong `package.json` — đã ghi chú rõ bên mua tự chịu trách nhiệm bản quyền.
- Không nén kèm `docs_ban_source/`, `CONTEXT.md`, `ROADMAP.md` và thư mục `.git` khi bàn giao mã nguồn cho khách.

## 4. Trạng thái cuối cùng của source code
- Đã chỉnh sửa hàm `uploadgia` trong `src/pages/kinhdoanh/quotationmanager/QuotationManager.tsx` khớp backend `upgiasp` & `pheduyetgia` (chuẩn hóa `PRICE_DATE` `YYYY-MM-DD`, gửi `{ G_CODE, CUST_CD, MOQ, PRICE_DATE, FINAL: "Y" }`).
- Đã thêm checkpoint `err_code = 15` (chặn `PO_NO` rỗng khi `userData?.JOB_NAME !== "Leader"`) trong `src/pages/kinhdoanh/ycsxmanager/YCSXManager.tsx`.
- Không chỉnh sửa `package.json`; các thay đổi sẵn trước đó tại `src/pages/home/Home.tsx` và `src/pages/muahang/tinhlieu/TINHLIEU.tsx` được giữ nguyên.
- Công cụ sinh `.docx` (`docx`) chỉ cài cô lập trong thư mục scratch của phiên trước.
