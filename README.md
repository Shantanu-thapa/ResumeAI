# 🤖 AI Resume Analyzer

An AI-powered resume analysis platform that helps users evaluate their resumes against modern hiring requirements. Users can upload a PDF resume and receive an AI-generated score, detailed feedback, skill analysis, and improvement suggestions.

## 🚀 Features

* 📄 **Resume Upload** — Upload resumes in PDF format.
* 🤖 **AI-Powered Analysis** — Uses Google Gemini API to analyze resume content.
* 📊 **Resume Score** — Generates an overall resume score based on multiple criteria.
* 🧠 **Detailed Feedback** — Provides actionable suggestions to improve the resume.
* 💼 **Skills Analysis** — Evaluates technical and professional skills.
* 🎓 **Education & Experience Analysis** — Reviews education and work experience sections.
* 🔑 **Keyword Analysis** — Identifies important keywords relevant to hiring and ATS systems.
* 🔐 **Authentication** — Secure user authentication using JWT.
* ☁️ **Cloud Storage** — Resume files are stored using Cloudinary.
* 📱 **Responsive UI** — Designed to work across desktop and mobile devices.

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* JavaScript
* HTML5
* CSS3

### Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication
* Zod

### AI & Services

* Google Gemini API
* Cloudinary
* PDF Parser

## 🏗️ Project Architecture

```text
AI-Resume-Analyzer/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── ...
│
├── README.md
└── package.json
```

## 🔄 How It Works

```text
User
  ↓
Upload Resume (PDF)
  ↓
Backend API
  ↓
PDF Text Extraction
  ↓
Gemini AI Analysis
  ↓
Resume Evaluation
  ↓
Score + Detailed Feedback
  ↓
User Dashboard
```

## 📊 Resume Analysis

The application evaluates different aspects of a resume, including:

| Category   | Analysis                             |
| ---------- | ------------------------------------ |
| Skills     | Technical and relevant skills        |
| Experience | Quality and relevance of experience  |
| Education  | Education details                    |
| Keywords   | Important ATS-related keywords       |
| Structure  | Resume organization and clarity      |
| Content    | Quality and relevance of information |

The AI generates an overall score along with category-specific feedback and recommendations.

## 🔐 Authentication

The application uses **JWT-based authentication** to protect user-specific resources.

Authentication flow:

```text
Signup / Login
      ↓
JWT Token
      ↓
Authenticated Requests
      ↓
Protected Resume & Analysis APIs
```

## ⚙️ Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

> Never commit your `.env` file or API keys to GitHub.

## 🖥️ Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-resume-analyzer.git
cd ai-resume-analyzer
```

### 2. Install dependencies

Frontend:

```bash
cd frontend
npm install
```

Backend:

```bash
cd ../backend
npm install
```

### 3. Configure environment variables

Create the required `.env` file in the backend directory and add your MongoDB, Gemini, JWT, and Cloudinary credentials.

### 4. Start the backend

```bash
npm run dev
```

### 5. Start the frontend

```bash
cd ../frontend
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 🔌 API Routes

### Authentication

```text
POST /api/v1/auth/signup
POST /api/v1/auth/login
```

### Resume

```text
POST /api/resumes
GET  /api/resumes
```

### AI Analysis

```text
POST /api/ai
```

## 🎯 Project Objective

The goal of this project is to build a practical AI-powered tool that helps job seekers understand how their resumes can be improved for modern recruitment and ATS-based screening systems.

## 💡 What I Learned

Through this project, I gained hands-on experience with:

* Building full-stack applications using React and Node.js
* Integrating Generative AI APIs
* Processing and extracting text from PDF files
* Implementing JWT authentication
* Working with MongoDB
* Cloud-based file storage using Cloudinary
* Designing REST APIs
* Structuring frontend and backend applications
* Handling AI-generated responses and presenting them in a user-friendly interface

## 🔮 Future Improvements

* Job-description-based resume matching
* ATS compatibility score
* Resume keyword recommendations
* AI-powered resume rewriting
* Multiple resume version management
* Job-specific resume optimization
* Downloadable AI-generated reports

## 👨‍💻 Author

**Shantanu Thapa**

Full-Stack Developer | React.js • Node.js • Express.js • MongoDB | AI Applications

---

⭐ If you find this project useful, consider giving the repository a star!
