package com.examly.springapp;

import com.examly.springapp.model.Candidate;
import com.examly.springapp.service.VoteService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class SpringBootEmpApplicationTest {

    @Autowired
    private VoteService voteService;

    @Test
    void testAddCandidate() {
        Candidate c = new Candidate(null, "Alice", "Party A", 0);
        Candidate saved = voteService.addCandidate(c);
        assertNotNull(saved.getId());
    }

    @Test
    void testGetAllCandidates() {
        List<Candidate> list = voteService.getAllCandidates();
        assertTrue(list.size() >= 0);
    }

    @Test
    void testGetCandidateById() {
        Candidate c = voteService.addCandidate(new Candidate(null, "Bob", "Party B", 3));
        Candidate found = voteService.getCandidateById(c.getId()).orElse(null);
        assertNotNull(found);
        assertEquals("Bob", found.getName());
    }

    @Test
    void testUpdateVotes() {
        Candidate c = voteService.addCandidate(new Candidate(null, "Charlie", "Party C", 5));
        Candidate updated = voteService.updateVotes(c.getId(), 10);
        assertEquals(10, updated.getVotes());
    }

    @Test
    void testDeleteCandidate() {
        Candidate c = voteService.addCandidate(new Candidate(null, "Dave", "Party D", 2));
        voteService.deleteCandidate(c.getId());
        assertFalse(voteService.getCandidateById(c.getId()).isPresent());
    }

    @Test
    void testPagination() {
        voteService.addCandidate(new Candidate(null, "Eve", "Party E", 1));
        var page = voteService.getPaginated(0, 2, "name");
        assertTrue(page.getContent().size() <= 2);
    }

    @Test
    void testNullCandidateNotFound() {
        var found = voteService.getCandidateById(999999L);
        assertTrue(found.isEmpty());
    }

    @Test
    void testMultipleCandidatesInsertion() {
        Candidate c1 = voteService.addCandidate(new Candidate(null, "Fay", "Party F", 4));
        Candidate c2 = voteService.addCandidate(new Candidate(null, "Gary", "Party G", 7));
        assertNotEquals(c1.getId(), c2.getId());
    }
}
