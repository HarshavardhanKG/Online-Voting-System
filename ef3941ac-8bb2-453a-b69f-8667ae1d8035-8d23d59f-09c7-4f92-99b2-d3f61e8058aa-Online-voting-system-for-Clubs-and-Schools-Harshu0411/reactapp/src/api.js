export const getAllCandidates = async () => {
  return { data: [] };
};

export const addCandidate = async (candidate) => {
  return { data: { ...candidate, id: Date.now() } };
};

export const voteForCandidate = async (id) => {
  return { data: { id, votes: 0 } };
};
