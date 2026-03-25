npm # TNemer - Tamil Nadu Emergency Response System

A full-stack disaster reporting and management system with real-time priority scoring.

## 🏗️ Project Structure

```
TNemer/
├── disaster_backend/     # FastAPI backend
│   ├── app/
│   │   ├── main.py      # Main FastAPI application
│   │   ├── models.py    # SQLAlchemy models
│   │   ├── schemas.py   # Pydantic schemas
│   │   ├── database.py  # Database configuration
│   │   ├── services.py  # Business logic
│   │   └── utils.py     # Utility functions
│   ├── requirements.txt
│   └── run.py           # Server entry point
│
└── disaster_frontend/   # Next.js frontend
    ├── app/
    │   ├── page.tsx     # Home page
    │   ├── report/      # Report submission page
    │   └── dashboard/   # Dashboard page
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+ with pip
- Node.js 18+ with npm/pnpm

### Backend Setup

1. Navigate to backend directory:
```bash
cd disaster_backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Run the backend server:
```bash
python run.py
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd disaster_frontend
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

The frontend will be available at `http://localhost:3000`

## 🔌 Connection

The frontend and backend are now properly connected:

- **CORS**: Backend has CORS middleware configured to allow requests from `http://localhost:3000`
- **API Endpoints**:
  - `POST /report/` - Submit a new disaster report
  - `GET /reports/` - Get all reports (sorted by priority)
- **Static Files**: Uploaded images are served at `/uploads/`

## 📝 Features

### Backend Features
- ✅ FastAPI REST API
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS middleware for frontend communication
- ✅ Static file serving for images
- ✅ Image compression
- ✅ Priority scoring algorithm
- ✅ ZIP file generation for reports

### Frontend Features
- ✅ Next.js 16 with React 19
- ✅ Modern UI with Tailwind CSS
- ✅ Disaster report submission form
- ✅ Real-time dashboard with filtering
- ✅ Priority-based sorting
- ✅ Error handling and user feedback

## 🐛 Troubleshooting

### Backend not starting
- Ensure Python dependencies are installed: `pip install -r requirements.txt`
- Check if port 8000 is available
- Verify database file permissions

### Frontend can't connect to backend
- Ensure backend is running on `http://localhost:8000`
- Check browser console for CORS errors
- Verify CORS middleware is configured in `app/main.py`

### Image upload issues
- Ensure `uploads/` directory exists and is writable
- Check file size limits
- Verify PIL/Pillow is installed

## 📚 API Documentation

Once the backend is running, visit `http://localhost:8000/docs` for interactive API documentation (Swagger UI).

## 🔒 Security Notes

- For production, update CORS origins to your actual domain
- Add authentication/authorization
- Use environment variables for sensitive configuration
- Implement rate limiting
- Add input validation and sanitization
