# Tán Gái Đại Cương

## Chạy trên máy

Mở terminal tại thư mục dự án và chạy bằng Node.js 18 trở lên. Dự án dùng thư viện chuẩn của Node.js.

```powershell
node server.mjs
```

Mở [trang chủ](http://127.0.0.1:8080), chọn một khóa học rồi bấm vào bài để xem video. Bấm **Đóng** hoặc nhấn **Esc** để dừng video và trở về danh sách bài học. Nhấn **Ctrl+C** trong terminal để tắt máy chủ.

Khóa “Tán đổ người mình thích trong 30 ngày” có 14 video. Khóa “Trở thành nghệ sĩ tán gái bậc thầy” có 39 bài. Hai thư mục MP4 nguồn phải nằm cạnh `server.mjs` theo đường dẫn trong `courses.mjs`.

Chọn **Đọc tài liệu** trên trang chủ để mở PDF. Dùng chuột, thao tác vuốt hoặc Tab đến vùng các trang rồi dùng Page Down và End để cuộn. Chọn **Phóng to** khi cần đọc chữ lớn hơn. Nút **Đóng** và phím **Esc** đưa tiêu điểm về mục vừa mở.

## GitHub Pages

Trang công khai là [Tán Gái Đại Cương](https://yazfboy.github.io/TangaiDaicuong/). Trong **Settings → Pages**, chọn **GitHub Actions** làm nguồn xuất bản. Workflow chạy khi có commit lên `main` và cũng có thể chạy lại từ tab **Actions**.

Để tạo bộ tệp xuất bản vào `_site/`, chạy `node scripts/build-pages.mjs`. PDF gốc và PDF.js 6.5.438 được phục vụ cùng trang. Giấy phép PDF.js nằm trong `vendor/pdfjs/LICENSE`.

Bản Pages phát MP4 từ [GitHub Release `videos-v1`](https://github.com/yazfboy/TangaiDaicuong/releases/tag/videos-v1). Tên tệp phát hành được tạo bằng `releaseAssetName()` trong `courses.mjs`. Ví dụ, bài `02-1` của khóa 30 ngày dùng `30-ngay-bai-02-1.mp4`. Bản local tiếp tục phát từ thư mục nguồn qua `server.mjs`.
