# 🔐 Mini User Management System

A full-stack user management application with role-based access control (RBAC), built for the Purple Merit Technologies Backend Intern Assessment.

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![React](https://img.shields.io/badge/React-18.x-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Features

### Authentication & Security
- ✅ JWT-based authentication with secure token management
- ✅ Password hashing with bcrypt (salt rounds: 12)
- ✅ Role-based access control (Admin/User)
- ✅ Input validation using Joi
- ✅ Global error handling middleware
- ✅ Protected routes with middleware guards

### Admin Features
- 📊 View all users with pagination (10 per page)
- 🔄 Activate/Deactivate user accounts
- 👥 User role management

### User Features
- 👤 View own profile
- ✏️ Update name and email
- 🔒 Change password securely

## 📁 Project Structure

```
mini-user-management/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # Auth context provider
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   ├── hooks/          # Custom React hooks
│   │   └── utils/          # Helper functions
│   ├── package.json
│   └── tailwind.config.js
│
├── server/                 # Node.js Backend
│   ├── config/             # Database & app config
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Auth & validation middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── utils/              # Helper utilities
│   ├── validators/         # Joi validation schemas
│   ├── app.js              # Express app setup
│   └── server.js           # Entry point
│
├── .env.example            # Environment variables template
└── README.md
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Tailwind CSS, React Router v6 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT (jsonwebtoken), bcrypt |
| **Validation** | Joi |
| **HTTP Client** | Axios |

## ⚡ Quick Start

### Prerequisites
- Node.js 18.x or higher
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/mini-user-management.git
cd mini-user-management
```

2. **Setup Backend**
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

3. **Setup Frontend**
```bash
cd ../client
npm install
```

4. **Start Development Servers**

Backend (from `/server`):
```bash
npm run dev
```

Frontend (from `/client`):
```bash
npm run dev
```

## 🔧 Environment Variables

### Server (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/user_management
JWT_SECRET=your_super_secure_jwt_secret_key_here
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

### Client (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/signup` | Register new user | Public |
| POST | `/api/auth/login` | User login | Public |
| POST | `/api/auth/logout` | User logout | Protected |
| GET | `/api/auth/me` | Get current user | Protected |

### User Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/users/profile` | Get own profile | User |
| PUT | `/api/users/profile` | Update profile | User |
| PUT | `/api/users/change-password` | Change password | User |

### Admin Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/admin/users` | Get all users (paginated) | Admin |
| PATCH | `/api/admin/users/:id/status` | Toggle user status | Admin |
| DELETE | `/api/admin/users/:id` | Delete user | Admin |

## 🔐 Security Features

- **Password Requirements**: Min 8 chars, uppercase, lowercase, number, special char
- **JWT Tokens**: Secure, HTTP-only cookie option available
- **Input Sanitization**: All inputs validated with Joi
- **Rate Limiting**: Protection against brute force attacks
- **CORS**: Configured for production deployment

## 🚢 Deployment

### Backend (Render)
1. Create new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables

### Frontend (Vercel)
1. Import project on Vercel
2. Set framework preset to Vite
3. Add `VITE_API_URL` environment variable
4. Deploy!

## 📝 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": "ERROR_CODE",
    "details": []
  }
}
```

## 👤 Default Admin Account

For testing purposes, seed the database with:
```bash
cd server
npm run seed
```

Default admin credentials:
- Email: `admin@purplemerit.com`
- Password: `Admin@123`

## 📜 License

This project is licensed under the MIT License.

---

**Built with ❤️ for Purple Merit Technologies Backend Intern Assessment**
