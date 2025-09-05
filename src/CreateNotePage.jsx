import { useState } from "react";
import { useNavigate } from "react-router-dom";  // ✅ import navigate
import api from "./api/axios";
import LogoutButton from "./components/LogoutButton";

export default function CreateNotePage() {
  const [form, setForm] = useState({ id: null, title: "", content: "" });
  const navigate = useNavigate(); // ✅ hook for redirecting

  const save = async (e) => {
    e.preventDefault();

    try {
      // Get JWT token from localStorage
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to create a note");
        return;
      }

      const config = {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` // ✅ send JWT
        },
      };

      if (form.id) {
        await api.put(`/notes/${form.id}`, { title: form.title, content: form.content }, config);
      } else {
        await api.post("/notes", { title: form.title, content: form.content }, config);
      }

      setForm({ id: null, title: "", content: "" });

      // ✅ Redirect to notes list page after saving
      navigate("/notes");
    } catch (err) {
      console.error(err);
      alert("Failed to save note. Check console for details.");
    }
  };

  return (
    <div className="form-container">
      <h1>{form.id ? "Update Note" : "Create Note"}</h1>
      <form onSubmit={save}>
        <input
          className="input-field"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          className="textarea-field"
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />
        <button className="btn save-btn" type="submit">
          {form.id ? "Update" : "Save"}
        </button>
      </form>
      <div style={{ marginTop: 20 }}>
        <LogoutButton>Logout (again)</LogoutButton>
      </div>
    </div>
  );
}
