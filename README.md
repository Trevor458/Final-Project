# Final-Project# StudyFlow — Student Task Manager

StudyFlow is a web application designed to help students organize their academic tasks, manage assignments, and keep track of upcoming deadlines.

The goal of StudyFlow is to provide students with a simple and organized platform where they can manage their schoolwork and stay focused on their academic responsibilities.



## Project Objectives

The main objective of StudyFlow is to help students manage their academic responsibilities more efficiently.

The project aims to:

1. Provide a simple platform for organizing assignments and study tasks.
2. Allow students to create and manage their tasks.
3. Help students keep track of assignment deadlines.
4. Allow students to monitor their progress by viewing their tasks.
5. Create a user-friendly website that is easy to navigate.

StudyFlow focuses on making academic task management simpler and more organized for students.



## Project Features

StudyFlow is being developed with the following features:

### 1\. Homepage

* Introduces students to StudyFlow.
* Provides navigation to different sections.
* Includes buttons for adding and viewing tasks.
* Uses a simple, responsive design.

### 2\. Add Task

* Allows students to create new academic tasks.
* Helps students organize assignments and deadlines.
* Currently under development.

### 3\. My Tasks

* Displays tasks created by students.
* Helps students monitor their academic responsibilities.
* Currently under development.

### 4\. Task Management

* Supports organizing and tracking academic tasks.
* Additional functionality will be integrated as development progresses.

## Technologies Used

StudyFlow uses the following technologies:

* HTML5: Structures the website content.
* CSS3: Styles the website and its layout.
* JavaScript: Supports application functionality.
* Node.js: Provides the server-side runtime.
* Express.js: Handles server requests and routing.
* EJS: Generates dynamic HTML pages.
* Git: Tracks changes during development.
* GitHub: Supports collaboration and version control.





\## Authentication and Deployment (Ilham, Role 2: Backend, Authentication, Deployment)



\- \*\*Register:\*\* `routes/auth.js` validates the form, hashes the password with `bcryptjs`, and saves the user in MongoDB Atlas using the model in `models/User.js`. Passwords are never stored as plain text.

\- \*\*Login and logout:\*\* the login route compares the password to the saved hash and starts a session with `express-session`. Sessions are stored in Atlas with `connect-mongo`, so logins survive server restarts. Logout destroys the session.

\- \*\*Route protection:\*\* `middleware/auth.js` has `ensureAuth`, which redirects visitors who are not logged in to `/login`. It is used on the pages that add, edit and delete tasks. It also has `setUser`, which gives every EJS page the logged-in user's name.

\- \*\*Navigation:\*\* `views/partials/navbar.ejs` shows only a Login link when logged out and only a Logout link when logged in.

\- \*\*Deployment:\*\* the app runs on Render with the environment variables `MONGODB\_URI` and `SESSION\_SECRET`. The database is MongoDB Atlas.

\- \*\*Live site:\*\* https://studyflow-cgxg.onrender.com



\### Code sources

The authentication code (`models/User.js`, `middleware/auth.js`, `routes/auth.js`, the login and register views and the navbar change) was written with help from different sources such as chatgpt, gemini and claude using the standard usage patterns from the documentation of these packages: `bcryptjs`, `express-session`, `connect-mongo` and `mongoose` (all on npmjs.com). I tested all of it and can explain how each part works.

