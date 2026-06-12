package com.IdentityService.IdentityService.Controller;

import com.IdentityService.IdentityService.Data.Identity;
import com.IdentityService.IdentityService.Service.IdentityService;
import com.IdentityService.IdentityService.Controller.IdentityDTOs.RegistrationRequest;
import com.IdentityService.IdentityService.Controller.IdentityDTOs.LoginRequest;
import com.IdentityService.IdentityService.Controller.IdentityDTOs.UpdateRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/users")
public class IdentityController {
    // ... (No logic changes here, but ensure the old Spring Security imports are removed)

    private final IdentityService identityService;

    @Autowired
    public IdentityController(IdentityService identityService) {
        this.identityService = identityService;
    }

    // --- 1. Registration: POST /users/register ---
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegistrationRequest request) {
        if (request.getUsername() == null || request.getPassword() == null || request.getEmail() == null) {
            return new ResponseEntity<>("Username, Email, and Password are required.", HttpStatus.BAD_REQUEST);
        }

        Optional<Identity> registeredUser = identityService.registerUser(request);

        if (registeredUser.isPresent()) {
            return new ResponseEntity<>("User registered successfully.", HttpStatus.CREATED);
        } else {
            return new ResponseEntity<>("Username already taken.", HttpStatus.CONFLICT);
        }
    }

    // --- 2. Login: POST /users/login ---
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
        Optional<Identity> userOptional = identityService.authenticate(request.getUsername(), request.getPassword());

        if (userOptional.isPresent()) {
            // FIX: Return a JSON object with userId, not just a String
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login successful");
            response.put("userId", userOptional.get().getId()); // This sends the actual Long ID (e.g., 1, 2, 6)
            response.put("token", "mock_token_" + userOptional.get().getId());

            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Invalid username or password.", HttpStatus.UNAUTHORIZED);
        }
    }

    // --- 3. View Profile: GET /users/{userId} ---
    @GetMapping("/{userId}")
    public ResponseEntity<Identity> getUserDetails(@PathVariable Long userId) {

        Optional<Identity> userOptional = identityService.getUserDetails(userId);

        if (userOptional.isPresent()) {
            return new ResponseEntity<>(userOptional.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // --- 4. Update Profile: PUT /users/{userId} ---
    @PutMapping("/{userId}")
    public ResponseEntity<?> updateUserDetails(@PathVariable Long userId, @RequestBody UpdateRequest request) {
        Optional<Identity> updatedUser = identityService.updateUserDetails(userId, request);

        if (updatedUser.isPresent()) {
            return new ResponseEntity<>("User details updated successfully.", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("User not found.", HttpStatus.NOT_FOUND);
        }
    }
}