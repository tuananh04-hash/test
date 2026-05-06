# 📋 User Management System - Fullstack Docker

Hệ thống quản lý người dùng (User Management) được xây dựng với **Node.js**, **React**, **MySQL**, và **Docker**.

## 📦 Công nghệ sử dụng

### Backend
- **Express.js** - Web framework
- **Sequelize** - ORM for MySQL
- **MySQL** - Database
- **Cors** - Cross-origin resource sharing
- **Dotenv** - Environment variables
- **Nodemon** - Development hot-reload

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Orchestration

---

## 🚀 Hướng dẫn cài đặt và chạy

### 1. Yêu cầu hệ thống
- Docker & Docker Compose
- Node.js 18+ (nếu chạy local)

### 2. Clone dự án
```bash
cd d:\thực tập
```

### 3. Chạy với Docker Compose
```bash
docker-compose up -d
```

### 4. Truy cập ứng dụng
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Database**: localhost:3306

### 5. Dừng ứng dụng
```bash
docker-compose down
```

---

## 📁 Cấu trúc dự án

```
docker-compose.yml              # Docker Compose config
.env.backend                     # Backend environment variables
.env.frontend                    # Frontend environment variables
.gitignore                       # Git ignore rules

backend/
├── src/
│   ├── app.js                  # Express app entry
│   ├── config/
│   │   └── db.js               # Database connection
│   ├── models/
│   │   ├── index.js            # Model exports
│   │   └── userModel.js        # User model (🆕 FIXED)
│   ├── controllers/
│   │   └── userController.js   # API handlers
│   ├── services/
│   │   └── userService.js      # Business logic
│   ├── router/
│   │   └── userRoutes.js       # Route definitions
│   └── utils/
│       ├── asyncHandler.js     # Error handling wrapper
│       └── errorMiddleware.js  # Error middleware
├── Dockerfile                   # Docker config for backend
└── package.json                # Dependencies

frontend/
├── src/
│   ├── main.jsx                # React entry
│   ├── App.jsx                 # Main component
│   ├── index.css               # Global styles (🔧 UPDATED)
│   ├── api/
│   │   └── axios.js            # API client config
│   └── components/
│       ├── UserForm.jsx        # User form component
│       └── UserList.jsx        # User list component (🔧 UPDATED)
├── index.html                   # HTML entry
├── vite.config.js              # Vite config (🆕 CREATED)
├── tailwind.config.js          # Tailwind config (🆕 CREATED)
├── postcss.config.js           # PostCSS config (🆕 CREATED)
├── Dockerfile                  # Docker config for frontend
└── package.json                # Dependencies (🔧 UPDATED)
```

---

## 🐛 Lỗi đã được sửa

| Lỗi | Nguyên nhân | Cách sửa |
|-----|-----------|---------|
| ❌ Thiếu User Model | Backend không có Sequelize model | ✅ Tạo `backend/src/models/userModel.js` |
| ❌ Import models sai | `userController.js` require file không tồn tại | ✅ Tạo `backend/src/models/index.js` |
| ❌ Tailwind CSS không hoạt động | Dùng CDN thay vì build process | ✅ Cấu hình Tailwind, PostCSS, thêm vite.config.js |
| ❌ Delete user không hoạt động | UserList button không gọi API | ✅ Thêm handleDelete function với API call |
| ❌ CSS không áp dụng | Không import Tailwind directives | ✅ Cập nhật index.css |
| ❌ Thiếu .env files | Không có file cấu hình | ✅ Tạo `.env.backend` và `.env.frontend` |

---

## 📝 API Endpoints

### Users
- `GET /api/users` - Lấy tất cả người dùng
- `GET /api/users/:id` - Lấy chi tiết 1 người dùng
- `POST /api/users` - Tạo người dùng mới
- `PUT /api/users/:id` - Cập nhật người dùng
- `DELETE /api/users/:id` - Xóa người dùng

### Request Body Example
```json
{
  "name": "Nguyễn Văn A",
  "email": "a@gmail.com"
}
```

---

## 🔐 Bảo mật

### Database Credentials
- **Default User**: root
- **Default Password**: password123
- **Database**: user_management

⚠️ **GHI CHÚ**: Đây chỉ là default cho phát triển. Trong production, **phải đổi mật khẩu** và sử dụng file `.env.local` không được commit vào git.

---

## 🛠️ Development

### Backend Development
```bash
cd backend
npm install
npm run dev  # Chạy với nodemon (hot-reload)
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev  # Chạy Vite dev server
```

---

## 📚 Tìm hiểu thêm

- [Express.js Docs](https://expressjs.com)
- [Sequelize Docs](https://sequelize.org)
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Docker Docs](https://docs.docker.com)

---

## ✨ Một số lưu ý

1. Khi backend start, nó sẽ tự động:
   - Kết nối đến MySQL (retry nếu chưa ready)
   - Sync models với database
   - Tạo table `users`

2. Frontend sử dụng proxy configuration trong vite.config.js để gọi backend API

3. Tất cả requests từ frontend được gửi qua axios instance với baseURL được cấu hình

---

## 🎯 Tiếp theo

- [ ] Thêm validation cho email (unique check)
- [ ] Thêm authentication & authorization
- [ ] Thêm pagination cho danh sách users
- [ ] Thêm search/filter functionality
- [ ] Thêm unit tests
- [ ] Thêm API documentation (Swagger)

---

**Dự án được hoàn thiện ✅**
