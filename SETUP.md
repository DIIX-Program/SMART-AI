# SmartCV AI - Hướng dẫn Setup

## 🚀 Tính năng đã được thêm

### ✅ Authentication & Database
- **NextAuth.js** với hỗ trợ Google, GitHub và Credentials
- **Prisma ORM** với PostgreSQL
- **Bcrypt** để mã hóa mật khẩu
- **Session management** với JWT

### ✅ API Routes
- `/api/auth/[...nextauth]` - NextAuth.js endpoints
- `/api/auth/register` - Đăng ký tài khoản
- `/api/cv` - CRUD operations cho CV
- `/api/cv/[id]` - Quản lý CV cụ thể

### ✅ Pages & Components
- `/auth/signin` - Trang đăng nhập
- `/auth/signup` - Trang đăng ký
- `/dashboard` - Quản lý CV
- **Navbar** với user menu và authentication state
- **AuthProvider** để wrap toàn bộ app

## 🛠 Setup Instructions

### 1. Cài đặt Database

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

### 2. Cấu hình Environment Variables

Tạo file `.env` trong thư mục `smartcv-ai/`:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/smartcv_ai?schema=public"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# OAuth Providers (Optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
```

### 3. Setup OAuth Providers (Optional)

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

### 4. Chạy Database Migration

```bash
# Generate Prisma client
npx prisma generate

# Run database migration
npx prisma migrate dev --name init

# (Optional) Seed database
npx prisma db seed
```

### 5. Chạy ứng dụng

```bash
npm run dev
```

## 📁 Cấu trúc Database

### User Model
```prisma
model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  password      String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  accounts Account[]
  sessions Session[]
  cvs      CV[]
}
```

### CV Model
```prisma
model CV {
  id          String   @id @default(cuid())
  title       String
  content     Json     // Store CV data as JSON
  isPublic    Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

## 🔐 Authentication Flow

1. **Sign Up**: User đăng ký với email/password hoặc OAuth
2. **Sign In**: User đăng nhập và nhận JWT token
3. **Session**: NextAuth.js quản lý session tự động
4. **Protected Routes**: Sử dụng `useSession()` để check authentication

## 🎨 UI Features

### Navbar với Authentication
- Hiển thị user avatar và name khi đã đăng nhập
- Dropdown menu với Dashboard, Tạo CV mới, Đăng xuất
- Mobile responsive với hamburger menu

### Dashboard
- Danh sách tất cả CV của user
- Actions: Xem, Sửa, Xóa
- Tạo CV mới
- Hiển thị trạng thái public/private

### Auth Pages
- Beautiful signin/signup forms
- Social login buttons (Google, GitHub)
- Form validation và error handling
- Responsive design

## 🚀 Next Steps

1. **Setup database** theo hướng dẫn trên
2. **Configure OAuth** nếu muốn sử dụng social login
3. **Test authentication** bằng cách đăng ký và đăng nhập
4. **Tạo CV đầu tiên** và test CRUD operations
5. **Deploy** lên Vercel với database cloud

## 🔧 Troubleshooting

### Database Connection Issues
- Kiểm tra DATABASE_URL trong `.env`
- Đảm bảo PostgreSQL đang chạy
- Test connection với `npx prisma db pull`

### Authentication Issues
- Kiểm tra NEXTAUTH_SECRET đã được set
- Verify OAuth credentials
- Check callback URLs

### Build Issues
- Chạy `npm install` để cài đặt dependencies
- Check TypeScript errors với `npm run build`
- Verify Prisma client với `npx prisma generate`

## 📞 Support

Nếu gặp vấn đề, hãy kiểm tra:
1. Console logs trong browser
2. Terminal output khi chạy `npm run dev`
3. Database connection status
4. Environment variables configuration
