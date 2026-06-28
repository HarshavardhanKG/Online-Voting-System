import React from 'react';
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from '../App';
import AddCandidateForm from '../components/AddCandidateForm';
import CandidateList from '../components/CandidateList';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Home from '../components/Home';
import * as api from '../api';

// ✅ Mock API
jest.mock('../api', () => ({
  getAllCandidates: jest.fn(),
  addCandidate: jest.fn(),
  voteForCandidate: jest.fn(),
}));

function renderWithRouter(ui) {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
}

// ✅ 1. Home renders
test('renderHomePageHeadingCorrectly', () => {
  renderWithRouter(<Home />);
  expect(screen.getByText('Welcome to the Voting App')).toBeInTheDocument();
});

// ✅ 2. Navbar
test('renderNavbarLinksCorrectly', () => {
  renderWithRouter(<Navbar />);
  expect(screen.getByText('Home')).toBeInTheDocument();
  expect(screen.getByText('Add Candidate')).toBeInTheDocument();
  expect(screen.getByText('Candidate List')).toBeInTheDocument();
});

// ✅ 3. Footer
test('renderFooterCopyright', () => {
  renderWithRouter(<Footer />);
  expect(screen.getByText(/© 2025 Voting App/i)).toBeInTheDocument();
});

// ✅ 4. Form inputs
test('renderAddCandidateFormInputs', () => {
  renderWithRouter(<AddCandidateForm />);
  expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Party')).toBeInTheDocument();
});



// ✅ 8. Controlled input
test('checkIfControlledInputsWorkCorrectly', () => {
  renderWithRouter(<AddCandidateForm />);
  const nameInput = screen.getByPlaceholderText('Name');
  fireEvent.change(nameInput, { target: { value: 'Test' } });
  expect(nameInput.value).toBe('Test');
});

// ✅ 9. Empty list
test('renderEmptyCandidateListSafely', async () => {
  api.getAllCandidates.mockResolvedValueOnce({ data: [] });
  renderWithRouter(<CandidateList />);
  await waitFor(() => {
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });
});

// ✅ 10. Form required fields
test('renderFormValidationRequiredFields', () => {
  renderWithRouter(<AddCandidateForm />);
  const nameInput = screen.getByPlaceholderText('Name');
  const partyInput = screen.getByPlaceholderText('Party');
  expect(nameInput).toBeRequired();
  expect(partyInput).toBeRequired();
});

// ✅ 11. Navbar links
test('navbarLinkNavigationWorks', () => {
  renderWithRouter(<Navbar />);
  expect(screen.getByText('Home')).toBeInTheDocument();
  expect(screen.getByText('Add Candidate')).toBeInTheDocument();
  expect(screen.getByText('Candidate List')).toBeInTheDocument();
});

test('displaysSuccessMessageOnValidCandidateSubmission', async () => {
  api.addCandidate.mockResolvedValueOnce({ data: { name: 'Test', party: 'Demo', votes: 5 } });

  renderWithRouter(<AddCandidateForm />);

  fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Test' } });
  fireEvent.change(screen.getByPlaceholderText('Party'), { target: { value: 'Demo' } });
  fireEvent.change(screen.getByPlaceholderText('Votes'), { target: { value: '5' } });

  fireEvent.click(screen.getByRole('button', { name: /add/i }));

  await waitFor(() => {
    expect(screen.getByText(/Candidate added successfully/i)).toBeInTheDocument();
  });
});


test('displaysErrorMessageWhenAddCandidateFails', async () => {
  api.addCandidate.mockRejectedValueOnce(new Error('API error'));

  renderWithRouter(<AddCandidateForm />);

  fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'FailTest' } });
  fireEvent.change(screen.getByPlaceholderText('Party'), { target: { value: 'ErrorParty' } });
  fireEvent.change(screen.getByPlaceholderText('Votes'), { target: { value: '3' } });

  fireEvent.click(screen.getByRole('button', { name: /add/i }));

  await waitFor(() => {
    expect(screen.getByText(/Failed to add candidate/i)).toBeInTheDocument();
  });
});

test('rendersCandidateListCorrectly', async () => {
  api.getAllCandidates.mockResolvedValueOnce({
    data: [
      { id: 1, name: 'Alice', party: 'Alpha', votes: 10 },
      { id: 2, name: 'Bob', party: 'Beta', votes: 5 },
    ],
  });

  renderWithRouter(<CandidateList />);

  await waitFor(() => {
    expect(screen.getByText(/Alice - Alpha - Votes: 10/i)).toBeInTheDocument();
    expect(screen.getByText(/Bob - Beta - Votes: 5/i)).toBeInTheDocument();
  });
});

test('clearsFormFieldsAfterSuccessfulSubmit', async () => {
  api.addCandidate.mockResolvedValueOnce({ data: {} });

  renderWithRouter(<AddCandidateForm />);

  const nameInput = screen.getByPlaceholderText('Name');
  const partyInput = screen.getByPlaceholderText('Party');
  const votesInput = screen.getByPlaceholderText('Votes');

  fireEvent.change(nameInput, { target: { value: 'NewName' } });
  fireEvent.change(partyInput, { target: { value: 'NewParty' } });
  fireEvent.change(votesInput, { target: { value: '7' } });

  fireEvent.click(screen.getByRole('button', { name: /add/i }));

  await waitFor(() => {
    expect(nameInput.value).toBe('');
    expect(partyInput.value).toBe('');
    expect(votesInput.value).toBe('');
  });
});


