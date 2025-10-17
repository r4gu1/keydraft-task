# Server (Express + Mongoose)

This small server provides a branches API for the frontend.

Setup

1. Install dependencies (from `server` folder):

```powershell
cd /d d:\Intern\my-app\server
npm install
```

2. Create `.env` (already included in repo for testing) or edit `.env`:

```
MONGO_URI=mongodb+srv://ragul:1234@cluster0.qbjp36g.mongodb.net/mydb?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
```

3. Start server:

```powershell
npm run dev
```

The API endpoints:
- GET /api/branches
- POST /api/branches

Make sure the React app (frontend) runs on http://localhost:3000 so CORS works.
