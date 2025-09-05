import React from "react";
import ReactDOM from "react-dom/client"; 
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CreateNotePage from "./CreateNotePage.jsx";
import NotesListPage from "./NotesListPage.jsx";
import Signup from "./pages/Signup.jsx";  
import Login from "./pages/Login.jsx";
import "./index.css";
import "./App.jsx"
const router = createBrowserRouter([
  { path: "/", element: <CreateNotePage /> },
  { path: "/notes", element: <NotesListPage /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  { path: '/create', element: <CreateNotePage/>}
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
