package com.internhub.backend.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.internhub.backend.repository.CompanyRepository;
import com.internhub.backend.repository.InternshipRepository;
import com.internhub.backend.repository.StudentRepository;

@Service
public class DashboardService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private InternshipRepository internshipRepository;

    public Map<String, Object> getDashboardStats() {

        Map<String, Object> dashboard = new HashMap<>();

        dashboard.put("totalStudents", studentRepository.count());
        dashboard.put("totalCompanies", companyRepository.count());
        dashboard.put("totalInternships", internshipRepository.count());

        return dashboard;
    }
}