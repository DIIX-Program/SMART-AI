# SmartCV AI - Hướng dẫn Setup Hoàn Chỉnh

## 🚀 Tính năng đã hoàn thiện

### ✅ Authentication & Database
- **NextAuth.js** với hỗ trợ Google, GitHub và Credentials
- **Prisma ORM** với PostgreSQL
- **Bcrypt** để mã hóa mật khẩu
- **Session management** với JWT

### ✅ CV Creation & Management
- **Form đầy đủ** với 5 bước: Thông tin cá nhân, Kinh nghiệm, Học vấn, Kỹ năng, AI Tạo CV
- **Chỉnh sửa CV** sau khi tạo với tính năng edit
- **Xem trước CV** real-time
- **Lưu và tải CV** PDF
- **Dashboard** quản lý tất cả CV

### ✅ AI Integration
- **Gemini AI** để tạo CV tự động
- **Tối ưu hóa nội dung** CV
- **Tạo mô tả chuyên nghiệp**
- **Đề xuất kỹ năng** phù hợp

### ✅ API Routes
- `/api/auth/[...nextauth]` - NextAuth.js endpoints
- `/api/auth/register` - Đăng ký tài khoản
- `/api/cv` - CRUD operations cho CV
- `/api/cv/[id]` - Quản lý CV cụ thể
- `/api/ai` - AI generation

### ✅ Pages & Components
- `/auth/signin` - Trang đăng nhập
- `/auth/signup` - Trang đăng ký
- `/dashboard` - Quản lý CV
- `/create` - Tạo CV với form đầy đủ
- `/preview` - Xem trước CV
- `/templates` - Chọn mẫu CV
- **Navbar** với user menu và authentication state
- **AuthProvider** để wrap toàn bộ app

## 🛠 Setup Instructions

### 1. Cài đặt Dependencies

```bash
cd smartcv-ai
npm install
```

### 2. Cài đặt Database

#### Option A: PostgreSQL Local
```bash
# Cài đặt PostgreSQL
# Windows: Download từ https://www.postgresql.org/download/windows/
# macOS: brew install postgresql
# Ubuntu: sudo apt install postgresql postgresql-contrib

# Tạo database
createdb smartcv_ai
```

#### Option B: PostgreSQL Cloud (Recommended)
- Sử dụng **Supabase** (miễn phí): https://supabase.com
- Hoặc **Railway**: https://railway.app
- Hoặc **Neon**: https://neon.tech

### 3. Cấu hình Environment Variables

Tạo file `.env` trong thư mục `smartcv-ai/`:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/smartcv_ai?schema=public"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-this-in-production"

# Gemini AI
GEMINI_API_KEY="your-gemini-api-key-here"

# OAuth Providers (Optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
```

### 4. Setup Gemini AI

1. Truy cập [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Tạo API key mới
3. Copy API key vào `.env` file

### 5. Setup OAuth Providers (Optional)

#### Google OAuth
1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới hoặc chọn project hiện có
3. Enable Google+ API
4. Tạo OAuth 2.0 credentials
5. Thêm `http://localhost:3000/api/auth/callback/google` vào Authorized redirect URIs
6. Copy Client ID và Client Secret vào `.env`

#### GitHub OAuth
1. Truy cập [GitHub Developer Settings](https://github.com/settings/developers)
2. Tạo New OAuth App
3. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Copy Client ID và Client Secret vào `.env`

### 6. Chạy Database Migration

```bash
# Generate Prisma client
npx prisma generate

# Run database migration
npx prisma migrate dev --name init
```

### 7. Chạy ứng dụng

```bash
npm run dev
```

## 🎯 Cách sử dụng

### Tạo CV mới
1. Đăng nhập vào hệ thống
2. Vào `/create` để tạo CV mới
3. Điền thông tin qua 5 bước:
   - **Bước 1**: Thông tin cá nhân (tên, email, số điện thoại, địa chỉ)
   - **Bước 2**: Kinh nghiệm làm việc (có thể thêm nhiều kinh nghiệm)
   - **Bước 3**: Học vấn (bằng cấp, trường học, GPA)
   - **Bước 4**: Kỹ năng và thành tựu
   - **Bước 5**: AI tạo CV tự động
4. Xem trước CV và lưu

### Chỉnh sửa CV
1. Vào Dashboard (`/dashboard`)
2. Click "Sửa" trên CV muốn chỉnh sửa
3. Chỉnh sửa thông tin trong form
4. Lưu thay đổi

### AI Generator
1. Trong bước 5 của tạo CV, hoặc vào `/templates`
2. Điền thông tin cơ bản
3. Click "Tạo CV với AI"
4. AI sẽ tự động tạo CV hoàn chỉnh

## 🔧 Troubleshooting

### Database Connection Issues
- Kiểm tra DATABASE_URL trong `.env`
- Đảm bảo PostgreSQL đang chạy
- Test connection với `npx prisma db pull`

### Authentication Issues
- Kiểm tra NEXTAUTH_SECRET đã được set
- Verify OAuth credentials
- Check callback URLs

### AI Generation Issues
- Kiểm tra GEMINI_API_KEY đã được set
- Verify API key có quyền truy cập Gemini API
- Check network connection

### Build Issues
- Chạy `npm install` để cài đặt dependencies
- Check TypeScript errors với `npm run build`
- Verify Prisma client với `npx prisma generate`

## 📱 Features Overview

### Form Tạo CV
- **5 bước** tạo CV hoàn chỉnh
- **Real-time preview** CV
- **Thêm/xóa** kinh nghiệm, học vấn, kỹ năng
- **Validation** form đầy đủ

### AI Integration
- **Gemini AI** tạo CV tự động
- **Tối ưu hóa** nội dung CV
- **Đề xuất** kỹ năng phù hợp
- **Tối ưu ATS** keywords

### Dashboard
- **Quản lý** tất cả CV
- **Xem/Sửa/Xóa** CV
- **Trạng thái** public/private
- **Tìm kiếm** CV

### Preview & Export
- **Xem trước** CV đẹp mắt
- **Tải PDF** CV
- **Chia sẻ** CV
- **Responsive** design

## 🚀 Next Steps

1. **Setup database** theo hướng dẫn trên
2. **Configure Gemini AI** với API key
3. **Test authentication** bằng cách đăng ký và đăng nhập
4. **Tạo CV đầu tiên** và test tất cả tính năng
5. **Deploy** lên Vercel với database cloud

## 📞 Support

Nếu gặp vấn đề, hãy kiểm tra:
1. Console logs trong browser
2. Terminal output khi chạy `npm run dev`
3. Database connection status
4. Environment variables configuration
5. Gemini API key validity
