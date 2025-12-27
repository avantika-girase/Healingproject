package com.example.Healing.project.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Healing.project.entity.Contact;

public interface ContactRepository extends JpaRepository<Contact,Integer> {

}
