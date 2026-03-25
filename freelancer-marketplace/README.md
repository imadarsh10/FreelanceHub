# 🚀 FreelanceHub - Freelancer Marketplace

A full-stack **Freelancer Marketplace** application built with **Microservices Architecture**, similar to platforms like Fiverr. Freelancers can post gigs, clients can browse and place orders, and both receive real-time notifications.

---

## 📁 Project Structure

```
freelancer-marketplace/
│
├── frontend/                  # React + Vite Frontend
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── assets/images/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   └── GigCard.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── BrowseGigs.jsx
│       │   ├── AddGig.jsx
│       │   ├── GigDetails.jsx
│       │   ├── Orders.jsx
│       │   └── Profile.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── main.jsx
│       └── App.css
│
├── api-gateway/               # API Gateway Service (Port 5000)
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── routes/
│   │   └── gatewayRoutes.js
│   └── config/
│       └── gatewayConfig.js
│
├── user-service/              # User Service (Port 5001)
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── routes/
│   │   └── userRoutes.js
│   ├── controller/
│   │   └── userController.js
│   ├── models/
│   │   └── userModel.js
│   └── config/
│       └── db.js
│
├── gig-service/               # Gig Service (Port 5002)
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── routes/
│   │   └── gigRoutes.js
│   ├── controller/
│   │   └── gigController.js
│   ├── models/
│   │   └── gigModel.js
│   └── config/
│       └── db.js
│
├── order-service/             # Order Service (Port 5003)
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── routes/
│   │   └── orderRoutes.js
│   ├── controller/
│   │   └── orderController.js
│   ├── models/
│   │   └── orderModel.js
│   └── config/
│       └── db.js
│
├── notification-service/      # Notification Service (Port 5004)
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── services/
│   │   └── emailService.js
│   └── config/
│       └── notificationConfig.js
│
├── docker-compose.yml
└── README.md
```

---

## 🏗️ Microservices Overview

| Service | Port | Description |
|---------|------|-------------|
| **API Gateway** | 5000 | Routes all frontend requests to appropriate microservices |
| **User Service** | 5001 | User registration, login, profiles, JWT authentication |
| **Gig Service** | 5002 | Create/manage gigs, categories, search, reviews |
| **Order Service** | 5003 | Place orders, milestones, delivery tracking |
| **Notification Service** | 5004 | In-app notifications, email alerts |
| **Frontend** | 3000 | React + Vite UI |

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite, React Router, Axios, React Icons, React Toastify
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens), bcryptjs
- **API Gateway:** http-proxy-middleware
- **Email:** Nodemailer
- **Containerization:** Docker, Docker Compose

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or Atlas URI)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd freelancer-marketplace
```

2. **Install dependencies for each service**
```bash
cd user-service && npm install && cd ..
cd gig-service && npm install && cd ..
cd order-service && npm install && cd ..
cd notification-service && npm install && cd ..
cd api-gateway && npm install && cd ..
cd frontend && npm install && cd ..
```

3. **Configure environment variables**
   - Each service has a `.env` file with default values
   - Update MongoDB URIs if using a remote database
   - Update email credentials in `notification-service/.env`

4. **Start all services** (each in a separate terminal)
```bash
# Terminal 1 - User Service
cd user-service && npm run dev

# Terminal 2 - Gig Service
cd gig-service && npm run dev

# Terminal 3 - Order Service
cd order-service && npm run dev

# Terminal 4 - Notification Service
cd notification-service && npm run dev

# Terminal 5 - API Gateway
cd api-gateway && npm run dev

# Terminal 6 - Frontend
cd frontend && npm run dev
```

5. **Open the app**
   - Frontend: http://localhost:3000
   - API Gateway: http://localhost:5000

### Docker (Alternative)
```bash
docker-compose up --build
```

---

## 📌 API Endpoints

### User Service (`/api/users`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register a new user |
| POST | `/login` | Login user |
| GET | `/profile/:id` | Get user profile |
| PUT | `/profile/:id` | Update user profile |
| GET | `/freelancers` | Get all freelancers |

### Gig Service (`/api/gigs`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` | Create a gig (freelancer only) |
| GET | `/` | Get all gigs (with search/filter/sort) |
| GET | `/:id` | Get gig details |
| GET | `/freelancer/:id` | Get gigs by freelancer |
| PUT | `/:id` | Update a gig |
| DELETE | `/:id` | Delete a gig |
| POST | `/:id/reviews` | Add a review |

### Order Service (`/api/orders`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` | Create an order |
| GET | `/user/:userId` | Get orders by user |
| GET | `/:id` | Get order details |
| PUT | `/:id/status` | Update order status |
| PUT | `/:id/milestones/:mid` | Update milestone |

### Notification Service (`/api/notifications`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` | Create notification |
| GET | `/user/:userId` | Get user notifications |
| PUT | `/:id/read` | Mark as read |
| PUT | `/user/:userId/read-all` | Mark all as read |
| GET | `/user/:userId/unread-count` | Get unread count |

---

## 👥 Team

- **Student Name** — Full Stack Developer

---

## 📝 License

This project is for educational purposes only.
