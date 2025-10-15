import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import TeacherDashboard from "./pages/teacher-dashboard";
import StudentDashboard from "./pages/student-dashboard";
import CreateAssignment from "./pages/create-assignment";
import Submissions from "./pages/submissions";
import { AuthProvider } from "./context/auth-context";
import PrivateRoute from "./routes/private-route";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* Teacher protected routes */}
          <Route element={<PrivateRoute role="teacher" />}>
            <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
            <Route path="/create-assignment" element={<CreateAssignment />} />
            <Route path="/submissions/:id" element={<Submissions />} />
          </Route>

          {/* Student protected routes */}
          <Route element={<PrivateRoute role="student" />}>
            <Route path="/student-dashboard" element={<StudentDashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
