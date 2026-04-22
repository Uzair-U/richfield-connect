# Richfield Connect

## Student Details

- **Full Name:** Uzair Ismail
- **Student Number:** 402505168
- **Module:** WT512 (Web Technology 512)
- **Project Name:** Richfield Connect

## Assignment Title

Richfield Connect - React Single-Page Application Assignment

## Application Description

Richfield Connect is a React Single-Page Application (SPA) built for an academic environment.  
It allows students to register a profile, view their profile details, create feed posts, like or unlike posts, and delete posts.  
The app works fully in the browser using React state and `localStorage` without any backend server.

## Component Architecture

The project uses a component-based structure with React Router and Context API:

- **Root and Routing**
  - `App.jsx` - wraps the app with context and defines routes
  - `main.jsx` - sets up `BrowserRouter` and global styles
- **Global Shared State**
  - `context/AppContext.jsx` - reducer and provider for user + posts
  - `context/useAppContext.jsx` - custom hook for context access
- **Views**
  - `Home.jsx` - landing page and feature cards
  - `About.jsx` - platform purpose, guidelines, contact
  - `SignUp.jsx` - registration page wrapper
  - `Profile.jsx` - dynamic student profile page
  - `Feed.jsx` - post creation and post list
- **Reusable Components**
  - `Navbar.jsx`, `Footer.jsx`
  - `SignUpForm.jsx`, `ProfilePreview.jsx`
  - `CreatePost.jsx`, `Post.jsx`
- **Utilities**
  - `utils/validation.js` - form validation rules
  - `utils/localStorage.js` - data persistence helpers
- **Styling**
  - `styles/global.css`, `styles/app.css`

## Features Implemented

- React Router navigation for `/`, `/about`, `/signup`, `/profile`, `/feed`
- Controlled sign-up form with inline validation (`onBlur` + submit)
- Live profile preview while typing registration details
- Global state management with Context API + `useReducer`
- Profile bio editing on the Profile page with save/cancel actions
- Feed post creation with timestamps
- Like/unlike toggle per post
- Delete post with confirmation
- Data persistence using browser `localStorage`
- Responsive design and CSS transitions

## How to Run the Application Locally

1. Open terminal in the project folder:
   - `richfield-connect/richfield-connect`
2. Install dependencies:
   - `npm install`
3. Start development server:
   - `npm run dev`
4. Open the local URL shown in the terminal

### Optional Commands

- Run lint checks: `npm run lint`
- Build for production: `npm run build`
- Preview production build: `npm run preview`

## External Resources / References

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Vite Documentation](https://vite.dev/)
- [MDN Web Docs - localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
