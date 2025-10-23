# TaskFlow Pro 🚀

A modern, feature-rich task management application built with React, TypeScript, and Firebase. TaskFlow Pro helps you organize, prioritize, and track your tasks with an intuitive and beautiful user interface.

![TaskFlow Pro](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-3178C6?logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-11.0.2-FFCA28?logo=firebase)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Firebase Setup](#firebase-setup)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Functionality](#functionality)
- [Database Schema](#database-schema)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Features
- **User Authentication**: Secure email/password and google signin authentication with Firebase Auth
- **Task Management**: Create, read, update, and delete tasks
- **Priority Levels**: Organize tasks with Low, Medium, and High priority
- **Task Status**: Track tasks as Active, Completed, or Archived
- **Star Tasks**: Mark important tasks with a star for quick access
- **Due Dates**: Set and track task deadlines
- **Categories**: Organize tasks with custom categories

### Advanced Features
- **Smart Filtering**: Filter tasks by status, priority, completion, and search terms
- **Multiple Views**: 
  - All Tasks
  - Active Tasks
  - Completed Tasks
  - Starred Tasks
  - Overdue Tasks
  - Archived Tasks
- **Pagination**: Navigate through tasks with 10 items per page
- **Real-time Statistics**: 
  - Total tasks count
  - Active tasks count
  - Completed tasks count
  - Completion rate percentage
- **Overdue Detection**: Automatically identifies and highlights overdue tasks
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile
- **Dark Mode Ready**: Beautiful gradient UI with backdrop blur effects

### UI/UX Features
- **Modern Design**: Clean, professional interface with gradient accents
- **Smooth Animations**: Polished transitions and hover effects
- **Toast Notifications**: Real-time feedback for all actions
- **Loading States**: Elegant loading indicators
- **Empty States**: Helpful messages when no tasks are found
- **Sidebar Navigation**: Easy access to different views
- **Fixed Height Layout**: Scrollable task list with fixed header and footer

## 🛠 Tech Stack

### Frontend
- **React 18.3.1**: Modern React with hooks and functional components
- **TypeScript 5.6.2**: Type-safe development
- **Vite 5.4.21**: Lightning-fast build tool and dev server
- **TailwindCSS 3.4.17**: Utility-first CSS framework
- **Lucide React**: Beautiful, consistent icons

### Backend & Database
- **Firebase 11.0.2**: Backend-as-a-Service platform
  - **Firebase Auth**: User authentication
  - **Firestore**: NoSQL cloud database
  - **Firebase Hosting**: Static web hosting

### Development Tools
- **ESLint**: Code linting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing
- **pnpm**: Fast, disk space efficient package manager

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **pnpm**: v8.0.0 or higher (Install: `npm install -g pnpm`)
- **Git**: For version control ([Download](https://git-scm.com/))
- **Firebase Account**: Free account at [Firebase Console](https://console.firebase.google.com/)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd "project 7"
```

### 2. Install Dependencies

```bash
pnpm install
```

This will install all required dependencies listed in `package.json`.

## 🔥 Firebase Setup

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name (e.g., "TaskFlow Pro")
4. Follow the setup wizard

### 2. Enable Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** authentication
3. Click "Save"

### 3. Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode** (we'll add rules later)
4. Select your preferred location (e.g., `asia-east1`)
5. Click "Enable"

### 4. Set Firestore Security Rules

1. Go to **Firestore Database** → **Rules**
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own todos
    match /todos/{todoId} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
                       request.auth.uid == request.resource.data.userId;
    }
  }
}
```

3. Click "Publish"

### 5. Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the **Web** icon (`</>`)
4. Register your app with a nickname (e.g., "TaskFlow Web")
5. Copy the Firebase configuration object

### 6. Configure Environment Variables

1. Create a `.env` file in the project root:

```bash
touch .env
```

2. Add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Important**: Never commit `.env` to version control. It's already in `.gitignore`.

## 🏃‍♂️ Running the Project

### Development Mode

Start the development server with hot-reload:

```bash
pnpm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:

```bash
pnpm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
pnpm run preview
```

### Linting

Check code quality:

```bash
pnpm run lint
```

## 📁 Project Structure

```
project 7/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Top navigation bar
│   │   ├── Sidebar.tsx      # Side navigation menu
│   │   ├── StatsCard.tsx    # Statistics display
│   │   ├── StatsRow.tsx     # Row of stat cards
│   │   ├── TodoForm.tsx     # Task creation form
│   │   ├── TodoItem.tsx     # Individual task item
│   │   └── TodoFilters.tsx  # Filter controls
│   ├── lib/
│   │   └── firebase.ts      # Firebase configuration
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # TypeScript declarations
├── public/                  # Static assets
├── dist/                    # Production build (generated)
├── .firebase/               # Firebase cache (generated)
├── firebase.json            # Firebase configuration
├── .firebaserc              # Firebase project aliases
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # TailwindCSS configuration
├── vite.config.ts           # Vite configuration
├── .env                     # Environment variables (create this)
└── README.md                # This file
```

## 🎯 Functionality

### Authentication System

**Sign Up**
- Users can create an account with email and password
- Minimum password length: 6 characters
- Email validation included
- Error handling for existing accounts

**Sign In**
- Secure login with email/password
- Session persistence across browser refreshes
- Error handling for invalid credentials

**Sign Out**
- One-click logout
- Clears user session
- Redirects to login page

### Task Management

**Create Task**
- **Title**: Required field, task name
- **Description**: Optional detailed description
- **Category**: Optional categorization (e.g., Work, Personal, Shopping)
- **Priority**: Low (green), Medium (yellow), High (red)
- **Due Date**: Optional deadline
- **Auto-save**: Tasks are immediately saved to Firestore

**Update Task**
- Edit any task field inline
- Click on task to open edit modal
- Changes sync in real-time
- Validation prevents empty titles

**Delete Task**
- Soft delete: Tasks are archived first
- Permanent delete option available
- Confirmation dialog prevents accidents
- Cascade delete from Firestore

**Toggle Complete**
- One-click to mark complete/incomplete
- Visual checkmark indicator
- Updates completion statistics
- Maintains completion timestamp

**Star/Unstar**
- Mark important tasks with a star
- Quick access via "Starred Tasks" view
- Visual star icon indicator

**Archive/Unarchive**
- Archive completed or unwanted tasks
- Access via "Archived Tasks" view
- Restore archived tasks anytime

### Filtering & Search

**Search**
- Real-time search across title and description
- Case-insensitive matching
- Instant results as you type

**Priority Filter**
- Filter by Low, Medium, High, or All
- Color-coded priority badges
- Combine with other filters

**Status Filter**
- Show All, Active only, or Completed only
- Works with search and priority filters

**View Modes**
1. **All Tasks**: Every task in the system
2. **Active Tasks**: Incomplete, non-archived tasks
3. **Completed Tasks**: Finished tasks
4. **Starred Tasks**: Important/favorited tasks
5. **Overdue Tasks**: Tasks past their due date
6. **Archived Tasks**: Hidden tasks

### Statistics Dashboard

**Real-time Metrics**
- **Total Tasks**: Count of all tasks
- **Active Tasks**: Incomplete tasks count
- **Completed Tasks**: Finished tasks count
- **Completion Rate**: Percentage of completed tasks

**Visual Indicators**
- Color-coded stat cards
- Icons for each metric
- Gradient backgrounds
- Responsive layout

### Pagination

- **10 tasks per page**: Optimal viewing experience
- **Page navigation**: Previous/Next buttons
- **Page indicator**: Shows current page and total pages
- **Auto-reset**: Returns to page 1 when filters change

## 🗄 Database Schema

### Firestore Collections

#### `todos` Collection

Each document represents a task with the following structure:

```typescript
{
  id: string;              // Auto-generated document ID
  userId: string;          // Firebase Auth UID (for security)
  title: string;           // Task title (required)
  description: string;     // Task description (optional)
  category: string;        // Task category (optional)
  priority: 'low' | 'medium' | 'high';  // Priority level
  completed: boolean;      // Completion status
  starred: boolean;        // Starred/favorited status
  archived: boolean;       // Archived status
  dueDate: string | null;  // ISO date string or null
  createdAt: Timestamp;    // Firestore server timestamp
  updatedAt: Timestamp;    // Firestore server timestamp
}
```

### Data Flow

1. **Create**: `App.tsx` → `TodoForm.tsx` → Firestore `addDoc()`
2. **Read**: Firestore `onSnapshot()` → Real-time updates → `App.tsx` state
3. **Update**: `TodoItem.tsx` → Firestore `updateDoc()` → Real-time sync
4. **Delete**: `TodoItem.tsx` → Firestore `deleteDoc()` → Real-time removal

### Security

- **Authentication Required**: All operations require valid Firebase Auth token
- **User Isolation**: Users can only access their own tasks
- **Server-side Validation**: Firestore rules enforce data integrity
- **Secure by Default**: No public read/write access

## 🌐 Deployment

### Deploy to Firebase Hosting

1. **Login to Firebase**:
```bash
firebase login
```

2. **Initialize Firebase Hosting** (if not done):
```bash
firebase init hosting
```
- Select existing project
- Choose `dist` as public directory
- Configure as single-page app: Yes
- Don't overwrite `index.html`

3. **Build the Project**:
```bash
pnpm run build
```

4. **Deploy**:
```bash
firebase deploy
```

5. **Access Your App**:
Your app will be live at: `https://your-project-id.web.app`

### Environment Variables for Production

Ensure your Firebase config is set in `.env` before building. Vite will embed these at build time.

## 🎨 Customization

### Change Theme Colors

Edit `tailwind.config.js` to customize colors:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color',
      }
    }
  }
}
```

### Modify Tasks Per Page

In `App.tsx`, change the `ITEMS_PER_PAGE` constant:

```typescript
const ITEMS_PER_PAGE = 10; // Change to your preferred number
```

### Add New Categories

Categories are free-form text. You can add a predefined list in `TodoForm.tsx`.

## 🐛 Troubleshooting

### Firebase Connection Issues

**Problem**: "Firebase not initialized" error

**Solution**: 
- Verify `.env` file exists with correct variables
- Check that all `VITE_FIREBASE_*` variables are set
- Restart dev server after changing `.env`

### Authentication Errors

**Problem**: "Auth domain not authorized"

**Solution**:
- Go to Firebase Console → Authentication → Settings
- Add your domain to "Authorized domains"
- For local dev, `localhost` should already be there

### Firestore Permission Denied

**Problem**: "Missing or insufficient permissions"

**Solution**:
- Check Firestore security rules are published
- Verify user is authenticated
- Ensure `userId` field matches `auth.uid`

### Build Errors

**Problem**: TypeScript errors during build

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Check TypeScript
pnpm run lint
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Firebase**: For providing excellent backend services
- **React Team**: For the amazing framework
- **TailwindCSS**: For the utility-first CSS framework
- **Lucide**: For beautiful icons
- **Vite**: For the blazing-fast build tool

---

## 👨‍💻 Made by Jasan

**TaskFlow Pro** - Productivity Unleashed 🚀

Built with ❤️ using React, TypeScript, and Firebase

© 2024 Jasan. All rights reserved.
