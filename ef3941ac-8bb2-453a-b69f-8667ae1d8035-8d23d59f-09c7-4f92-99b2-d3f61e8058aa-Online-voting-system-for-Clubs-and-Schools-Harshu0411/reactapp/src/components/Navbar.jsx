import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <h1>Voting App</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/add">Add Candidate</Link></li>
        <li><Link to="/candidates">Candidate List</Link></li>
      </ul>
    </nav>
  );
}
