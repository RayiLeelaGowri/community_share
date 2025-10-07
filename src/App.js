import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import GetStartedPage from "./pages/GetStarted";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import BookItem from "./pages/BookItem";
import AddItem from "./pages/AddItem";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Register from "./pages/Register";


function Layout({ children }) {
  const location = useLocation();
  const hideLayout = location.pathname === "/" || location.pathname === "/login";

  return (
    <>
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Layout>
        <Routes>
          {/* 1. Get Started Page */}
          <Route path="/" element={<GetStartedPage />} />

          {/* 2. Login */}
          <Route
            path="/login"
            element={
              !isLoggedIn ? (
                <Login setIsLoggedIn={setIsLoggedIn} />
              ) : (
                <Navigate to="/home" />
              )
            }
          />

          {/* 3. Home */}
          <Route
            path="/home"
            element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
          />

          {/* 4. Browse */}
          <Route
            path="/browse"
            element={isLoggedIn ? <Browse /> : <Navigate to="/login" />}
          />

          {/* 5. Book Item */}
          <Route
            path="/book-item"
            element={isLoggedIn ? <BookItem /> : <Navigate to="/login" />}
          />

          {/* 6. Add Item */}
          <Route
            path="/add-item"
            element={isLoggedIn ? <AddItem /> : <Navigate to="/login" />}
          />

          {/* 7. About */}
          <Route path="/about" element={<About />} />

          {/* 8. Contact */}
          <Route path="/contact" element={<Contact />} />

          {/* Register */}
          <Route path="/register" element={<Register />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
