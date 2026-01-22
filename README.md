# Task Management System

A full-stack task management application featuring a reliable Node.js backend and a modern Next.js frontend.

## 🚀 Technologies

- **Frontend**: Next.js 16, React 19, TailwindCSS 4, Lucide Icons
- **Backend**: Node.js, Express 5, Prisma ORM, SQLite
- **Languages**: TypeScript
- **Authentication**: JWT (Access & Refresh Tokens)

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### 🔧 Backend Setup (Server)

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the `server` directory. You can copy the structure from the example below:
   
   ```env
   DATABASE_URL="file:./dev.db"
   PORT=5000
   JWT_ACCESS_SECRET="your_access_secret_key"
   JWT_REFRESH_SECRET="your_refresh_secret_key"
   ```

4. Initialize the Database and Client:
   ```bash
   npx prisma generate
   # If you need to run migrations:
   # npx prisma migrate dev --name init
   ```

5. Start the Server:
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:5000`.

### 💻 Frontend Setup (Client)

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Development Server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`.

## 📂 Project Structure

- **client/**: Next.js frontend application
- **server/**: Express backend API
