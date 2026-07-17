package com.internhub.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.internhub.backend.entity.Company;
import com.internhub.backend.exception.ResourceNotFoundException;
import com.internhub.backend.repository.CompanyRepository;

@Service
public class CompanyService {

    @Autowired
    private CompanyRepository companyRepository;

    public Company saveCompany(Company company) {
        return companyRepository.save(company);
    }

    public List<Company> getAllCompanies() {
        return companyRepository.findAll();
    }

    public Company getCompanyById(Long id) {

        return companyRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Company not found with id : " + id));
    }

    public Company updateCompany(Long id, Company company) {

        Company existing = companyRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Company not found with id : " + id));

        existing.setCompanyName(company.getCompanyName());
        existing.setEmail(company.getEmail());
        existing.setLocation(company.getLocation());
        existing.setWebsite(company.getWebsite());

        return companyRepository.save(existing);
    }

    public void deleteCompany(Long id) {

        Company existing = companyRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Company not found with id : " + id));

        companyRepository.delete(existing);
    }
    // Company Login
    public Company login(String email, String password) {

        return companyRepository.findByEmailAndPassword(email, password)
            .orElseThrow(() -> new RuntimeException("Invalid Email or Password"));

}
}