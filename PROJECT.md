# Richfield Connect — Project Plan

## Project Overview
Richfield Connect is a React Single-Page Application for the Web Technology 512 assignment.

It is a student-focused academic social engagement platform for Richfield Graduate Institute of Technology. The platform must allow students to:
- register and create an academic profile
- view a live profile preview while registering
- view their saved profile
- create posts
- like and unlike posts
- delete posts
- use the app without page reloads
- keep data saved using browser localStorage

There is no backend, database, or server-side code. Everything must work fully in the browser using React state and localStorage.

---

## Main Assignment Goals
This project must demonstrate:
- component-based React architecture
- React Router v6 navigation
- controlled forms and validation
- props and state
- global state management with Context API
- localStorage persistence
- conditional rendering
- responsive CSS styling
- clean code organisation

---

## Required Views
The application must include 5 views:

1. **Home** (`/`)
   - hero section
   - platform slogan
   - minimum 3 feature cards
   - register button linking to signup

2. **About** (`/about`)
   - platform purpose
   - minimum 5 community guidelines
   - contact information

3. **Sign Up** (`/signup`)
   - controlled registration form
   - inline validation
   - live profile preview
   - save user to state and localStorage
   - navigate to profile on success

4. **Profile** (`/profile`)
   - display saved user information dynamically
   - show message if no user exists

5. **Feed** (`/feed`)
   - create posts
   - display posts
   - like/unlike posts
   - delete posts
   - sync posts with state and localStorage

---

## Required Components
Minimum components to build:

- `App`
- `Navbar`
- `Footer`
- `Home`
- `About`
- `SignUpForm`
- `ProfilePreview`
- `Profile`
- `Feed`
- `CreatePost`
- `Post`

---

## Required Global State
Global state must manage:
- `user`
- `posts`

Preferred implementation:
- `Context API + useReducer`

Required actions:
- `REGISTER_USER`
- `ADD_POST`
- `TOGGLE_LIKE`
- `DELETE_POST`
- `LOAD_INITIAL_DATA`

---

## Required Data Persistence
Persist to `localStorage`:
- user profile object
- posts array

Use `useEffect` to:
- load existing data on app startup
- keep localStorage updated when state changes

---

## Required Sign-Up Fields
The sign-up form must include:
- Full Name
- Student Number
- Campus
- Email Address
- Password
- Confirm Password
- Interests (minimum 5 options)
- Short Bio
- Terms and Conditions checkbox

Validation requirements:
- inline error messages only
- onBlur validation
- full validation on submit
- no alert boxes

---

## Required Feed Behaviour
Each new post must include:
- unique id
- username from the saved user
- timestamp
- content
- likes count
- liked boolean

Feed requirements:
- empty posts prevented
- new posts appear immediately at the top
- like toggles on/off
- delete requires `window.confirm()`
- all updates persist in localStorage

---

## Styling Rules
Use a professional academic look, not a flashy social media aesthetic.

Core colours:
- Richfield Blue `#003087`
- White `#FFFFFF`
- Light Grey `#F5F5F5`
- Mid Grey `#555555`

Also required:
- responsive layout
- CSS media queries
- minimum 3 CSS transitions / interaction effects

---

## Suggested Folder Structure
```text
src/
  components/
    Navbar.jsx
    Footer.jsx
    SignUpForm.jsx
    ProfilePreview.jsx
    CreatePost.jsx
    Post.jsx
  views/
    Home.jsx
    About.jsx
    SignUp.jsx
    Profile.jsx
    Feed.jsx
  context/
    AppContext.jsx
  styles/
    global.css
    app.css
  utils/
    validation.js
    localStorage.js
  App.jsx
  main.jsx