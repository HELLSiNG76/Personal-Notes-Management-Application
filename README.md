# 📝 My Personal Notes

A full-stack note-taking application built using the **MERN stack (MongoDB, Express.js, React.js, Node.js)**. It allows users to create, view, edit, and delete personal notes through a simple React interface backed by REST APIs and MongoDB persistence.

The project demonstrates the implementation of a complete frontend-to-backend workflow, including React state management, REST API communication, Express routing, controller-based request handling, and database operations using Mongoose.

---

## 🚀 Features

- **Create Notes:** Add new notes with a title and description.
- **View Notes:** Fetch and display saved notes from MongoDB.
- **Edit Notes:** Update existing notes.
- **Delete Notes:** Remove notes when they are no longer required.
- **REST API Integration:** Communicate between frontend and backend using Axios.
- **Database Persistence:** Store notes permanently using MongoDB.
- **Component-Based UI:** Build the frontend using reusable React components.
- **Modular Backend:** Separate routes, controllers, and database models for maintainability.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| JavaScript | Application logic |
| Axios | HTTP requests and API communication |
| Node.js | Backend runtime |
| Express.js | REST API and server management |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |

---

## 🏗️ System Architecture

The application follows a **three-layer architecture** consisting of the Browser Client, API Layer, and Persistence Layer.

### Architecture Diagram

```mermaid
flowchart TB
    subgraph CLIENT["Browser Client"]
        A["main.jsx<br/>React Entry Point"]
        B["App.jsx<br/>Application Shell"]
        C["NoteForm.jsx<br/>Note Management"]
        A -->|Mounts App| B
        B -->|Renders| C
    end

    subgraph API["API Layer"]
        D["server.js<br/>Express Server"]
        E["noteRoutes.js<br/>API Routes"]
        F["noteControllers.js<br/>Request Handlers"]
        D -->|Mounts Routes| E
        E -->|Dispatches Actions| F
    end

    subgraph DB["Persistence Layer"]
        G["Note.js<br/>Mongoose Model"]
        H[("MongoDB")]
        G -->|Persists Documents| H
    end

    C -->|Axios REST Requests| D
    F -->|Database Operations| G
```

### Architecture Breakdown

**1. Browser Client (Frontend)**

- `main.jsx` – Entry point of the React application.
- `App.jsx` – Main application component that renders the interface.
- `NoteForm.jsx` – Handles note creation, editing, deletion, and fetching notes from the backend.

**2. API Layer (Backend)**

- `server.js` – Initializes the Express server, database connection, and API routes.
- `noteRoutes.js` – Defines API endpoints and maps incoming requests to controllers.
- `noteControllers.js` – Contains the business logic for handling note-related operations.

**3. Persistence Layer (Database)**

- `Note.js` – Defines the Mongoose schema and model for notes.
- `MongoDB` – Stores note documents and maintains data persistence.

---

## 📂 Project Structure

```text
My-Personal-Notes/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── NoteForm.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── controllers/
│   │   └── noteControllers.js
│   │
│   ├── models/
│   │   └── Note.js
│   │
│   ├── routes/
│   │   └── noteRoutes.js
│   │
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## ⚙️ Application Workflow

The application follows this request-response lifecycle:

1. The user interacts with the React frontend.
2. `NoteForm.jsx` manages the note-related UI and application state.
3. Axios sends an HTTP request to the Express backend.
4. Express receives the request and forwards it to the appropriate route.
5. The route invokes the corresponding controller function.
6. The controller performs the required operation using the Mongoose model.
7. MongoDB stores, retrieves, updates, or deletes the note.
8. The backend returns a response to the frontend.
9. React updates the interface to reflect the latest data.

---

## 💻 Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project:

```bash
cd My-Personal-Notes
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

Start the backend using the script configured in your `package.json`.

For example:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔌 API Overview

The frontend communicates with the backend through REST APIs using Axios.

| HTTP Method | Operation | Description |
|---|---|---|
| GET | Fetch Notes | Retrieve saved notes |
| POST | Create Note | Add a new note |
| PUT/PATCH | Update Note | Modify an existing note |
| DELETE | Delete Note | Remove a note |

**Note:** The currently implemented fetch endpoint is:

```http
GET /api/notes/get
```

Other endpoint paths should match the implementations in `noteRoutes.js`.

---

## 🗄️ Database Structure

The application uses MongoDB to store notes as documents.

A note contains:

| Field | Description |
|---|---|
| `_id` | Unique MongoDB document identifier |
| `title` | Title of the note |
| `description` | Description or content of the note |

Mongoose manages the schema and database interactions.

---

## 📚 Key Concepts Demonstrated

This project provides practical experience with:

- React Hooks (`useState`, `useEffect`)
- Component-based architecture
- Handling forms and user events
- CRUD operations
- REST API development
- Axios HTTP requests
- Express middleware and routing
- Controller-based backend architecture
- MongoDB and Mongoose
- Environment variable configuration
- Frontend-backend integration

---

## 🔮 Future Improvements

Some planned enhancements include:

- User authentication and authorization using JWT.
- Individual user accounts and private notes.
- Search and filter functionality.
- Note categories and tagging.
- Rich-text editing support.
- Pagination for handling large collections.
- Responsive UI improvements.
- Deployment using cloud hosting services.

---

## 👨‍💻 Author

**Kartik Krishna**

B.Tech – Electronics & Communication Engineering

- GitHub: [Your GitHub Profile](https://github.com/)
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/)

---

⭐ If you find this project useful, consider giving it a star!
