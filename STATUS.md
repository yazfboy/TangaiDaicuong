# Tán Gái Đại Cương

## Trạng thái các Phase

- Phase 1 — Trang chủ và cửa sổ học. Đã xong, PASS AC.
- Phase 2 — Hoàn thiện danh sách bài giảng. Đã xong, PASS AC.
- Phase 3 — Đọc tài liệu và xuất bản. Đã xong, người dùng xác nhận PASS AC. Đã kiểm tra PDF 20 trang, truy cập ẩn danh 53/53 MP4 và phát, tạm dừng, tua với một bài đại diện mỗi khóa.
- Commit triển khai Phase 3 `ff641e6`. GitHub Pages hoạt động tại [Tán Gái Đại Cương](https://yazfboy.github.io/TangaiDaicuong/).

## Stack & Lệnh chạy

- HTML, CSS, JavaScript ES modules và Node.js 18 trở lên. Chạy local bằng `node server.mjs`, mở `http://127.0.0.1:8080`.
- Chạy `node scripts/build-pages.mjs` để tạo `_site/`. GitHub Actions dùng Node.js 24 để đóng gói và xuất bản khi nhánh `main` đổi.
- Kiểm tra cú pháp bằng `node --check` cho các tệp `.mjs` của dự án. Kiểm thử luồng học và PDF trên trình duyệt.

## Bản đồ file/thư mục chính (toàn dự án)

- `PLAN.md`, `STATUS.md`, `README.md` — Phạm vi, trạng thái và hướng dẫn chạy.
- `index.html`, `styles.css`, `app.mjs` — Trang chủ, hai danh sách bài và cửa sổ phát video.
- `reader.mjs`, `vendor/pdfjs/`, `Tán gái đại cương.pdf` — Cửa sổ đọc, trình kết xuất PDF và tài liệu gốc.
- `courses.mjs`, `server.mjs` — Danh mục bài, ánh xạ MP4 và máy chủ cục bộ.
- `scripts/build-pages.mjs`, `.github/workflows/pages.yml` — Đóng gói web tĩnh và triển khai GitHub Pages.
- Hai thư mục bài giảng trong thư mục dự án — Kho MP4 nguồn cho bản local.

## Thư viện & Quyết định kỹ thuật quan trọng (cộng dồn)

- `courses.mjs` là danh mục dùng chung. Khóa 30 ngày có 14 video, bài 02, 05 và 08 có các phần riêng. Khóa nghệ sĩ có 39 bài, đọc từ cả thư mục chính và thư mục con. Bài 10 dùng một trong hai MP4 cùng SHA-256.
- `server.mjs` lắng nghe qua loopback và hỗ trợ HTTP Range. Cửa sổ học dùng `<dialog>` và `<video>`. Đóng hoặc nhấn Esc sẽ dừng phát, gỡ nguồn và trả tiêu điểm về bài vừa mở.
- Trình đọc dùng PDF.js 6.5.438 đi kèm dự án. Các trang PDF được kết xuất khi gần vùng đang xem. Đã kiểm tra bằng chuột, bàn phím và cảm ứng mô phỏng trên Chrome.
- Bản Pages tải MP4 khi mở bài từ [GitHub Release `videos-v1`](https://github.com/yazfboy/TangaiDaicuong/releases/tag/videos-v1). 53 tệp Release khớp SHA-256 với nguồn local. Gói Pages chỉ chứa tài nguyên web và PDF.

## Mock tạm / Nợ kỹ thuật / Điểm lệch `PLAN.md`

- Không có mock tạm hoặc điểm lệch kế hoạch đã ghi nhận.
- QA Phase 1 ghi nhận `[NGOÀI AC]` cho URL không tồn tại. Máy chủ local trả HTTP 404 với nội dung rỗng.
