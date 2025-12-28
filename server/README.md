# AuditBuddy Server

Backend server for handling OpenAI API calls for generating audit questions.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the server directory:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### POST /api/generate-questions

Generate audit questions using OpenAI API.

**Request Body:**
```json
{
  "title": "ISO IEC 27001/27002",
  "organization": "International Organization for Standardization",
  "count": 10
}
```

**Response:**
```json
{
  "questions": [
    {
      "question": "Has an information security policy been established?",
      "reference": "ISO 27001",
      "applicability": "Yes/No/N",
      "compliance": "Yes/No/N"
    }
  ]
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## Environment Variables

- `OPENAI_API_KEY` (required): Your OpenAI API key
- `PORT` (optional): Server port (defaults to 3001)



