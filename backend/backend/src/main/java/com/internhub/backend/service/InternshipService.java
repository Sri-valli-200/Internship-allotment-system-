package com.internhub.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.internhub.backend.entity.Internship;
import com.internhub.backend.repository.InternshipRepository;

@Service
public class InternshipService {

    @Autowired
    private InternshipRepository internshipRepository;

    // Post Internship
    public Internship postInternship(Internship internship) {
        return internshipRepository.save(internship);
    }

    // View All Internships
    public List<Internship> getAllInternships() {
        return internshipRepository.findAll();
    }

    // Search by Title
    public List<Internship> searchByTitle(String title) {
        return internshipRepository.findByTitleContainingIgnoreCase(title);
    }

    // Search by Company
    public List<Internship> searchByCompany(String company) {
        return internshipRepository.findByCompanyNameContainingIgnoreCase(company);
    }

    // Search by Location
    public List<Internship> searchByLocation(String location) {
        return internshipRepository.findByLocationContainingIgnoreCase(location);
    }

    // Delete Internship
    public void deleteInternship(Long id) {
        internshipRepository.deleteById(id);
    }
}