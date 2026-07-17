package com.internhub.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "students")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    private String phone;

    private String college;

    private String branch;

    private Integer year;

    private Double cgpa;

    @Column(length = 1000)
    private String skills;

    private String github;

    private String linkedin;

    private String location;

    private String resume;

    @Column(length = 2000)
    private String bio;

    private String profilePhoto;
}