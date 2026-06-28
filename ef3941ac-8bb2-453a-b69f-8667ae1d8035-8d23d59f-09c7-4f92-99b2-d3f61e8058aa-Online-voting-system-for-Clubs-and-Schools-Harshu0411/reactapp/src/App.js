import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import AddCandidateForm from './components/AddCandidateForm';
import CandidateList from './components/CandidateList';

export default function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddCandidateForm />} />
            <Route path="/candidates" element={<CandidateList />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
