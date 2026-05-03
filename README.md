# 🥚 Eggify — Egg Timer Pro

A modern, AI-powered egg boiling assistant built with **Next.js**, **TailwindCSS**, and **Google Gemini AI**.

![Eggify](https://img.shields.io/badge/Built%20With-Next.js%2016-black?style=for-the-badge&logo=next.js)
![TailwindCSS](https://img.shields.io/badge/Styled%20With-TailwindCSS-38bdf8?style=for-the-badge&logo=tailwindcss)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?style=for-the-badge&logo=google)

## ✨ Features

- **Precision Timer** — Choose from Soft, Medium-Soft, Medium, or Hard boiled with exact countdowns
- **AI Sous-Chef** — Chat with an AI culinary assistant powered by Google Gemini
- **Responsive Design** — Works beautifully on mobile, tablet, and desktop
- **Pro Tips** — Learn chef-level egg cooking techniques

## 🛠️ Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | Next.js 16, React, TypeScript |
| Styling   | TailwindCSS 4               |
| Animation | Framer Motion               |
| Backend   | Node.js, Express            |
| AI        | Google Gemini 2.0 Flash     |
| Icons     | Lucide React                |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- A [Google Gemini API Key](https://aistudio.google.com/apikey)

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/Eggify-Website.git
cd Eggify-Website
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5002
```

Start the backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

### 4. Open in browser
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend: [http://localhost:5002](http://localhost:5002)

## 📁 Project Structure

```
Eggify-Website/
├── backend/
│   ├── index.js          # Express server + Gemini AI
│   ├── .env              # API keys (git-ignored)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/          # Next.js pages (/, /cook, /about, /assistant)
│   │   └── components/   # Reusable UI components
│   ├── tailwind.config.ts
│   └── package.json
├── .gitignore
└── README.md
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ and 🥚 by Eggify Team
