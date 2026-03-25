# TNemer - Tamil Nadu Emergency Response System
## Frontend Setup Guide

### 🎯 Project Overview
TNemer is a professional emergency disaster reporting and management system for Tamil Nadu. Built with React (Next.js) and connected to a FastAPI backend, it allows real-time disaster reporting with AI-powered priority scoring based on vulnerable populations.

### 🚀 Quick Start

#### 1. **Frontend Setup** (This Project)
The frontend is already configured and ready to use. Simply run:

```bash
npm install
npm run dev
```

The frontend will be available at: `http://localhost:3000`

#### 2. **Backend Setup** (Required for Full Functionality)
You need to run the Python FastAPI backend separately:

```bash
# Navigate to your backend directory
cd ../disaster_backend

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload
```

The backend will be available at: `http://localhost:8000`

**Important:** Both servers must be running for the application to work properly. The frontend makes API calls to `http://localhost:8000/report/` and `http://localhost:8000/reports/`.

---

### 📋 Features

#### **Home Page**
- Professional landing page with TN government branding
- Key features showcase
- Smart priority system explanation
- Call-to-action buttons for reporting

#### **Report Disaster Page** (`/report`)
Comprehensive disaster reporting form with:
- **Location**: Street/area name where disaster occurred
- **Demographics**: Track vulnerable populations
  - Total people affected
  - Women count
  - Pregnant women (Priority boost: +5)
  - Children (Priority boost: +2)
  - Elderly 65+ (Priority boost: +3)
- **Water Level**: Ankle, Knee, Waist, or Chest (for flood scenarios)
- **Photo Upload**: Evidence capture
- **Priority Scoring**: Automatic calculation of urgency
- **Severity Levels**: RED, ORANGE, YELLOW, GREEN

#### **Dashboard Page** (`/dashboard`)
Real-time monitoring with:
- Live report statistics
- Priority-based sorting (highest priority first)
- Search and filtering capabilities
- Detailed demographic information
- Water level tracking
- Auto-refresh every 30 seconds

---

### 🔗 API Integration

#### **Backend Requirements**
The backend must expose these endpoints:

**1. POST `/report/`** - Submit new disaster report
```
Parameters (FormData):
- street_name (string)
- total_people (int)
- women (int)
- pregnant (int)
- children (int)
- elderly (int)
- water_level (string: ankle/knee/waist/chest)
- image (file)

Response:
{
  "message": "Report submitted successfully",
  "priority_score": 18,
  "severity": "RED",
  "zip_file": "path/to/zip"
}
```

**2. GET `/reports/`** - Fetch all reports (sorted by priority)
```
Response: [
  {
    "id": 1,
    "street_name": "East Chennai",
    "total_people": 500,
    "women": 220,
    "pregnant": 15,
    "children": 80,
    "elderly": 45,
    "water_level": "chest",
    "priority_score": 18,
    "severity": "RED",
    "image_path": "/uploads/..."
  },
  ...
]
```

---

### 🎨 Styling & Colors

The application uses a professional government theme with:
- **Primary Color**: #ff6b35 (Orange - urgent action)
- **Secondary Color**: #004687 (Navy blue - official government)
- **Accent Color**: #00a651 (Green - safe/resolved)
- **Destructive**: #e74c3c (Red - critical)

All styling is done with Tailwind CSS v4.

---

### 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Tailwind config & theme
│   ├── page.tsx             # Homepage
│   ├── report/
│   │   └── page.tsx         # Report form
│   └── dashboard/
│       └── page.tsx         # Dashboard
├── components/
│   └── header.tsx           # Navigation header
├── public/
│   └── tn-logo.png          # Tamil Nadu government logo
└── package.json
```

---

### ⚙️ Configuration

#### Backend API URL
If your backend runs on a different URL, update the fetch calls in:
- `/app/report/page.tsx` (line ~80)
- `/app/dashboard/page.tsx` (line ~27)

Change from:
```javascript
const response = await fetch('http://localhost:8000/report/', ...)
```

To your actual backend URL:
```javascript
const response = await fetch('https://your-backend-url.com/report/', ...)
```

#### Environment Variables
Currently, no environment variables are required for the frontend. Add them if needed:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Then use in code:
```javascript
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
```

---

### 🧪 Testing

#### **Test Report Submission**
1. Go to `/report`
2. Fill in the form with test data:
   - Street: "Test Area"
   - Total People: 10
   - Women: 5
   - Pregnant: 1
   - Children: 2
   - Elderly: 1
   - Water Level: "waist"
3. Upload a test image
4. Submit
5. You should see a success message with priority score and severity level

#### **Test Dashboard**
1. Go to `/dashboard`
2. You should see reports sorted by priority score
3. Test filters and search functionality
4. Auto-refresh happens every 30 seconds

---

### 🐛 Troubleshooting

#### "Connection error. Make sure the backend server is running"
- [ ] Backend is running on `http://localhost:8000`
- [ ] Run: `uvicorn app.main:app --reload`
- [ ] Check backend console for errors

#### Frontend not updating with new reports
- [ ] Click refresh button on dashboard
- [ ] Wait 30 seconds for auto-refresh
- [ ] Check backend is responding to GET `/reports/`

#### Image upload not working
- [ ] Backend must have write access to `uploads/` directory
- [ ] Check backend logs for file write errors
- [ ] Ensure image file < 10MB

#### CORS errors
Add CORS middleware to your FastAPI backend:
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

### 📱 Responsive Design
The application is fully responsive and works on:
- Desktop (1920px+)
- Tablet (768px - 1919px)
- Mobile (< 768px)

---

### 🔒 Security Notes
- Images are compressed server-side for storage efficiency
- All reports are packaged with JSON metadata and ZIP'd
- Frontend validates form inputs before submission
- Backend handles priority scoring algorithm

---

### 📞 Support
For issues or questions about the implementation:
1. Check backend logs: `uvicorn app.main:app --reload`
2. Open browser console (F12) for frontend errors
3. Verify API endpoints are accessible at `/docs` (Swagger UI)

---

### 🎓 Learning Points
This implementation demonstrates:
- ✅ Next.js with React hooks (useState, useEffect, useMemo)
- ✅ FormData API for file uploads
- ✅ Async/await with error handling
- ✅ Real-time data fetching and refresh
- ✅ Responsive Tailwind CSS design
- ✅ Component composition (Header, Dashboard, Forms)
- ✅ Government branding & professional UI

---

**Last Updated**: February 2024  
**Version**: 1.0.0  
**Status**: Production Ready
