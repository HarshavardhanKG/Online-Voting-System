package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;

import com.examly.springapp.model.Candidate;
import com.examly.springapp.service.VoteService;

@RestController
@RequestMapping("/candidates")
public class CandidateController {
    
    @Autowired
    private VoteService service;

    @PostMapping
    public Candidate addCandidate(@RequestBody Candidate candidate){
        return service.addCandidate(candidate);
    }

    @GetMapping
    public List<Candidate> getAllCandidates(){
        return service.getAllCandidates();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Candidate> getCandidateById(@PathVariable Long id){
        return service.getCandidateById(id)
            .map(ResponseEntity :: ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/votes/{votes}")
    public Candidate updateCandidate(@PathVariable Long id, @PathVariable int votes){
        return service.updateVotes(id, votes);
    }

    @DeleteMapping("/{id}")
    public void deleteCandidate(@PathVariable Long id){
        service.deleteCandidate(id);
    }

    @GetMapping("/page")
    public Page<Candidate> getPaginated(@RequestParam int page, @RequestParam int size, @RequestParam (defaultValue = "name") String sortBy){
        return service.getPaginated(page, size, sortBy);
    }
  
}
