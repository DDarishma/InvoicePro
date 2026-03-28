package com.invoicepro.repository;

import com.invoicepro.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {

    /**
     * Find a client by email
     */
    Optional<Client> findByEmail(String email);

    /**
     * Check if a client with given email exists
     */
    boolean existsByEmail(String email);

    /**
     * Find clients by company name (partial match)
     */
    List<Client> findByCompanyNameContainingIgnoreCase(String companyName);
}
