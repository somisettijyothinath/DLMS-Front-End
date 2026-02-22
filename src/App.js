// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import BooksPage from "./pages/BooksPage";
import UsersPage from "./pages/UsersPage";
import LoansPage from "./pages/LoansPage";
import BookCopiesPage from "./pages/BookCopiesPage";
import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";
import UpdateProfilePage from "./pages/UpdateProfilePage";
import AddBook from "./pages/AddBook";
import AddBookCopy from "./pages/AddBookCopy";
import EditBook from "./pages/EditBook";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="bottom-right" autoClose={2000} />
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected pages wrapped in MainLayout */}
        <Route path="/dashboard" element={<ProtectedRoute><MainLayout><Dashboard /></MainLayout></ProtectedRoute>} />
        <Route path="/books" element={<ProtectedRoute><MainLayout><BooksPage /></MainLayout></ProtectedRoute>} />
        <Route path="/books/:bookId/copies" element={<ProtectedRoute><MainLayout><BookCopiesPage /></MainLayout></ProtectedRoute>} />
        <Route path="/profile"  element={<MainLayout><ProfilePage /></MainLayout>}/>
        <Route path="/profile/update/:userId" element={<MainLayout><UpdateProfilePage /></MainLayout>}/>
        <Route path="/add-book" element={<MainLayout><AddBook /></MainLayout>}/>
        <Route path="/books/edit/:id" element={<MainLayout><EditBook /></MainLayout>}/>
        <Route path="/books/:bookId/add-copy" element={<AddBookCopy />} />

        <Route path="/users" element={<ProtectedRoute><MainLayout><UsersPage /></MainLayout></ProtectedRoute>} />
        <Route path="/loans" element={<ProtectedRoute><MainLayout><LoansPage /></MainLayout></ProtectedRoute>} />
        <Route path="/users/update/:userId" element={<MainLayout><UpdateProfilePage /></MainLayout>}/>
        
      </Routes>
    </BrowserRouter>
  );
}
