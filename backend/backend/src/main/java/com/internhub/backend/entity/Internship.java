package com.internhub.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "internships")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Internship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String companyName;

    private String location;

    private String mode; // Remote / Hybrid / Onsite

    private String stipend;

    private String duration;

    private String category;      // Software, Data Science, AI, Cloud

    private String experience;    // Fresher, 0-1 Years

    private Integer openings;

     private String eligibility;   // B.Tech, MCA, BCA

    private String salaryType;    // Monthly, Yearly

    private String companyLogo;

    @Column(length = 2000)
    private String description;

    private String skillsRequired;

    private String lastDate;
}