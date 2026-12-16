# AI Smart College Assistant

A web-based academic portal for students, faculty, and administrators. The project combines academic workflows with an AI assistant intended to answer questions using college learning material.

![AI Smart College Assistant architecture](./Gemini_Generated_Image_ajo5v6ajo5v6ajo5.png)

> The diagram shows the target architecture from the project report. The implementation status and differences are documented below.

## Project at a glance

| Area | Current technology |
| --- | --- |
| Frontend | React 19, Vite 7, Bootstrap 5 |
| Backend | Java 21, Spring Boot 4.1, Spring Web |
| Data and security | MySQL, Spring Data JPA, Spring Security, JWT |
| AI and vector search | Spring AI, Google Gemini, Pinecone |

### User workspaces

- **Student:** dashboard, attendance, assignments, timetable, study resources, AI assistant, and placement practice.
- **Faculty:** course resources, attendance, assignments, notices, and timetable.
- **Admin:** student/faculty/course management, analytics, reports, a andudit logs, settings.

The web UI currently uses sample/demo data. It is not yet connected to the REST API.

## Architecture and workflows

```mermaid
flowchart LR
    U[Student / Faculty / Admin] --> UI[React web UI]
    UI -->|REST + JWT| API[Spring Boot API]
    API --> DB[(MySQL)]
    API --> FILES[Local PDF uploads]
    API --> AI[Spring AI]
    AI --> VDB[(Pinecone vector store)]
    AI --> GEMINI[Google Gemini]
```

### Intended document-grounded AI flow

1. Faculty uploads lecture notes or notices as PDFs.
2. The system extracts and chunks the PDF text.
3. Text chunks are embedded and stored in a vector database.
4. A student asks a question in the AI assistant.
5. Similar document chunks are retrieved.
6. The retrieved context and question are sent to the language model.
7. The assistant returns a context-aware answer.

### Current implementation versus the report

- The notes endpoint stores PDF files on disk and saves note metadata in MySQL.
- The current `/api/ai/ingest` service indexes **course records** into Pinecone; it does not yet extract or embed uploaded PDF text.
- The backend uses Spring AI with Gemini and Pinecone. The report's LangChain4j/PDFBox document-ingestion workflow is a planned target, not the current implementation.
- Login/register and academic endpoints exist, but the frontend is still a separate demo.

## Run locally on Windows

### Requirements

- JDK 21
- MySQL Server running locally, with a `root` account (the configured database username)
- Node.js 22.12+ and npm (frontend only)
- Google Gemini API key and Pinecone API key for the backend's AI/vector-store configuration
- A Pinecone index named `smart-college-index`

### 1. Start MySQL and create the schema

Check the installed MySQL service name before starting it. `MYSQL80` is a common name:

```powershell
Get-Service *mysql*
Start-Service MYSQL80
Test-NetConnection localhost -Port 3306
```

`TcpTestSucceeded` should be `True`. Skip `Start-Service` if the service is already running. Starting a service may require an elevated PowerShell window.

In MySQL Workbench, execute these scripts **in order** against a fresh database:

1. [`database/01_init_schema.sql`](./database/01_init_schema.sql) creates `smart_college_db` and the initial tables.
2. [`database/02_extended_schema..sql`](./database/02_extended_schema..sql) adds the extended tables.

The SQL scripts are not designed to be rerun over existing tables. The backend also has Hibernate `ddl-auto=update` enabled for its mapped entities.

### 2. Set backend environment variables

In the same PowerShell window that will run Spring Boot, set these values. Replace the placeholders locally; do not commit API keys or passwords.

```powershell
$env:DB_PASSWORD = "<your local MySQL root password>"
$env:GEMINI_API_KEY = "<your Gemini API key>"
$env:PINECONE_API_KEY = "<your Pinecone API key>"

$env:DB_PASSWORD = "root"
$env:GEMINI_API_KEY = "YOUR_GEMINI_API_KEY"
$env:PINECONE_API_KEY="pcsk_2gBxtJ_HcjoVUFQm4MKeCjBmhTeEnX8cU39ZF87huifEMgRLjA8JF1BXocf7FFX2DvgRcF"

$jwtBytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($jwtBes)
$env:JWT_SECRET = [Convert]::ToBase64String($jwtBytes)
$rng.Dispose()
Remove-Variable jwtBytes, rng
```

These variables are scoped to that PowerShell window. Set them again in any new terminal. `DB_PASSWORD` must match the local MySQL `root` password.
yt
### 3. Start the API

From the repository root:

```powershell
Set-Location .\backend\SmartAI_collage\SmartAI_collage
.\mvnw.cmd spring-boot:run
```

The API listens at `http://localhost:8080`. Watch the startup output for MySQL, Gemini, or Pinecone configuration errors. There is currently no health endpoint; `Test-NetConnection localhost -Port 8080` only checks that the port is open.

To run backend tests:

```powershell
Set-Location .\backend\SmartAI_collage\SmartAI_collage
.\mvnw.cmd test
```

### 4. Start the frontend (optional)

Open a second PowerShell window from the repository root:

```powershell
Set-Location .\frontend\AI-Smart-College-Assistant
npm ci
npm run dev
```

Open `http://localhost:5173`. The frontend currently uses demo data and does not call the backend endpoints yet.

## API reference

Base URL: `http://localhost:8080`

Only `/api/auth/**` is public. Send a valid token on every other endpoint:

