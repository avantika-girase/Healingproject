package com.example.Healing.project.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Healing.project.entity.Contact;
import com.example.Healing.project.repository.ContactRepository;
@CrossOrigin(origins = "http://localhost:4200") 
@RestController
@RequestMapping("/api/contact")
public class ContactController {
	
	@Autowired
	private ContactRepository contactrepository;
	
	@PostMapping("/save")
	public Map<String, String> saveContact(@RequestBody Contact contact) {
	    contactrepository.save(contact);

	    Map<String, String> response = new HashMap<>();
	    response.put("message", "Contact Saved Successfully");

	    return response;
	}
	 @GetMapping("/all")
	    public List<Contact> getAllContacts() {
	        return contactrepository.findAll();
	    }
	

}
