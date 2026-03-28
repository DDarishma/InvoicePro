package com.invoicepro.service;

import com.invoicepro.entity.Client;
import com.invoicepro.repository.ClientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@Transactional
public class ClientService {

    private final ClientRepository clientRepository;

    public ClientService(ClientRepository clientRepository) {
        this.clientRepository = clientRepository;
    }

    /**
     * Create a new client
     */
    public Client createClient(Client client) {
        // Check if email already exists
        if (clientRepository.existsByEmail(client.getEmail())) {
            throw new IllegalArgumentException("Email already in use: " + client.getEmail());
        }
        return clientRepository.save(client);
    }

    /**
     * Get client by ID
     */
    public Client getClientById(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Client not found with ID: " + id));
    }

    /**
     * Get all clients
     */
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    /**
     * Get client by email
     */
    public Client getClientByEmail(String email) {
        return clientRepository.findByEmail(email)
                .orElseThrow(() -> new NoSuchElementException("Client not found with email: " + email));
    }

    /**
     * Search clients by company name
     */
    public List<Client> searchByCompanyName(String companyName) {
        return clientRepository.findByCompanyNameContainingIgnoreCase(companyName);
    }

    /**
     * Update an existing client
     */
    public Client updateClient(Long id, Client clientDetails) {
        Client client = getClientById(id);

        // Check if new email is already used by another client
        if (!client.getEmail().equals(clientDetails.getEmail()) &&
                clientRepository.existsByEmail(clientDetails.getEmail())) {
            throw new IllegalArgumentException("Email already in use: " + clientDetails.getEmail());
        }

        client.setClientName(clientDetails.getClientName());
        client.setEmail(clientDetails.getEmail());
        client.setPhone(clientDetails.getPhone());
        client.setCompanyName(clientDetails.getCompanyName());
        client.setAddress(clientDetails.getAddress());

        return clientRepository.save(client);
    }

    /**
     * Delete a client by ID
     */
    public void deleteClient(Long id) {
        Client client = getClientById(id);
        clientRepository.delete(client);
    }

    /**
     * Check if client exists
     */
    public boolean clientExists(Long id) {
        return clientRepository.existsById(id);
    }
}
