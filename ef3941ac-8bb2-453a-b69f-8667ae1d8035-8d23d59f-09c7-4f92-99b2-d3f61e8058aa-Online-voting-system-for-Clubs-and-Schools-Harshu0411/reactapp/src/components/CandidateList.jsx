import React, { useEffect, useState } from 'react';
import * as api from '../api';

export default function CandidateList() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await api.getAllCandidates();
        setCandidates(res.data || []);
      } catch {
        setCandidates([]);
      }
    };
    fetchCandidates();
  }, []);

  if (candidates.length === 0) {
    return <p>No candidates available</p>;
  }

  return (
    <ul>
      {candidates.map((c) => (
        <li key={c.id}>
          {c.name} - {c.party} - Votes: {c.votes}
        </li>
      ))}
    </ul>
  );
}
