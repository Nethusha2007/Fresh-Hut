package com.IdentityService.IdentityService.Service;

import com.IdentityService.IdentityService.Data.Identity;
import com.IdentityService.IdentityService.Data.IdentityRepository;
import com.IdentityService.IdentityService.Controller.IdentityDTOs.RegistrationRequest;
import com.IdentityService.IdentityService.Controller.IdentityDTOs.UpdateRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class IdentityService {

    private final IdentityRepository identityRepository;
    // Removed BCryptPasswordEncoder dependency and initialization

    @Autowired
    public IdentityService(IdentityRepository identityRepository) {
        this.identityRepository = identityRepository;
    }

    public Optional<Identity> registerUser(RegistrationRequest request) {
        if (identityRepository.findByUsername(request.getUsername()).isPresent()) {
            return Optional.empty();
        }

        Identity user = new Identity();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setFullName(request.getFullName());

        // MODIFICATION: Storing plain text password directly
        user.setPassword(request.getPassword());

        user.setRole("CUSTOMER");

        return Optional.of(identityRepository.save(user));
    }

    public Optional<Identity> authenticate(String username, String password) {
        Optional<Identity> userOptional = identityRepository.findByUsername(username);

        if (userOptional.isPresent()) {
            Identity user = userOptional.get();
            // MODIFICATION: Comparing plain text passwords directly
            if (password.equals(user.getPassword())) {
                return userOptional;
            }
        }
        return Optional.empty();
    }

    public Optional<Identity> getUserDetails(Long userId) {
        return identityRepository.findById(userId);
    }

    public Optional<Identity> updateUserDetails(Long userId, UpdateRequest request) {
        return identityRepository.findById(userId).map(existingUser -> {

            if (request.getEmail() != null) {
                existingUser.setEmail(request.getEmail());
            }
            if (request.getFullName() != null) {
                existingUser.setFullName(request.getFullName());
            }

            return identityRepository.save(existingUser);
        });
    }
}