```http
Authorization: Bearer <token>
```

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Register a user and return a JWT | No |
| `POST` | `/api/auth/login` | Authenticate and return a JWT | No |
| `POST` | `/api/courses` | Create a course | Yes |
| `GET` | `/api/courses` | List courses | Yes |
| `POST` | `/api/assignments` | Create an assignment | Yes |
| `GET` | `/api/assignments/course/{courseId}` | List assignments for a course | Yes |
| `POST` | `/api/attendance` | Record attendance | Yes |
| `GET` | `/api/attendance/student/{studentId}` | List attendance for a student | Yes |
| `POST` | `/api/timetable` | Create a timetable entry | Yes |
| `GET` | `/api/timetable/faculty/{facultyId}` | List a faculty member's timetable | Yes |
| `POST` | `/api/notifications/send` | Send a notification | Yes |
| `GET` | `/api/notifications/user/{userId}` | List a user's notifications | Yes |
| `PUT` | `/api/notifications/{notificationId}/read` | Mark a notification as read | Yes |
| `POST` | `/api/notes/upload` | Upload a PDF (`file`, `title`, `courseId` form fields) | Yes |
| `GET` | `/api/notes` | List notes | Yes |
| `GET` | `/api/notes/{noteId}` | Get a note | Yes |
| `POST` | `/api/ai/ingest` | Index course data into Pinecone | Yes |
| `POST` | `/api/ai/chat` | Ask the AI assistant a question | Yes |

### Local API walkthrough (PowerShell)

Run these commands in a second PowerShell window while the backend is running. They register a unique demo student, log in, create a course and assignment, and read the course's assignments.

```powershell
$baseUrl = "http://localhost:8080"
$suffix = Get-Date -Format "yyyyMMddHHmmss"
$studentId = "DEMO-$suffix"
$email = "demo.$suffix@example.com"
$password = "LocalDemo-Only-2026!"

$registerBody = @{
    userId = $studentId
    fullName = "Demo Student"
    email = $email
    password = $password
    role = "STUDENT"
} | ConvertTo-Json

Invoke-RestMethod `
    -Method Post `
    -Uri "$baseUrl/api/auth/register" `
    -ContentType "application/json" `
    -Body $registerBody

$loginBody = @{
    email = $email
    password = $password
} | ConvertTo-Json

$login = Invoke-RestMethod `
    -Method Post `
    -Uri "$baseUrl/api/auth/login" `
    -ContentType "application/json" `
    -Body $loginBody

$token = $login.data.token
$headers = @{ Authorization = "Bearer $token" }

$courseBody = @{
    courseCode = "D$suffix"
    courseName = "Local Demo Course"
    credits = 3
} | ConvertTo-Json

$course = Invoke-RestMethod `
    -Method Post `
    -Uri "$baseUrl/api/courses" `
    -Headers $headers `
    -ContentType "application/json" `
    -Body $courseBody

$assignmentBody = @{
    courseId = $course.courseId
    title = "Local API walkthrough"
    description = "Demo assignment created through the REST API"
    deadline = (Get-Date).AddDays(7).ToString("yyyy-MM-dd'T'HH:mm:ss")
    submissionLink = "https://example.com/submission"
} | ConvertTo-Json

Invoke-RestMethod `
    -Method Post `
    -Uri "$baseUrl/api/assignments" `
    -Headers $headers `
    -ContentType "application/json" `
    -Body $assignmentBody

Invoke-RestMethod `
    -Method Get `
    -Uri "$baseUrl/api/assignments/course/$($course.courseId)" `
    -Headers $headers
```

The registration service currently creates users with the `STUDENT` role regardless of the submitted `role` value. The unique IDs above allow you to rerun the walkthrough without conflicting with the previous demo account.

### Upload a PDF and try the AI endpoints

Replace the sample path with a real PDF. The upload endpoint requires a PDF file and the course ID created above:

```powershell
$noteFile = "C:\path\to\course-notes.pdf"

curl.exe --request POST "$baseUrl/api/notes/upload" `
    --header "Authorization: Bearer $token" `
    --form "title=Demo Course Notes" `
    --form "courseId=$($course.courseId)" `
    --form "file=@$($noteFile);type=application/pdf"
```

Ingest the current course records into Pinecone, then ask a question:

```powershell
Invoke-RestMethod `
    -Method Post `
    -Uri "$baseUrl/api/ai/ingest" `
    -Headers $headers

$questionBody = @{ question = "What courses are available?" } | ConvertTo-Json
Invoke-RestMethod `
    -Method Post `
    -Uri "$baseUrl/api/ai/chat" `
    -Headers $headers `
    -ContentType "application/json" `
    -Body $questionBody
```

The current ingestion endpoint indexes course rows, not uploaded PDF contents. PDF-based RAG ingestion is part of the planned next implementation phase.

## Current gaps and next steps

- Connect the React frontend to the REST API and configure local CORS.
- Enforce role-based authorization; currently all authenticated users can call all protected routes.
- Make registration honor the requested role, with an approved admin/faculty provisioning flow.
- Remove the unused password property from the authentication response DTO before production.
- Extract uploaded PDF text, chunk it, store embeddings, and return source references with AI answers.
- Add end-to-end API and browser tests, then containerize and deploy.

## Repository layout

```text
frontend/AI-Smart-College-Assistant/   React + Vite frontend
backend/SmartAI_collage/SmartAI_collage/ Spring Boot API
database/                              MySQL schema scripts
AI Smart College Assistant - Project Report.pdf
```
