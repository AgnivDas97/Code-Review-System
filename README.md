# AI Code Review System

A full-stack application for AI-powered code reviews using Google's Gemini API.

## Features

- **Multi-language support**: JavaScript, TypeScript/React, Python, C#/.NET
- **Syntax highlighting**: Real-time code highlighting in the editor
- **AI-powered reviews**: Detailed feedback from Google's Gemini AI
- **Responsive design**: Beautiful UI built with React and Tailwind CSS
- **REST API**: Express.js backend with error handling and logging
- **Docker support**: Containerized deployment ready

## Project Structure

```
├── server/
│   ├── config/          # Configuration files
│   ├── controllers/      # Request handlers
│   ├── routes/          # API routes
│   ├── services/        # Business logic (Gemini API)
│   ├── utils/           # Utility functions (logging)
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── code-review-ui/
│   ├── src/
│   │   ├── App.tsx      # Main React component
│   │   └── main.tsx     # App entry point
│   └── package.json     # Frontend dependencies
└── .env                 # Environment variables
```

## Setup

### Backend

1. Install dependencies:
```bash
cd server
npm install
```

2. Create `.env` file with:
```
GOOGLE_API_KEY=your_api_key_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

3. Start the server:
```bash
npm run dev
# or
node server.js
```

Server will run on `http://localhost:5000`

### Frontend

1. Install dependencies:
```bash
cd code-review-ui
npm install
```

2. Start development server:
```bash
npm run dev
```

UI will run on `http://localhost:5173`

## API Endpoints

### POST `/api/review`
Submit code for review

**Request:**
```json
{
  "code": "function add(a, b) { return a + b; }",
  "language": "javascript"
}
```

**Response:**
```json
{
  "success": true,
  "feedback": "# Code Review\n...",
  "timestamp": "2026-04-15T10:30:00.000Z"
}
```

### GET `/health`
Check server health

## Technologies

- **Backend**: Node.js, Express.js, Google Generative AI API
- **Frontend**: React, TypeScript, Tailwind CSS, Monaco Editor
- **Database**: None (stateless API)
- **Deployment**: Docker ready

## Development

### Environment Variables

- `GOOGLE_API_KEY`: Your Google Gemini API key
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `CORS_ORIGIN`: Frontend URL for CORS

## Scripts

**Backend:**
- `npm run dev` - Start with nodemon
- `npm start` - Start server
- `npm run build` - Build Docker image

**Frontend:**
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Error Handling

- Request validation
- Gemini API error handling
- CORS configuration
- Comprehensive logging

## License

MIT
