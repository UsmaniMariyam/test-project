# MediGuide - Multilingual AI Healthcare Assistant

<div align="center">

![MediGuide Logo](https://img.shields.io/badge/MediGuide-Healthcare%20AI-005EB8?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Empowering healthcare access through AI-powered multilingual guidance**

[Live Demo](#) • [Documentation](./docs/) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Language Support](#language-support)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

---

## 🏥 About

MediGuide is a comprehensive healthcare platform that provides AI-powered medical guidance in multiple Indian languages. The platform bridges the healthcare information gap by offering trusted medical information, symptom checking, and healthcare guidance accessible to everyone, regardless of language barriers.

### Key Highlights

- 🌍 **12 Indian Languages** - English, Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese
- 🤖 **AI Health Assistant** - 24/7 intelligent chatbot for health queries
- 🎤 **Voice Input** - Speak in your native language
- 🔒 **Secure & Private** - Your health data is encrypted and confidential
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- ♿ **Accessible** - WCAG 2.1 Level AA compliant

---

## ✨ Features

### 🩺 Core Features

- **AI Chatbot** - Intelligent health assistant available 24/7
- **Symptom Checker** - Understand your symptoms with AI assessment
- **Medicine Information** - Get details about medications
- **Health Tips** - Daily wellness guidance
- **Doctor Finder** - Locate healthcare providers near you

### 🌐 Multilingual Support

- Interface available in 12 Indian languages
- Real-time language switching
- Voice input in native languages
- Persistent language preferences

### 🔐 User Management

- Email/Password authentication
- Google OAuth integration
- Secure session management
- User profile management

### 💬 Interactive Chat

- Real-time messaging interface
- Quick action buttons
- Voice-to-text input
- Message history
- Typing indicators

---

## 🛠️ Tech Stack

### Frontend

- **React 18.3.1** - UI library
- **TypeScript 5.6.3** - Type safety
- **Vite 6.0.1** - Build tool & dev server
- **React Router 6.28.0** - Navigation

### Testing

- **Jest 29.7.0** - Unit testing
- **React Testing Library 16.1.0** - Component testing
- **fast-check 3.23.1** - Property-based testing

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript ESLint** - TypeScript linting

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mediguide.git
   cd mediguide/mediguide-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Quick Start (Windows)

If you encounter Node.js PATH issues on Windows, run:

```bash
install.bat
```

This will install dependencies and start the development server.

---

## 📁 Project Structure

```
mediguide-app/
├── docs/                          # Documentation files
│   ├── AUTHENTICATION_GUIDE.md    # Auth system documentation
│   ├── CHATBOT_UI_GUIDE.md        # Chatbot UI documentation
│   ├── HOSPITAL_DESIGN_GUIDE.md   # Design system guide
│   ├── UI_UX_ENHANCEMENTS.md      # UI/UX improvements
│   └── 3D_DESIGN_FEATURES.md      # 3D design features
│
├── public/                        # Static assets
│
├── src/
│   ├── components/                # Reusable UI components
│   │
│   ├── contexts/                  # React contexts
│   │   ├── AuthContext.tsx        # Authentication state
│   │   └── LanguageContext.tsx    # Language/i18n state
│   │
│   ├── pages/                     # Page components
│   │   ├── Homepage.tsx           # Landing page
│   │   ├── Homepage.css
│   │   ├── Chatbot.tsx            # Chat interface
│   │   ├── Chatbot.css
│   │   ├── About.tsx              # About page
│   │   ├── About.css
│   │   ├── Support.tsx            # Support page
│   │   ├── Support.css
│   │   ├── Signup.tsx             # Registration page
│   │   └── Signup.css
│   │
│   ├── translations/              # i18n translation files
│   │   ├── index.ts
│   │   ├── en.json                # English
│   │   ├── hi.json                # Hindi
│   │   ├── ta.json                # Tamil
│   │   ├── te.json                # Telugu
│   │   └── bn.json                # Bengali
│   │
│   ├── types/                     # TypeScript type definitions
│   │   └── index.ts
│   │
│   ├── App.tsx                    # Main app component
│   ├── App.css
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
│
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── vite.config.ts                 # Vite config
├── README.md                      # This file
├── SETUP_SUMMARY.md               # Setup guide
├── QUICK_START.md                 # Quick start guide
└── TROUBLESHOOTING.md             # Troubleshooting guide
```

---

## 📜 Available Scripts

### Development

```bash
npm run dev          # Start development server (http://localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build
```

### Code Quality

```bash
npm run lint         # Run ESLint
npm run test         # Run tests
```

---

## 🌍 Language Support

MediGuide supports 12 Indian languages:

| Language   | Native Name | Code | Status |
|------------|-------------|------|--------|
| English    | English     | en   | ✅     |
| Hindi      | हिंदी       | hi   | ✅     |
| Tamil      | தமிழ்       | ta   | ✅     |
| Telugu     | తెలుగు      | te   | ✅     |
| Bengali    | বাংলা       | bn   | ✅     |
| Marathi    | मराठी       | mr   | ✅     |
| Gujarati   | ગુજરાતી     | gu   | ✅     |
| Kannada    | ಕನ್ನಡ       | kn   | ✅     |
| Malayalam  | മലയാളം      | ml   | ✅     |
| Punjabi    | ਪੰਜਾਬੀ      | pa   | ✅     |
| Odia       | ଓଡ଼ିଆ       | or   | ✅     |
| Assamese   | অসমীয়া     | as   | ✅     |

### Voice Input Support

Voice input is available for all supported languages using the Web Speech API (Chrome/Edge browsers).

---

## 📚 Documentation

Comprehensive documentation is available in the `/docs` folder:

- **[Authentication Guide](./docs/AUTHENTICATION_GUIDE.md)** - User authentication system
- **[Chatbot UI Guide](./docs/CHATBOT_UI_GUIDE.md)** - Chat interface documentation
- **[Hospital Design Guide](./docs/HOSPITAL_DESIGN_GUIDE.md)** - Design system and patterns
- **[UI/UX Enhancements](./docs/UI_UX_ENHANCEMENTS.md)** - UI improvements and features
- **[3D Design Features](./docs/3D_DESIGN_FEATURES.md)** - 3D visual elements

---

## 🎨 Design System

### Colors

```css
--primary-blue: #005EB8      /* Primary brand color */
--primary-dark: #003D7A      /* Dark variant */
--accent-green: #00A499      /* Success/accent */
--accent-light: #E8F4F8      /* Light backgrounds */
--emergency-red: #D32F2F     /* Emergency alerts */
```

### Typography

- **Font Family**: Inter, system-ui, sans-serif
- **Headings**: 700 weight
- **Body**: 400-500 weight
- **Sizes**: 14px - 48px scale

### Spacing

- **Base Unit**: 8px
- **Scale**: 8px, 16px, 24px, 32px, 48px, 64px

---

## 🔒 Security & Privacy

- **Data Encryption**: All user data is encrypted
- **Secure Storage**: LocalStorage with encryption
- **No Third-Party Tracking**: Your privacy is protected
- **HTTPS Ready**: Production deployment uses HTTPS

### Important Notice

⚠️ **Medical Disclaimer**: MediGuide provides general health information only. Always consult qualified healthcare professionals for medical advice, diagnosis, or treatment. For emergencies, call **108** immediately.

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write tests for new features
- Update documentation
- Ensure accessibility compliance
- Test on multiple browsers

---

## 🐛 Bug Reports & Feature Requests

Found a bug or have a feature request? Please open an issue on GitHub with:

- **Bug Reports**: Steps to reproduce, expected vs actual behavior, screenshots
- **Feature Requests**: Use case, proposed solution, mockups (if applicable)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

MediGuide is developed with ❤️ by a team committed to making healthcare accessible to everyone.

---

## 🙏 Acknowledgments

- Medical professionals who provided guidance
- Open-source community for amazing tools
- Users who provide valuable feedback

---

## 📞 Contact

- **Website**: [mediguide.com](#)
- **Email**: support@mediguide.com
- **Twitter**: [@mediguide](#)

---

<div align="center">

**Made with ❤️ in India**

© 2025 MediGuide. All Rights Reserved.

[⬆ Back to Top](#mediguide---multilingual-ai-healthcare-assistant)

</div>
