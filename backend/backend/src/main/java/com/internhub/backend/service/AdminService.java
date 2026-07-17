package com.internhub.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.internhub.backend.dto.AdminDashboardResponse;
import com.internhub.backend.repository.ApplicationRepository;
import com.internhub.backend.repository.CompanyRepository;
import com.internhub.backend.repository.InternshipRepository;
import com.internhub.backend.repository.StudentRepository;

@Service
public class AdminService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private InternshipRepository internshipRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    public AdminDashboardResponse getDashboardStats() {

        return new AdminDashboardResponse(
                studentRepository.count(),
                companyRepository.count(),
                internshipRepository.count(),
                applicationRepository.count()
        );
    }
}