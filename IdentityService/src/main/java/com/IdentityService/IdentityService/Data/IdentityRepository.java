package com.IdentityService.IdentityService.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface IdentityRepository extends JpaRepository<Identity, Long> {

    // Custom query methods derived from the method name
    Optional<Identity> findByUsername(String username);
    Optional<Identity> findByEmail(String email);
}