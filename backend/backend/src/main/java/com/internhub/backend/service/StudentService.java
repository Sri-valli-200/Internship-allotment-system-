package com.internhub.backend.service;

import com.internhub.backend.entity.Student;
import com.internhub.backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private StudentRepository studentRepository;

    // Register Student
    public Student createStudent(Student student) {

        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Encrypt password before saving
        student.setPassword(
                passwordEncoder.encode(student.getPassword())
        );

        return studentRepository.save(student);
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Student getStudentById(Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    // Get student by email
    public Student getStudentByEmail(String email) {
        return studentRepository.findByEmail(email).orElse(null);
    }

    // Update student
    public Student updateStudent(Long id, Student student) {

        Optional<Student> optionalStudent =
                studentRepository.findById(id);

        if (optionalStudent.isEmpty()) {
            return null;
        }

        Student existingStudent = optionalStudent.get();

        existingStudent.setFullName(student.getFullName());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setPhone(student.getPhone());
        existingStudent.setCollege(student.getCollege());
        existingStudent.setBranch(student.getBranch());
        existingStudent.setYear(student.getYear());
        existingStudent.setCgpa(student.getCgpa());
        existingStudent.setSkills(student.getSkills());
        existingStudent.setGithub(student.getGithub());
        existingStudent.setLinkedin(student.getLinkedin());
        existingStudent.setLocation(student.getLocation());
        existingStudent.setBio(student.getBio());
        existingStudent.setProfilePhoto(student.getProfilePhoto());

        // Update password only if provided
        if (student.getPassword() != null &&
                !student.getPassword().isBlank()) {

            existingStudent.setPassword(
                    passwordEncoder.encode(
                            student.getPassword()
                    )
            );
        }

        return studentRepository.save(existingStudent);
    }

    // Delete student
    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }

    // Login
    public Student login(String email, String password) {

        Optional<Student> optionalStudent =
                studentRepository.findByEmail(email);

        if (optionalStudent.isEmpty()) {
            return null;
        }

        Student student = optionalStudent.get();

        if (passwordEncoder.matches(
                password,
                student.getPassword())) {

            return student;
        }

        return null;
    }
}