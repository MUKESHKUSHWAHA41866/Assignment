 

---

**Test credentials** : email: mukesh@gmail.com      role is patient  Password: Mukesh@123

**Admin**     email: Admin@gmail.com       role is admin , password: Mukesh@123

**if you download and then run this first  changes the base url in frontend in different file like admindashboard and admin view ,Patientdashboard , patient details , upload file** 

**Add env variable in backend**

**and then changes in baseurl in api.js file in frontend**


# 🦷 OralVis — MERN Internship Task

A **MERN** app for patient photo upload, admin annotation, and PDF report generation.

---

## 📌 Project Overview

* **Backend:** Node.js + Express + MongoDB (Mongoose)

  * File storage: Local (`/uploads`, `/reports`)
  * PDF generation: `pdfkit`
  * Authentication: JWT (with httpOnly cookie)

* **Frontend:** React (Vite) + Tailwind + Framer Motion + `react-konva`

  * Axios wrapper (`src/api.js`) for API requests

* **Roles:** `patient`, `admin`

* **Flow:**

  1. Patient registers/logs in
  2. Patient uploads teeth photo + details
  3. Admin logs in, reviews submission
  4. Admin annotates, saves, generates PDF
  5. Patient downloads report

---

## ⚙️ Prerequisites

* [Node.js](https://nodejs.org/) v18+ (or v16+)
* npm or yarn
* MongoDB running locally **or** MongoDB Atlas connection string
* (Optional) AWS S3 bucket for cloud storage

---

## 🔧 Backend — Setup & Run

```bash
cd oralvis-backend
npm install
```

Create `.env` (see [Environment Variables](#-environment-variables-env))

Run in **development** mode:

```bash
npm run dev
```

Run in **production** mode:

```bash
npm start
```

Backend runs on **[http://localhost:5000](http://localhost:5000)**

---

## 🎨 Frontend — Setup & Run

```bash
cd oralvis-frontend
npm install
```

Install **Framer Motion**:

```bash
npm install framer-motion
```

Start frontend dev server:

```bash
npm run dev
```

Frontend runs on **[http://localhost:5173](http://localhost:5173)**
➡️ Ensure `src/api.js` `baseURL = "http://localhost:5000"`

---

## 🔑 Environment Variables (`.env`)

Create `.env` inside `oralvis-backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/oralvis   # or your MongoDB Atlas string
JWT_SECRET=your_jwt_secret_here
USE_S3=false

# Optional (only if USE_S3=true)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
S3_BUCKET=your-bucket-name
```

* `USE_S3=false` → Local storage (default)
* `USE_S3=true` → Upload files to S3 (requires AWS values configured)

---

## 📡 API Endpoints

### 🔐 Auth

1. **POST** `/auth/register` — Register new user (patient or admin)

{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "secret123",
  "role": "patient"
}

2. **POST** `/auth/login` — Login, returns token + sets httpOnly cookie

{
  "email": "alice@example.com",
  "password": "secret123"
}

3. **POST** `/auth/logout` — Logout, clears cookie

---

### 📝 Submissions

4. **POST** `/submissions/upload`

   * Patient uploads teeth photo (multipart/form-data)

5. **GET** `/submissions/mine`

   * Patient fetches their own submissions

6. **GET** `/submissions`

   * Admin lists all submissions

7. **GET** `/submissions/:id`

   * Get single submission (patient → only own, admin → any)

8. **POST** `/submissions/:id/annotate`

   * Admin saves annotation JSON + annotated image

   {
  "annotationJson": { "shapes": [] },
  "annotatedImageDataUrl": "data:image/png;base64,..."
}


9. **POST** `/submissions/:id/generate-report`

   * Admin generates PDF (with patient details + annotated image)

   {
  "message": "Report generated",
  "reportUrl": "/reports/report_64f123abc.pdf"
}


---

## 📂 File Storage & S3 (Optional Bonus)

### Local (default)

* Files stored under:

  * `/uploads/` (images)
  * `/reports/` (PDFs)
* Served at:

  * `http://localhost:5000/uploads/<file>`
  * `http://localhost:5000/reports/<file>`

### AWS S3 (optional)

* Enable by setting `USE_S3=true` in `.env`
* Requires AWS keys + bucket name
* Files uploaded with `@aws-sdk/client-s3` and URLs stored in DB

---

## 👥 Authentication & Roles

* Backend issues JWT at `/auth/login`

* Also sets cookie `token` (httpOnly)

* Frontend additionally stores token in `localStorage` and sends `Authorization: Bearer <token>` in requests (via Axios interceptor)

* **Role enforcement**:

  * Patients → `/patient`, can only view their own submissions
  * Admins → `/admin`, can view all submissions, annotate & generate PDFs
  * Frontend uses route guards (`RequireAdmin`, `RequirePatient`) for UX
  * Backend enforces roles for security

---

✅ **Now the README looks like a professional open-source repo doc.**

Would you like me to also add **sample API requests (curl + axios)** for each endpoint in a collapsible style (like GitHub `<details>` sections)? That makes it even more developer-friendly.
