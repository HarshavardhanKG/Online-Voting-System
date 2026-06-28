package com.examly.springapp.repository;

import org.springframework.stereotype.Repository;
import com.examly.springapp.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface CandidateRepository extends JpaRepository<Candidate, Long>{

}
        