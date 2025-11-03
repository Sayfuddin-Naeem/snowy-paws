# ❄️ Snowy Paws – Winter Pet Care Platform

A cozy winter companion platform designed for pet owners to ensure their furry friends stay **warm, safe, and healthy** during the cold season. Snowy Paws offers winter pet services, clothing options, grooming, expert tips, and more — all in one friendly interface! 🐾❤️

🚀 <p align="center">
  <!-- Live Link -->
  <a href="https://snowy-paws.web.app" target="_blank">
    <img src="https://img.shields.io/badge/🚀_Live_Site-Snowy_Paws-00A8E8?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Live Site"/>
  </a>
  <!-- GitHub Link -->
  <a href="https://github.com/Sayfuddin-Naeem" target="_blank">
    <img src="https://img.shields.io/badge/💻_GitHub-Sayfuddin_Naeem-1D4ED8?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile"/>
  </a>
  <!-- LinkedIn Link -->
  <a href="https://www.linkedin.com/in/sayfuddin-naeem/" target="_blank">
    <img src="https://img.shields.io/badge/🔗_LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
</p>


---

## ✅ Core Features

### 🏠 Home Page
- Winter-themed **Hero Swiper Slider**
- Popular winter pet services (from local JSON)
- Winter care tips section
- Meet our expert vets section
- Extra informative section related to winter pet care

### 🔐 Authentication & User System
- Firebase Authentication (Email/Password + Google Login)
- Protected Routes (Service details requires login)
- Smart redirect after login to requested route
- **Custom Forgot Password functionality** (No default Firebase UI)
- Toast notifications for success & errors
- Avatar shown when logged in + logout option

---

## 🧩 Form Validation Rules

✅ **Name Field**
- Required
- Must be at least **6 characters**
- Only **A–Z, a–z, and underscore (`_`)** allowed

✅ **URL Field**
- Required
- Must be a valid URL (checked using regex + HTML standards)

✅ **Email Field**
- Required
- Must be a valid email address

✅ **Password Field**
- Required
- Minimum **8 characters**
- Must contain:
  - ✅ One uppercase letter (A–Z)
  - ✅ One lowercase letter (a–z)
  - ✅ One number (0–9)
  - ✅ One special character (!@#$%^&*)
- Toggle eye icon to show/hide password

---

## 🐶 Services Section
- At least 6 winter pet care services
- Each card includes image, rating, price, category & details button

### 🔒 Service Details (Protected Route)
- Displays all data fields from JSON
- Includes **Book Service** form (✅ success toast on submit)

---

## 👤 My Profile Page
Shows user:
- Name
- Email
- Profile picture

✅ Profile Update Feature — using Firebase `updateProfile()`  
(Update name & photo)

---

## 🗂 JSON Data Preview

```json
{
  "serviceId": 1,
  "serviceName": "Winter Coat Fitting for Dogs",
  "providerName": "PawCare Studio",
  "providerEmail": "info@pawcare.com",
  "price": 25,
  "rating": 4.9,
  "slotsAvailable": 4,
  "description": "Custom coat fitting and warm outfit options to keep your dog comfortable in the cold.",
  "image": "https://i.postimg.cc/example1.png",
  "category": "Clothing"
}

---

## 🧑‍💻 Tech Stack

| Category | Tools |
|---------|------|
| Framework | React |
| Routing | React Router |
| Styling | Tailwind CSS + DaisyUI (Pastel Theme) |
| Animations | AOS, Animate.css, React Spring |
| Slider | Swiper.js |
| Auth + Hosting | Firebase |
| Notifications | React Hot Toast |
| Icons | React Icons |
| Architecture | Context API |

---

## ✅ Form Validation Rules

| Field | Rules ✅ |
|------|---------|
| Name | Required, minimum 6 characters, only A–Z / a–z / `_` allowed |
| Photo URL | Required, must be a valid HTTPS URL |
| Email | Required, valid email format |
| Password | Minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number, 1 special character |
| Others | Password eye toggle 👁 feature for better UX |

⚠️ Users cannot register unless all rules are satisfied

---

## 🔥 Challenge Features (Advanced Implementation)

### ✅ Firebase Authentication — Fully Customized
- Custom UI for Login / Signup / Reset Password
- Protected Route security using Private Route Wrapper
- Google OAuth login popup
- Smart redirect to previous route after successful login

### ✅ Context API — Flexible & Scalable Architecture
- ✨ `AuthContext` → Handles Firebase auth & user state globally
- ✨ `FormContext` → Centralized validation & form control
- ✨ `ToastContext` → Reusable toast notifications across UI
> Makes the project clean, scalable, and easier to maintain 💪

### ✅ Advanced Profile System
- Update **Display Name** & **Profile Photo**
- Instant UI refresh with success toast
- No page reload required

### ✅ Smooth UI/UX Enhancements
- Scroll-based animations → **AOS**
- Card animation transitions → **React Spring**
- Fun interactive micro animations → **Animate.css**
- Beautiful & modern **Swiper Slider** for homepage

✔ SPA behavior (no reload crashes)  
✔ Fully responsive from mobile → laptop → large-screen  
✔ Accessible & user-friendly design choices

---

## 🛠 Installation Guide

Clone repo:

```bash
git clone https://github.com/Sayfuddin-Naeem/snowy-paws.git
cd snowy-paws
npm install

## 🔐 Environment Setup

Create a **.env** file in the project root and add your Firebase config:

```env
VITE_apiKey=YOUR_KEY
VITE_authDomain=YOUR_DOMAIN
VITE_projectId=YOUR_PROJECT_ID
VITE_storageBucket=YOUR_STORAGE_BUCKET
VITE_messagingSenderId=YOUR_SENDER_ID
VITE_appId=YOUR_APP_ID


## 🏃 Start Development Server

To start the development server, run:

```bash
npm run dev


## 📬 Feedback & Contact

If you’d like to collaborate or share feedback, feel free to contact me!  
Let’s keep every pet warm and happy this winter ❄🐶❤️

---

### 👨‍💻 Made with ❤️ by **Sayfuddin Naeem**

