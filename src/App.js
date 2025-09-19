import React, { useState } from "react";
import "./styles/App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import AddItem from "./pages/AddItem";
import BookItem from "./pages/BookItem";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Login page */}
        <Route
          path="/"
          element={
            !isLoggedIn ? (
              <Login setIsLoggedIn={setIsLoggedIn} />
            ) : (
              <Navigate to="/home" />
            )
          }
        />

        {/* Pages with Navbar */}
        <Route
          path="/home"
          element={
            isLoggedIn ? (
              <>
                <Navbar />
                <Home />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/browse"
          element={
            isLoggedIn ? (
              <>
                <Navbar />
                <Browse />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/add"
          element={
            isLoggedIn ? (
              <>
                <Navbar />
                <AddItem />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/book/:id"
          element={
            isLoggedIn ? (
              <>
                <Navbar />
                <BookItem />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/about"
          element={
            isLoggedIn ? (
              <>
                <Navbar />
                <About />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/contact"
          element={
            isLoggedIn ? (
              <>
                <Navbar />
                <Contact />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
