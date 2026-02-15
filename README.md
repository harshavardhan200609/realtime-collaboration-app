\# Realtime Collaboration App



\## Overview

This is a full-stack realtime collaboration application similar to Trello. Users can create boards, lists, and tasks, assign users, and see realtime updates.



\## Features



\- User Authentication (Signup/Login)

\- Create Boards

\- Create Lists inside Boards

\- Create, Update, Delete Tasks

\- Drag and Drop Tasks across Lists

\- Assign Users to Tasks

\- Realtime Updates using Socket.io

\- MongoDB Database Integration

\- React Frontend with Tailwind CSS



\## Tech Stack



Frontend:

\- React.js

\- Tailwind CSS

\- Socket.io Client



Backend:

\- Node.js

\- Express.js

\- MongoDB

\- Socket.io

\- JWT Authentication



Database:

\- MongoDB



---



\## Installation and Setup



\### Clone repository



```bash

git clone https://github.com/harshavardhan200609/realtime-collaboration-app.git





npm install

node server.js



Backend runs on:

http://localhost:5000



Frontend setup

npm install

npm start



Frontend runs on:

http://localhost:3000



Database Schema



User:



name



email



password



Board:



title



ownerId



List:



title



boardId



Task:



title



description



listId



assignedTo



API Endpoints



Authentication:



POST /api/auth/signup



POST /api/auth/login



Boards:



POST /api/boards/create



GET /api/boards/all/:userId



Lists:



POST /api/lists/create



GET /api/lists/:boardId



Tasks:



POST /api/tasks/create



PUT /api/tasks/update/:taskId



DELETE /api/tasks/:taskId



PUT /api/tasks/move/:taskId



Realtime Implementation



Socket.io is used for realtime updates.



Events:



taskCreated



taskUpdated



taskDeleted



taskMoved



Frontend listens to events and updates UI instantly.



Demo Credentials



Email: test@test.com



Password: 123456



Author



Harsha Vardhan Marepalli

