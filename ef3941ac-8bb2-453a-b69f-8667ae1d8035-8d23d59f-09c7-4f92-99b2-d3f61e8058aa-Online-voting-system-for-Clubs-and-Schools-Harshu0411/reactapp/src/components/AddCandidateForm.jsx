import React, { useState } from 'react';
import * as api from '../api';

export default function AddCandidateForm() {
  const [name, setName] = useState('');
  const [party, setParty] = useState('');
  const [votes, setVotes] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.addCandidate({ name, party, votes });
      setMessage('Candidate added successfully');
      setName('');
      setParty('');
      setVotes('');
    } catch (err) {
      setMessage('Failed to add candidate');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        placeholder="Party"
        value={party}
        onChange={(e) => setParty(e.target.value)}
        required
      />
      <input
        placeholder="Votes"
        type="number"
        value={votes}
        onChange={(e) => setVotes(e.target.value)}
      />
      <button type="submit">Add</button>
      {message && <p>{message}</p>}
    </form>
  );
}
