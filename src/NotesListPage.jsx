import { useEffect, useState } from "react";
import api from "./api/axios";
import LogoutButton from "./components/LogoutButton";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function NotesListPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await api.get("/notes/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const sorted = res.data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setNotes(sorted);
    } catch (err) {
      console.error("Failed to fetch notes", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const del = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      load();
    } catch (err) {
      console.error("Failed to delete note", err);
    }
  };

  const edit = async (note) => {
    localStorage.setItem("editNote", JSON.stringify(note));
    window.location.href = "/";
  };

  if (loading) return <p className="loading">Loading notes...</p>;

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Your Notes</h1>
        <div className="actions">
          <button
            onClick={() => nav("/create")}
            className="btn btn-success"
          >
            Create Note
          </button>
          <LogoutButton className="btn btn-secondary">Logout</LogoutButton>
        </div>
      </header>

      {notes.length === 0 ? (
        <p className="empty">No notes yet.</p>
      ) : (
        <ul className="notes-grid">
          {notes.map((n) => (
            <li key={n.id} className="note-card">
              <div className="note-title">{n.title}</div>
              <div className="note-content">{n.content}</div>
              <div className="note-actions">
                <button
                  className="btn btn-danger"
                  onClick={() => del(n.id)}
                >
                  Delete
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => edit(n)}
                >
                  Update
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
