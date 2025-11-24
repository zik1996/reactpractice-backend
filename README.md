🚀 Node.js + Express + MongoDB Backend

This is a clean and production-ready backend project built using:

Node.js

Express.js

MongoDB

dotenv

Modular routes & controllers

Project follows a professional folder structure and is easy to scale and maintain.

src/
│
├── server.js
├── app.js
│
├── config/
│ └── db.js
│
├── routes/
│ ├── categoryRoutes.js
│ ├── userRoutes.js
│ └── videoRoutes.js
│
├── controllers/
│ ├── categoryController.js
│ ├── userController.js
│ └── videoController.js
│
└── utils/
.env and node_modules are not included (ignored using .gitignore).

🔧 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

2️⃣ Navigate into the project
cd your-project-name

3️⃣ Install dependencies
npm install

⚙️ Environment Variables (.env)

Create a .env file in the root folder:

MONGO_URI=mongodb://localhost:27017/
DB_NAME=reactpracticedb
PORT=3000

▶️ Start the Server
npm start
http://localhost:3000

📌 API Endpoints

| Method | Endpoint          | Description           |
| ------ | ----------------- | --------------------- |
| GET    | `/categories`     | Get all categories    |
| GET    | `/categories/:id` | Get a single category |
| POST   | `/categories`     | Add a new category    |

👥 User API

| Method | Endpoint | Description    |
| ------ | -------- | -------------- |
| GET    | `/users` | Get all users  |
| POST   | `/users` | Add a new user |

🎬 Videos API

| Method | Endpoint      | Description        |
| ------ | ------------- | ------------------ |
| GET    | `/videos`     | Get all videos     |
| GET    | `/videos/:id` | Get a single video |
| POST   | `/videos`     | Add a new video    |
| PUT    | `/videos/:id` | Update a video     |
| DELETE | `/videos/:id` | Delete a video     |

🧰 Technologies Used

Node.js
Express.js
MongoDB
dotenv
CORS
JavaScript (ES6)

📜 License

This project is free to use and modify.

🎉 Thank you for checking out the project!
