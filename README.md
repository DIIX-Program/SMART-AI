# 🚀 SmartCV AI - Ứng dụng tạo CV thông minh

Ứng dụng tạo CV chuyên nghiệp với AI, cho phép người dùng nhập thông tin và tạo CV hoàn chỉnh với khả năng chỉnh sửa đầy đủ.

## ✨ Tính năng chính

### 🎯 Tạo CV hoàn chỉnh
- **Form 5 bước**: Thông tin cá nhân → Kinh nghiệm → Học vấn → Kỹ năng → AI Tạo CV
- **Chỉnh sửa linh hoạt**: Thêm/xóa kinh nghiệm, học vấn, kỹ năng
- **Xem trước real-time**: Xem CV ngay khi nhập thông tin
- **Lưu và quản lý**: Dashboard quản lý tất cả CV

### 🤖 AI Integration
- **Gemini AI**: Tạo CV tự động dựa trên thông tin nhập vào
- **Tối ưu hóa**: Nội dung CV được AI tối ưu cho ATS
- **Đề xuất thông minh**: Kỹ năng và mô tả phù hợp với vị trí

### 🔐 Authentication
- **NextAuth.js**: Đăng nhập với Google, GitHub, hoặc email/password
- **Bảo mật**: Mã hóa mật khẩu với bcrypt
- **Session management**: Quản lý phiên đăng nhập

### 📱 UI/UX
- **Responsive**: Hoạt động mượt mà trên mọi thiết bị
- **Dark mode**: Hỗ trợ chế độ tối
- **Modern design**: Giao diện đẹp mắt với Tailwind CSS

## 🛠 Cài đặt và chạy

### 1. Clone repository
```bash
git clone <repository-url>
cd smartcv-ai
```

### 2. Cài đặt dependencies
```bash
npm install --legacy-peer-deps
```

### 3. Setup Database
Tạo file `.env` trong thư mục `smartcv-ai/`:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/smartcv_ai?schema=public"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Gemini AI
GEMINI_API_KEY="your-gemini-api-key-here"

# OAuth (Optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
```

### 4. Setup Database
```bash
# Generate Prisma client
npx prisma generate

# Run migration
npx prisma migrate dev --name init
```

### 5. Chạy ứng dụng
```bash
npm run dev
```

Truy cập: http://localhost:3000

## 🎯 Cách sử dụng

### Tạo CV mới
1. **Đăng ký/Đăng nhập** vào hệ thống
2. Vào **"Tạo CV"** từ menu
3. **Điền thông tin** qua 5 bước:
   - **Bước 1**: Thông tin cá nhân (tên, email, số điện thoại, địa chỉ)
   - **Bước 2**: Kinh nghiệm làm việc (có thể thêm nhiều)
   - **Bước 3**: Học vấn (bằng cấp, trường học, GPA)
   - **Bước 4**: Kỹ năng và thành tựu
   - **Bước 5**: AI tạo CV tự động
4. **Xem trước** và **Lưu CV**

### Chỉnh sửa CV
1. Vào **Dashboard**
2. Click **"Sửa"** trên CV muốn chỉnh sửa
3. **Chỉnh sửa** thông tin trong form
4. **Lưu** thay đổi

### AI Generator
- Trong **bước 5** của tạo CV
- Hoặc vào **"Templates"** → **"Sử dụng AI Generator"**
- **Điền thông tin** cơ bản
- Click **"Tạo CV với AI"**

## 📁 Cấu trúc dự án

```
smartcv-ai/
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   ├── auth/          # Authentication pages
│   │   ├── create/        # CV creation page
│   │   ├── dashboard/     # Dashboard page
│   │   ├── preview/      # CV preview page
│   │   └── templates/    # Templates page
│   ├── components/        # React components
│   ├── lib/              # Utilities & configs
│   └── types/            # TypeScript types
├── prisma/
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

## 🔧 API Endpoints

- `POST /api/auth/register` - Đăng ký tài khoản
- `GET /api/cv` - Lấy danh sách CV
- `POST /api/cv` - Tạo CV mới
- `GET /api/cv/[id]` - Lấy CV theo ID
- `PUT /api/cv/[id]` - Cập nhật CV
- `DELETE /api/cv/[id]` - Xóa CV
- `POST /api/ai` - Tạo CV với AI

## 🗄️ Database Schema

### User
- `id`, `name`, `email`, `password`
- `emailVerified`, `image`
- `createdAt`, `updatedAt`

### CV
- `id`, `title`, `content` (JSON)
- `isPublic`, `userId`
- `createdAt`, `updatedAt`

## 🚀 Deploy

### Vercel (Recommended)
1. Push code lên GitHub
2. Connect với Vercel
3. Setup environment variables
4. Deploy

### Environment Variables cho Production
```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"
GEMINI_API_KEY="your-gemini-api-key"
```

## 🐛 Troubleshooting

### Database Issues
- Kiểm tra `DATABASE_URL` trong `.env`
- Chạy `npx prisma generate`
- Chạy `npx prisma migrate dev`

### Authentication Issues
- Kiểm tra `NEXTAUTH_SECRET`
- Verify OAuth credentials
- Check callback URLs

### AI Generation Issues
- Kiểm tra `GEMINI_API_KEY`
- Verify API key permissions
- Check network connection

## 📞 Support

Nếu gặp vấn đề:
1. Kiểm tra console logs
2. Xem terminal output
3. Verify environment variables
4. Check database connection

## 🎉 Hoàn thành!

Bây giờ bạn có một ứng dụng tạo CV hoàn chỉnh với:
- ✅ Form tạo CV đầy đủ 5 bước
- ✅ Chỉnh sửa CV linh hoạt
- ✅ AI tạo CV tự động
- ✅ Dashboard quản lý CV
- ✅ Authentication đầy đủ
- ✅ UI/UX đẹp mắt và responsive

**Chúc bạn sử dụng ứng dụng thành công!** 🚀