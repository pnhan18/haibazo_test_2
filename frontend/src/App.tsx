import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/Layout/DashboardLayout";
import BookList from "./pages/Books/BookList";
import BookCreate from "./pages/Books/BookCreate";
import ReviewList from "./pages/Reviews/ReviewList";
import ReviewCreate from "./pages/Reviews/ReviewCreate";
import AuthorList from "./pages/Authors/AuthorList";
import AuthorCreate from "./pages/Authors/AuthorCreate";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/create" element={<BookCreate />} />
          <Route path="/reviews" element={<ReviewList />} />
          <Route path="/reviews/create" element={<ReviewCreate />} />
          <Route path="/authors" element={<AuthorList />} />
          <Route path="/authors/create" element={<AuthorCreate />} />
          <Route path="*" element={<Navigate to="/books" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
