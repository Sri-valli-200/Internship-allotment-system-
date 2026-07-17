package com.internhub.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.internhub.backend.entity.Internship;

public interface InternshipRepository extends JpaRepository<Internship, Long> {

    List<Internship> findByTitleContainingIgnoreCase(String title);

    List<Internship> findByCompanyNameContainingIgnoreCase(String companyName);

    List<Internship> findByLocationContainingIgnoreCase(String location);

    List<Internship> findByCategoryContainingIgnoreCase(String category);

    List<Internship> findByModeContainingIgnoreCase(String mode);

    List<Internship> findByStipendContainingIgnoreCase(String stipend);

    List<Internship> findByCompanyName(String companyName);

}