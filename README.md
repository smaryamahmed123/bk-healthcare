# Bk Healthcare - Clinic Website

A modern, full-stack healthcare clinic website built with the MERN stack featuring appointment booking, prescription uploads, blog management, and an admin dashboard.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green) ![Vite](https://img.shields.io/badge/Build-Vite-purple) ![MUI](https://img.shields.io/badge/UI-Material--UI-blue)

## Features

- **Home Page** - Image slider, feature highlights, doctor preview, CTA sections
- **About Us** - Company story, stats, core values, mission statement
- **Our Doctors** - Dynamic doctor listing from database
- **Book Appointment** - Online appointment booking form (stored in MongoDB)
- **Blog** - Blog listing with detail view, categories
- **Contact Us** - Contact form with info display
- **Prescription Upload** - File upload for prescriptions & medicine ordering
- **Privacy Policy** - Comprehensive privacy policy page
- **Admin Dashboard** - Full CMS panel to manage all content

## Tech Stack

| Layer     | Technology                         |
| --------- | ---------------------------------- |
| Frontend  | React 19 + Vite + Material UI (MUI) |
| Backend   | Node.js + Express.js               |
| Database  | MongoDB + Mongoose                 |
| Auth      | JWT + bcryptjs                     |
| File Upload | Multer                           |

## Project Structure

```
bk-healthcare/
├── client/                    # React frontend (Vite)
│   ├── src/
│   │   ├── api/               # Axios config
│   │   ├── components/        # Navbar, Footer
│   │   ├── context/           # Auth context
│   │   ├── pages/             # All public pages
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Appointment.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Prescription.jsx
│   │   │   ├── Privacy.jsx
│   │   │   └── admin/         # Admin dashboard pages
│   │   │       ├── AdminLogin.jsx
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── ManageDoctors.jsx
│   │   │       ├── ManageBlogs.jsx
│   │   │       ├── ViewAppointments.jsx
│   │   │       ├── ViewPrescriptions.jsx
│   │   │       └── ViewContacts.jsx
│   │   ├── theme.js           # MUI theme config
│   │   ├── App.jsx            # Main app + routing
│   │   └── main.jsx           # Entry point
│   └── package.json
├── server/                    # Express backend
│   ├── models/                # Mongoose schemas
│   │   ├── User.js
│   │   ├── Doctor.js
│   │   ├── Appointment.js
│   │   ├── Blog.js
│   │   ├── Contact.js
│   │   └── Prescription.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── doctors.js
│   │   ├── appointments.js
│   │   ├── blogs.js
│   │   ├── contact.js
│   │   └── prescriptions.js
│   ├── middleware/            # JWT auth middleware
│   │   └── auth.js
│   ├── uploads/               # Uploaded files
│   ├── index.js               # Server entry point
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local or cloud) - [MongoDB Atlas (free)](https://www.mongodb.com/atlas)

### 1. Clone the Repository

```bash
git clone https://github.com/smaryamahmed123/bk-healthcare.git
cd bk-healthcare
```

### 2. Set Up the Backend

```bash
# Navigate to server folder
cd server

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

Edit `server/.env` with your settings:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bk-healthcare
JWT_SECRET=your_secret_key_here
```

> **Using MongoDB Atlas (Cloud)?** Replace `MONGODB_URI` with your Atlas connection string:
> `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/bk-healthcare`

### 3. Set Up the Frontend

```bash
# Navigate to client folder (from project root)
cd client

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

The default `client/.env` works for local development:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Run the Application

Open **two terminal windows**:

**Terminal 1 - Start Backend:**

```bash
cd server
npm run dev
```

**Terminal 2 - Start Frontend:**

```bash
cd client
npm run dev
```

The app will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## Admin Dashboard

Access the admin panel at: **http://localhost:5173/admin/login**

**Default credentials:**
- Username: `admin`
- Password: `admin123`

> Change the password after first login by updating the database.

### Admin Features:
- **Dashboard** - Overview with counts
- **Doctors** - Add, edit, delete doctors with photo upload
- **Blog Posts** - Create, edit, delete blog articles with cover images
- **Appointments** - View and manage appointment statuses (pending/confirmed/cancelled)
- **Prescriptions** - View uploaded prescriptions, update processing status
- **Contact Messages** - View messages from the contact form

## API Endpoints

| Method | Endpoint                        | Auth | Description                |
| ------ | ------------------------------- | ---- | -------------------------- |
| POST   | `/api/auth/login`               | No   | Admin login                |
| GET    | `/api/auth/me`                  | Yes  | Verify token               |
| GET    | `/api/doctors`                  | No   | List all doctors           |
| POST   | `/api/doctors`                  | Yes  | Add a doctor               |
| PUT    | `/api/doctors/:id`              | Yes  | Update a doctor            |
| DELETE | `/api/doctors/:id`              | Yes  | Delete a doctor            |
| POST   | `/api/appointments`             | No   | Book an appointment        |
| GET    | `/api/appointments`             | Yes  | List all appointments      |
| PUT    | `/api/appointments/:id/status`  | Yes  | Update appointment status  |
| GET    | `/api/blogs`                    | No   | List published blogs       |
| GET    | `/api/blogs/:id`                | No   | Get a single blog          |
| POST   | `/api/blogs`                    | Yes  | Create a blog post         |
| PUT    | `/api/blogs/:id`                | Yes  | Update a blog post         |
| DELETE | `/api/blogs/:id`                | Yes  | Delete a blog post         |
| POST   | `/api/contact`                  | No   | Submit contact form        |
| GET    | `/api/contact`                  | Yes  | List all messages          |
| POST   | `/api/prescriptions`            | No   | Upload a prescription      |
| GET    | `/api/prescriptions`            | Yes  | List all prescriptions     |

## Editing Content

### To Add/Edit Doctors:
1. Log in to admin panel (`/admin/login`)
2. Go to "Doctors" section
3. Click "Add Doctor" or the edit icon
4. Fill in details and optionally upload a photo

### To Add/Edit Blog Posts:
1. Log in to admin panel
2. Go to "Blog Posts" section
3. Click "New Blog Post"
4. Add title, content, category, and cover image

### To Change Website Text/Colors:
- **Theme colors**: Edit `client/src/theme.js`
- **Navbar links**: Edit `client/src/components/Navbar.jsx`
- **Footer content**: Edit `client/src/components/Footer.jsx`
- **Homepage slides**: Edit the `slides` array in `client/src/pages/Home.jsx`

## Deployment

### Frontend (Vercel / Netlify)

1. Build the frontend:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the `dist` folder to Vercel or Netlify
3. Set the environment variable `VITE_API_URL` to your deployed backend URL

### Backend (Railway / Render / VPS)

1. Deploy the `server` folder
2. Set environment variables:
   - `PORT` (usually auto-assigned)
   - `MONGODB_URI` (your MongoDB Atlas connection string)
   - `JWT_SECRET` (a strong random secret)

## License

MIT
