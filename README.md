# 📄 ResumeCraft Pro | Unified Resume Maker

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2ea44f?style=for-the-badge&logo=github)](https://mrharshalbane.github.io/resumecraft-pro/)
[![GitHub Actions CI](https://img.shields.io/badge/CI%2FCD-Passing-blue?style=for-the-badge&logo=githubactions)](https://github.com/MrHarshalBane/resumecraft-pro/actions)

> **Live Application URL:** **[https://mrharshalbane.github.io/resumecraft-pro/](https://mrharshalbane.github.io/resumecraft-pro/)**
>
> **Combined Full-Stack Resume Builder** uniting **[Naukri Code360 Resume Maker 2 (Redux)](https://www.naukri.com/code360/web-development/resume-maker-2_10140585)** and **[Resume Maker (React Firebase Context)](https://www.naukri.com/code360/web-development/resume-maker-react-firebase-context_9872453)** into a single, cohesive, production-grade application published on **GitHub Pages**.

---

## 🌟 Key Highlights & Combined Architecture

This project merges the best elements of both Code360 assignments:

| Feature Area | Code360 Problem 1 (Context + Firebase) | Code360 Problem 2 (Redux + Skins) | **ResumeCraft Pro (This Project)** |
| :--- | :--- | :--- | :--- |
| **State Management** | React Context API | Redux Toolkit | **Dual State Architecture**: Redux Toolkit for resume document state & history + Context API for Auth & Cloud sync |
| **Authentication** | Firebase Auth (Email/Google) | Required | **Firebase Auth** + Safe local Demo/Guest mode fallback |
| **Cloud Storage** | Cloud Firestore | Cloud Firestore | **Firestore Cloud Sync** + instant LocalStorage persistence |
| **Templates / Skins** | Single/Default Layout | Multi-Skins (Skin 1 to Skin 5) | **5 Designer Skins** (Modern Tech, Executive Classic, Minimalist Slate, Creative Sidebar, Corporate Clean) |
| **Customization** | Standard fields | Colors & Themes | **Palette picker (7 colors + custom hex)**, typography engine (Inter, Poppins, Merriweather, Roboto, Playfair Display) |
| **Exporting** | Preview only / Print | PDF Download | **Vector PDF Download** via `html2pdf.js` + Pixel-perfect `@media print` A4 engine + JSON backup |
| **Hosting** | Manual | Manual | **GitHub Pages Ready** (automated GitHub Actions CI/CD + `npm run deploy`) |

---

## 🎨 5 Designer Resume Skins

1. **Skin 1: Modern Tech** – Sleek top banner, contact badge pills, and clean two-column grid.
2. **Skin 2: Classic Executive** – Formal serif layout with horizontal rule dividers, optimized for strict ATS corporate job portals.
3. **Skin 3: Minimalist Slate** – Clean typography, subtle badges, and crisp margins for maximum readability.
4. **Skin 4: Creative Sidebar** – High-contrast colored left sidebar, circular profile photo, and visual timeline markers.
5. **Skin 5: Corporate Clean** – High-contrast header card with structured categorization for enterprise and finance roles.

---

## 🚀 Live Demo & GitHub Pages Publishing

### Option A: Automatic Deployment via GitHub Actions (Recommended)
1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit of combined resume maker"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO_NAME>.git
   git push -u origin main
   ```
2. In your GitHub repository:
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, select **GitHub Actions**.
   - The workflow (`.github/workflows/deploy.yml`) will automatically build and publish your site!

### Option B: Quick CLI Deployment via `gh-pages`
```bash
npm run deploy
```

---

## 💻 Local Development Setup

### Prerequisites
- Node.js (v18 or newer)
- npm or pnpm

### Installation
```bash
# 1. Clone or navigate to the project directory
cd resume-maker

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will be running at `http://localhost:5173/`.

### Production Build
```bash
npm run build
```

---

## 🔒 Firebase Configuration (Optional)

The application works **100% out-of-the-box in offline/demo mode** without needing any API keys.

To connect your own live Firebase project:
1. Create a project on [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** (Email/Password & Google).
3. Enable **Cloud Firestore** database.
4. Either:
   - Click the **Settings icon (⚙️)** in the app header and paste your Firebase `apiKey` and `projectId`.
   - Or create a `.env` file in the root folder:
     ```env
     VITE_FIREBASE_API_KEY=your_api_key
     VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
     VITE_FIREBASE_PROJECT_ID=your_project_id
     VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
     VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
     VITE_FIREBASE_APP_ID=your_app_id
     ```

---

## 📂 Project Structure

```
resume-maker/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages CI/CD workflow
├── public/                     # Static assets & icons
├── src/
│   ├── components/
│   │   ├── forms/              # Multi-step resume data editors
│   │   │   ├── ContactForm.jsx
│   │   │   ├── EducationForm.jsx
│   │   │   ├── ExperienceForm.jsx
│   │   │   ├── ProjectsForm.jsx
│   │   │   └── SkillsForm.jsx
│   │   ├── icons/
│   │   │   └── SocialIcons.jsx  # SVG icons for GitHub, LinkedIn, etc.
│   │   ├── layout/             # Navigation, headers, toolbar, modals
│   │   │   ├── AuthModal.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ResumePreview.jsx
│   │   │   ├── SkinSelector.jsx
│   │   │   └── StepNavigation.jsx
│   │   └── skins/              # 5 Resume template skins
│   │       ├── Skin1Modern.jsx
│   │       ├── Skin2Classic.jsx
│   │       ├── Skin3Minimal.jsx
│   │       ├── Skin4Creative.jsx
│   │       └── Skin5Corporate.jsx
│   ├── context/
│   │   └── AuthContext.jsx      # Context API for Firebase Auth & Cloud Sync
│   ├── data/
│   │   └── sampleData.js        # Rich demo resume data and skin metadata
│   ├── firebase/
│   │   └── config.js            # Safe Firebase initialization + fallbacks
│   ├── redux/
│   │   ├── resumeSlice.js       # Redux Toolkit actions and reducers
│   │   └── store.js             # Redux Store + LocalStorage persistence middleware
│   ├── App.jsx                  # Main split-screen application layout
│   ├── index.css                # Tailwind CSS v4 + Print media formatting
│   └── main.jsx                 # Provider setup (Redux + Context)
├── index.html                   # HTML template with Google Fonts
├── package.json                 # Dependencies and gh-pages scripts
├── vite.config.js               # Vite + Tailwind + GitHub Pages relative base path
└── README.md
```

---

## 📜 Assignment References
- **Naukri Code360 Resume Maker 2:** [https://www.naukri.com/code360/web-development/resume-maker-2_10140585](https://www.naukri.com/code360/web-development/resume-maker-2_10140585)
- **Naukri Code360 Resume Maker (React Firebase Context):** [https://www.naukri.com/code360/web-development/resume-maker-react-firebase-context_9872453](https://www.naukri.com/code360/web-development/resume-maker-react-firebase-context_9872453)
