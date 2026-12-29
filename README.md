
# Cloud AI Chatbot

An AI-powered document question-answering application that allows users to upload PDF documents and ask questions using natural language.

## Features

- Upload PDF documents.
- Extract text from PDF files.
- Ask questions about uploaded documents.
- Generate contextual answers using Groq AI.
- Interactive React-based chat interface.
- REST API backend built with FastAPI.
- PDF validation and file-size restrictions.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Python
- FastAPI
- Uvicorn
- PyPDF

**AI Integration**
- Groq API
- LLM-based question answering

**Tools**
- Git
- GitHub
- VS Code

## Project Structure

```text
Cloud_AI_Chatbot/
├── backend/
│   ├── routes/
│   ├── services/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   └── package.json
├── uploads/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Cloud_AI_Chatbot
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Start the backend:

```bash
uvicorn main:app --reload
```

Backend URL: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## How It Works

1. User uploads a PDF document.
2. FastAPI validates the uploaded file.
3. PyPDF extracts text from the document.
4. User submits a question through the React interface.
5. FastAPI sends the document content and question to Groq AI.
6. The AI generates a contextual response based on the document.

## Future Improvements

- Google Cloud Storage integration.
- Google Cloud Run deployment.
- Retrieval-Augmented Generation (RAG).
- Support for multiple document formats.
- User authentication and document management.

## Author

Srushti Shreedhar Muddi
