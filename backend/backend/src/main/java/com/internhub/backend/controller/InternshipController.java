package com.internhub.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.internhub.backend.entity.Internship;
import com.internhub.backend.service.InternshipService;

@RestController
@RequestMapping("/internships")
@CrossOrigin("*")
public class InternshipController {

    @Autowired
    private InternshipService internshipService;

    @PostMapping("/post")
    public Internship postInternship(@RequestBody Internship internship) {
        return internshipService.postInternship(internship);
    }

    @GetMapping("/all")
    public List<Internship> getAllInternships() {
        return internshipService.getAllInternships();
    }

    @GetMapping("/search/title")
    public List<Internship> searchByTitle(@RequestParam String title) {
        return internshipService.searchByTitle(title);
    }

    @GetMapping("/search/company")
    public List<Internship> searchByCompany(@RequestParam String company) {
        return internshipService.searchByCompany(company);
    }

    @GetMapping("/search/location")
    public List<Internship> searchByLocation(@RequestParam String location) {
        return internshipService.searchByLocation(location);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteInternship(@PathVariable Long id) {
        internshipService.deleteInternship(id);
        return "Internship Deleted Successfully";
    }
}