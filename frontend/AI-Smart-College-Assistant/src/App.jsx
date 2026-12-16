import React, { useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

import StudentDashboard from "./pages/student/StudentDashboard";
import AIAssistant from "./pages/student/AIAssistant";
import Attendance from "./pages/student/Attendance";
import Assignments from "./pages/student/Assignments";
import Timetable from "./pages/student/Timetable";
import Documents from "./pages/student/Documents";
import StudyPlanner from "./pages/student/StudyPlanner";
import Quiz from "./pages/student/Quiz";
import CodingPractice from "./pages/student/CodingPractice";
import MockInterview from "./pages/student/MockInterview";
import Placement from "./pages/student/Placement";
import Notifications from "./pages/student/Notifications";
import Profile from "./pages/student/Profile";
import Settings from "./pages/student/Settings";

import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import UploadMaterial from "./pages/faculty/UploadMaterial";
import FacultyAttendance from "./pages/faculty/FacultyAttendance";
import FacultyAssignments from "./pages/faculty/FacultyAssignments";
import FacultyNotices from "./pages/faculty/FacultyNotices";
import FacultyTimetable from "./pages/faculty/FacultyTimetable";
import FacultyProfile from "./pages/faculty/FacultyProfile";
import FacultySettings from "./pages/faculty/FacultySettings";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminFaculty from "./pages/admin/AdminFaculty";
import AdminCourses from "./pages/admin/AdminCourses";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminReports from "./pages/admin/AdminReports";
import AdminAuditLogs from "./pages/admin/AdminAuditLogs";
import AdminProfile from "./pages/admin/AdminProfile";
import AdminSettings from "./pages/admin/AdminSettings";

const architectureSteps = [
  {
    title: "React.js UI",
    icon: "bi-window",
    detail: "Students, faculty, and administrators use one responsive portal for their daily work.",
  },
  {
    title: "REST API + JWT",
    icon: "bi-shield-lock",
    detail: "The frontend will send authenticated requests to role-protected REST endpoints.",
  },
  {
    title: "Spring Boot",
    icon: "bi-gear-wide-connected",
    detail: "Backend services coordinate academic records, notifications, and AI requests.",
  },
  {
    title: "MySQL + Vector DB",
    icon: "bi-database",
    detail: "MySQL stores structured college data; a vector store keeps searchable document embeddings.",
  },
  {
    title: "LangChain4j + Gemini",
    icon: "bi-stars",
    detail: "Relevant document context is passed to Gemini to generate grounded answers.",
  },
];

const ragSteps = [
  ["01", "Faculty adds material", "Course notes and college notices enter the knowledge workflow."],
  ["02", "Text is prepared", "PDF text is extracted, split into useful chunks, and embedded."],
  ["03", "Student asks", "A student submits a question in the academic assistant."],
  ["04", "Context is retrieved", "Similar document passages are found in the vector database."],
  ["05", "Answer is grounded", "Gemini receives the question and context; the UI presents the response."],
];

const portalRoles = [
  {
    id: "student",
    label: "Student",
    icon: "bi-mortarboard",
    description: "Track classes, assignments, attendance, and placement preparation.",
  },
  {
    id: "faculty",
    label: "Faculty",
    icon: "bi-person-workspace",
    description: "Share course resources, manage attendance, and publish notices.",
  },
  {
    id: "admin",
    label: "Admin",
    icon: "bi-shield-check",
    description: "Oversee users, courses, reports, and academic activity.",
  },
];

function Home() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState("student");
  const currentRole = portalRoles.find((role) => role.id === selectedRole);

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <Link className="landing-brand" to="/">
          <span className="landing-brand-icon"><i className="bi bi-stars" /></span>
          <span><strong>Smart College</strong><small>AI assistant</small></span>
        </Link>
        <nav className="landing-nav-links" aria-label="Main navigation">
          <a href="#workflow">How it works</a>
          <a href="#portals">Portals</a>
          <Link className="landing-login-link" to="/login">Log in <i className="bi bi-arrow-up-right" /></Link>
        </nav>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <div className="landing-eyebrow"><span /> THE SMARTER CAMPUS, CONNECTED</div>
            <h1>College life,<br /><span>all in one place.</span></h1>
            <p className="landing-intro">
              Academic tools, campus updates, and document-grounded AI support
              for students, faculty, and administrators.
            </p>
            <div className="landing-hero-actions">
              <a className="landing-primary-button" href="#portals">
                Explore the portals <i className="bi bi-arrow-down-right" />
              </a>
              <a className="landing-secondary-button" href="#workflow">
                See how AI works
              </a>
            </div>
            <div className="landing-role-summary">
              <span className="landing-avatar-stack" aria-hidden="true">
                <i className="bi bi-mortarboard-fill" />
                <i className="bi bi-person-workspace" />
                <i className="bi bi-shield-fill-check" />
              </span>
              <span>One connected workspace for your whole college</span>
            </div>
          </div>

          <section className="architecture-card" aria-labelledby="architecture-title">
            <div className="architecture-card-heading">
              <div>
                <span className="architecture-overline">PLATFORM OVERVIEW</span>
                <h2 id="architecture-title">A clear path from question to answer</h2>
              </div>
              <span className="architecture-status"><i /> DEMO</span>
            </div>
            <div className="architecture-steps" aria-label="Application architecture">
              {architectureSteps.map((step, index) => (
                <React.Fragment key={step.title}>
                  <button
                    type="button"
                    className={`architecture-step ${activeStep === index ? "is-active" : ""}`}
                    onClick={() => setActiveStep(index)}
                    aria-pressed={activeStep === index}
                  >
                    <span className="architecture-step-icon"><i className={`bi ${step.icon}`} /></span>
                    <span className="architecture-step-copy">
                      <strong>{step.title}</strong>
                      <small>{index === 0 ? "Experience" : index < 3 ? "Application layer" : "Data & AI layer"}</small>
                    </span>
                    {index < architectureSteps.length - 1 && <i className="bi bi-arrow-down architecture-step-arrow" aria-hidden="true" />}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="architecture-detail" role="status" aria-live="polite">
              <span className="architecture-detail-icon"><i className={`bi ${architectureSteps[activeStep].icon}`} /></span>
              <p><strong>{architectureSteps[activeStep].title}</strong>{architectureSteps[activeStep].detail}</p>
            </div>
            <div className="architecture-card-footer">
              <span><i className="bi bi-info-circle" /> Frontend preview with sample data</span>
              <span>Backend comes next</span>
            </div>
          </section>
        </section>

        <section className="landing-workflow" id="workflow">
          <div className="landing-section-heading">
            <div>
              <span className="landing-eyebrow">DOCUMENT-BASED AI</span>
              <h2>Answers with college context</h2>
            </div>
            <p>Instead of guessing, the assistant uses relevant passages from approved college material.</p>
          </div>
          <div className="rag-flow">
            {ragSteps.map(([number, title, description], index) => (
              <article className="rag-flow-step" key={number}>
                <span className="rag-step-number">{number}</span>
                <span className="rag-step-icon">
                  <i className={`bi ${["bi-cloud-arrow-up", "bi-file-earmark-text", "bi-chat-dots", "bi-search", "bi-stars"][index]}`} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                {index < ragSteps.length - 1 && <i className="bi bi-arrow-right rag-flow-arrow" aria-hidden="true" />}
              </article>
            ))}
          </div>
        </section>

        <section className="landing-portals" id="portals">
          <div className="landing-section-heading">
            <div>
              <span className="landing-eyebrow">BUILT AROUND YOUR ROLE</span>
              <h2>Where would you like to start?</h2>
            </div>
            <p>Choose a workspace to preview. Role-based sign-in will connect to the backend in the next phase.</p>
          </div>
          <div className="portal-role-grid">
            {portalRoles.map((role) => (
              <button
                type="button"
                key={role.id}
                className={`portal-role-card ${selectedRole === role.id ? "is-selected" : ""}`}
                onClick={() => setSelectedRole(role.id)}
                aria-pressed={selectedRole === role.id}
              >
                <span className="portal-role-icon"><i className={`bi ${role.icon}`} /></span>
                <span className="portal-role-name">{role.label}<i className="bi bi-arrow-up-right" /></span>
                <span className="portal-role-description">{role.description}</span>
              </button>
            ))}
          </div>
          <div className="portal-role-cta">
            <span><strong>{currentRole.label} workspace</strong><small>Continue to the demo sign-in screen</small></span>
            <Link to={`/login?role=${selectedRole}`} className="landing-primary-button">
              Continue as {currentRole.label} <i className="bi bi-arrow-right" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <span><i className="bi bi-stars" /> AI Smart College Assistant</span>
        <span>Prototype mode: changes are not saved to a server yet.</span>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* Student pages implemented in this frontend */}
        <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/ai-assistant" element={<AIAssistant />} />
        <Route path="/student/attendance" element={<Attendance />} />
        <Route path="/student/assignments" element={<Assignments />} />
        <Route path="/student/timetable" element={<Timetable />} />
        <Route path="/student/documents" element={<Documents />} />
        <Route path="/student/study-planner" element={<StudyPlanner />} />
        <Route path="/student/quiz" element={<Quiz />} />
        <Route path="/student/coding-practice" element={<CodingPractice />} />
        <Route path="/student/mock-interview" element={<MockInterview />} />
        <Route path="/student/placement" element={<Placement />} />
        <Route path="/student/notifications" element={<Notifications />} />
        <Route path="/student/profile" element={<Profile />} />
        <Route path="/student/settings" element={<Settings />} />

        {/* Faculty workspace */}
        <Route path="/faculty" element={<Navigate to="/faculty/dashboard" replace />} />
        <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
        <Route path="/faculty/upload-material" element={<UploadMaterial />} />
        <Route path="/faculty/attendance" element={<FacultyAttendance />} />
        <Route path="/faculty/assignments" element={<FacultyAssignments />} />
        <Route path="/faculty/notices" element={<FacultyNotices />} />
        <Route path="/faculty/timetable" element={<FacultyTimetable />} />
        <Route path="/faculty/profile" element={<FacultyProfile />} />
        <Route path="/faculty/settings" element={<FacultySettings />} />

        {/* Admin workspace */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<AdminStudents />} />
        <Route path="/admin/faculty" element={<AdminFaculty />} />
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
