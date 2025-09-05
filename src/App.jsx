import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CreateNotePage from "./CreateNotePage";
import NotesListPage from "./NotesListPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Login />;
}

export default function App() {
  return (
    <Router>
      <div className="container">
        <nav className="navbar">
          {!localStorage.getItem("token") ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign up</Link>
            </>
          ) : (
            <>
              <Link to="/notes">All Notes</Link>
              <Link to="/">Create Note</Link>
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/login";
                }}
              >
                Logout
              </button>
            </>
          )}
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <NotesListPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/create"
            element={
              <PrivateRoute>
                <CreateNotePage />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </Router>
  );
}
