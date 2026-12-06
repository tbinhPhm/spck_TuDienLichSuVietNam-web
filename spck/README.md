# Chạy website và chatbox AI

Tất cả lệnh và cấu hình máy chủ đặt trong thư mục `spck`.

1. Mở terminal tại thư mục `spck`.
2. Sao chép `.env.example` thành `.env` và điền `GROQ_API_KEY`, `BACKUP_API_KEY`.
3. Chạy `npm start`.
4. Mở `http://localhost:3000`.

Groq là API chính; khi Groq lỗi, máy chủ thử API dự phòng tương thích OpenAI. Các API key chỉ được máy chủ đọc từ `.env`.
