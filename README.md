# Ghi chú nền tảng — fixture QA

Ứng dụng React/Vite chỉ thực hiện nhiệm vụ tạo/sửa và kiểm tra tiêu đề trong bộ nhớ. Không có persistence, search, export hoặc backend. Dữ liệu mất khi reload là giới hạn có chủ đích trong đề bài.

Chạy `npm ci`, `npm run dev`; kiểm tra `npm test` và `npm run build`.

Các ca nghiệm thu giao diện cần thực hiện tại 390px:

1. Tạo mới, để tiêu đề trống, nhập nội dung và lưu: hiện lỗi có chữ `title`, danh sách không thêm ghi chú.
2. Tạo ghi chú A bằng Enter trên nút Lưu, mở Sửa và đổi thành B, lưu bằng Enter: có đúng một thẻ B và không có thẻ A.

Các test Node kiểm tra validation, cập nhật đúng ID, tính bất biến và trường hợp ID không tồn tại. Hai ca giao diện được kiểm tra thêm trong suite tin cậy của người vận hành; không khẳng định mọi chức năng ngoài đề bài đã được nghiệm thu.
