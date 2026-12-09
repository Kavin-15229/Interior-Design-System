package com.studiosystem.dao;

import com.studiosystem.model.Client;
import java.util.ArrayList;
import java.util.List;

public class ClientDAO {
    // Static instance variable for the Singleton Pattern
    private static ClientDAO instance;
    
    // In-memory collection to temporarily hold client profiles
    private List<Client> clientList;

    // Private constructor prevents external instantiation
    private ClientDAO() {
        clientList = new ArrayList<>();
        // Pre-populating a sample record for immediate visual verification
        clientList.add(new Client("C001", "Rajesh Kumar", "+91 9876543210", "rajesh@example.com", "12, MG Road, Chennai"));
    }

    // Public method to get the single global instance of this storage unit
    public static synchronized ClientDAO getInstance() {
        if (instance == null) {
            instance = new ClientDAO();
        }
        return instance;
    }

    // Create - Add a new client
    public void addClient(Client client) {
        clientList.add(client);
    }

    // Read - Get all registered clients
    public List<Client> getAllClients() {
        return clientList;
    }

    // Read - Search for a single client profile by ID
    public Client getClientById(String id) {
        for (Client client : clientList) {
            if (client.getId().equalsIgnoreCase(id)) {
                return client;
            }
        }
        return null; // Not found
    }
}

