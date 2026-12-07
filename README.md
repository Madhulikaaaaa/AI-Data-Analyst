# AI Data Analyst 📊

An AI-powered data analytics platform that allows users to explore datasets using natural language. Instead of manually writing SQL queries, users can simply ask questions about their data and receive query results along with interactive visualizations.

The application integrates **Generative AI, Python, and full-stack web development** to make data analysis more accessible and intuitive.

## ✨ Features

- **Dataset Upload:** Upload CSV datasets and automatically convert them into SQLite database tables.
- **Natural Language to SQL:** Ask questions about your data in plain English and generate SQL queries using Groq's Llama 3.3 70B model.
- **Automated Query Execution:** Execute AI-generated SQL queries and retrieve structured results.
- **Interactive Visualizations:** Explore query results through Bar, Line, and Pie charts.
- **Searchable Results:** View and search query results in a structured data table.
- **Dataset Statistics:** View dataset information, including row count, column count, and table name.
- **Interactive Dashboard:** Access dataset uploads, AI queries, statistics, and visualizations through a unified dashboard.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | SQLite, SQLAlchemy |
| Generative AI | Groq API, Llama 3.3 70B |
| Data Processing | Pandas |
| Data Visualization | Recharts |
| API Communication | Axios |

## 🏗️ Project Architecture

The application follows a client-server architecture:

1. **Frontend:** React provides the interactive dashboard for uploading datasets and asking questions.
2. **Backend:** FastAPI handles file uploads, database operations, and AI requests.
3. **Database:** SQLite stores uploaded datasets as tables.
4. **AI Integration:** Groq's Llama model receives the database schema and natural-language question to generate SQL queries.
5. **Visualization:** Query results are displayed through interactive charts and searchable tables.

## 📂 Project Structure

```text
AI-Data-Analyst/
│
├── backend/
│   ├── app.py
│   ├── ai.py
│   ├── upload.py
│   ├── query.py
│   ├── database.py
│   ├── charts.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Madhulikaaaaa/AI-Data-Analyst.git

cd AI-Data-Analyst
```

### 2. Backend Setup

Create and activate a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r backend/requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root directory:

```env
GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder with your Groq API key.

### 4. Start the Backend

Run the following command from the project root:

```bash
uvicorn backend.app:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## 🔄 How It Works

1. Upload a CSV dataset through the dashboard.
2. The backend processes the dataset using Pandas and stores it in SQLite.
3. Enter a natural-language question about the uploaded data.
4. The AI model receives the database schema and generates an SQL query.
5. FastAPI executes the generated query and returns the results.
6. The frontend displays the results in a searchable table and interactive charts.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend status |
| POST | `/upload` | Upload and process a dataset |
| POST | `/ask` | Generate and execute AI-based SQL |
| POST | `/query` | Execute a SQL query |

## 🔮 Future Improvements

- Support additional dataset formats and larger datasets.
- Add SQL query validation and safer execution.
- Introduce automated chart recommendations.
- Add data cleaning and preprocessing capabilities.
- Support exporting query results and visualizations.
- Improve AI-generated insights and analytical summaries.

## 👩‍💻 Author

**Madhulika**

Computer Science Undergraduate  
IIIT Dharwad

[GitHub Profile](https://github.com/Madhulikaaaaa)

---

*Built to make data analysis simpler through Generative AI and intelligent automation.*
