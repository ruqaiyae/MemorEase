# 🏛️ MemorEase – A Digital Memory & Legacy Vault for Families

MemorEase is a **full-stack web application** built to help families capture, preserve, and share their most cherished memories, stories, and traditions. With a focus on privacy and ease of use, it provides a secure space for users to store and relive their family’s most important moments—whether through **images, videos, stories, or even recipes**. Ideal for creating a lasting legacy, MemorEase ensures that these memories are safely passed down for generations to come.

&nbsp;

## 🎬 Live Demo

Check out the live version: [MemorEase Demo](https://memorease-mpqt.onrender.com)

> **Note:** The demo runs on a free hosting plan that sleeps when it isn't in use, so the first visit may take about a minute to wake up. After that it loads normally.

### How it works

Explore MemorEase and begin preserving your family's legacy in just a few steps!

#### 1️⃣ Access the App

- Click the Live Demo link above.
- Sign in as Guest

#### 2️⃣ Navigate to the Family Dashboard

- Signing in as Guest takes you straight to the **Smith** family dashboard.
- Select the image, video, story or recipe memory tile

#### 3️⃣ Capture & Preserve Memories

- Click Add a New Memory to create an image, video, story or recipe memory.
- Upload photos or videos, add a description, and save cherished moments.

#### 4️⃣ Engage with Family Stories

- Like memories to show appreciation.
- Comment on images and videos to share thoughts and reactions.

#### 5️⃣ Relive & Discover

- Browse through stored memories by category.

##### Start preserving your family's most treasured moments today! ❤️

&nbsp;

## ✨ Features

📖 **Text Memories** - Store and organize family stories, traditions, and experiences.

📸 **Image Memories** - Capture moments and preserve them forever.

🍲 **Recipe Memories** - Save and share traditional family recipes.

🎥 **Video Memories** - Upload and relive special moments through videos.

❤️ **Like & Engage** - Like all types of memories to show appreciation.

💬 **Comments on Images & Videos** - Share thoughts and reactions on visual memories.

🔒 **Secure & Private** - Designed with user privacy in mind—only family members can access shared content.

&nbsp;

## 🚀 Future Enhancements

🎵 **Audio Memories** – Upload and store voice recordings.

🌳 **Family Tree Integration** – Connect and visualize relationships across generations.

⏳ **Time Capsules** – Save messages, images, or videos to be unlocked at a future date.

🔍 **Search & Filter** – Easily find memories and contributions by family members.

&nbsp;

## ⚙️ Tech Stack

- [![React][react-img]](https://react.dev/)
- [![Node.js][nodejs-img]](https://nodejs.org/)
- [![Express.js][express-img]](https://expressjs.com/)
- [![PostgreSQL][postgres-img]](https://www.postgresql.org/)
- [![TypeScript][typescript-img]](https://www.typescriptlang.org/)
- [![Neon][neon-img]](https://neon.com/) – PostgreSQL database and file storage
- [![Render][render-img]](https://render.com/) – Hosting

<!-- Image References -->

[react-img]: https://img.shields.io/badge/React-000?style=for-the-badge&logo=react&logoColor=61DAFB
[nodejs-img]: https://img.shields.io/badge/Node.js-68A063?style=for-the-badge&logo=node.js&logoColor=white
[express-img]: https://img.shields.io/badge/Express.js-444?style=for-the-badge&logo=express&logoColor=white
[postgres-img]: https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white
[typescript-img]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[neon-img]: https://img.shields.io/badge/Neon-111?style=for-the-badge
[render-img]: https://img.shields.io/badge/Render-000?style=for-the-badge&logo=render&logoColor=white

&nbsp;

## 📦 Packages Used

### Backend

- `pg` – PostgreSQL client for Node.js
- `argon2` – Secure password hashing
- `jsonwebtoken` – Authentication using JWT
- `multer` – Middleware for handling file uploads
- `@aws-sdk/client-s3` – Saves uploaded photos and videos to Neon Object Storage (S3-compatible)
- `dotenv` – Environment variable management

### Frontend

- `react-router-dom` – For client-side routing
- `tailwindcss` – Utility-first CSS framework
- `vite` – Fast build tool for frontend development
- `react-toastify` – Notifications and alerts
- `motion` – Animations and transitions

&nbsp;

## 📦 Installation & Setup

### Clone the repository:

```
git clone https://github.com/ruqaiyae/MemorEase.git
cd MemorEase
```

### Install dependencies:

```
npm install
```

### Set up the database:

- Create a free [Neon](https://neon.com/) project. The server connects to the database over SSL, which a default local PostgreSQL install usually doesn't support.
- `npm install` creates `server/.env` from `server/.env.example`. Open it and fill in your own values:
  - `DATABASE_URL` – your Neon connection string. Wrap it in single quotes, because it can contain `&`.
  - `TOKEN_SECRET` – any long random string.
  - `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` and `STORAGE_BUCKET` – your Neon Object Storage details, using a public-read bucket. Photo and video uploads won't work without these.
- Load the tables and the Smith family demo data (requires the `psql` command-line tool):

```
npm run db:import
```

> **Warning:** `db:import` erases everything in the database before loading the demo data. Only run it on a new database or one you want to reset.

### Run the development server:

```
npm run dev
```

&nbsp;

## 🛠 Feature Requests & Bug Reports

• [Request a Feature](https://github.com/ruqaiyae/MemorEase/issues/new?template=new-feature.md)
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• [Submit a Design Suggestion](https://github.com/ruqaiyae/MemorEase/issues/new?template=design-update.md)
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• [Report a Bug](https://github.com/ruqaiyae/MemorEase/issues/new?template=bug-fix.md)

&nbsp;

## 📩 Contact

• Email: ruqaiyaelectricwala@gmail.com &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
• [LinkedIn](https://www.linkedin.com/in/ruqaiya-electricwala)

&nbsp;
