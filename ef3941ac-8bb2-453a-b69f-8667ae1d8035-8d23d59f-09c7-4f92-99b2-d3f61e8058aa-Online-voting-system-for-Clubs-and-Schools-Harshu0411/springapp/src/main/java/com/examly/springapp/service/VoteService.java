package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Sort;

import com.examly.springapp.model.Candidate;
import com.examly.springapp.repository.CandidateRepository;

@Service
public class VoteService {

    @Autowired
    private CandidateRepository repo;

    public Candidate addCandidate(Candidate candidate){
        return repo.save(candidate);
    }

    public List<Candidate> getAllCandidates(){
        return repo.findAll();
    }

    public Optional<Candidate> getCandidateById(Long id){
        return repo.findById(id);
    }

    public Candidate updateVotes(Long id, int votes){
        Candidate candidate = repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Candidate not found"));
                candidate.setVotes(votes);
                return repo.save(candidate);
    }
    public void deleteCandidate(Long id){
        repo.deleteById(id);
    }

    public Page<Candidate> getPaginated(int page, int size, String sortBy){
        return repo.findAll(PageRequest.of(page,size,Sort.by(sortBy)));
    }

}