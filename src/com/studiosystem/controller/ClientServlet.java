package com.studiosystem.controller;

import com.studiosystem.model.Client;
import com.studiosystem.dao.ClientDAO;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ClientServlet extends HttpServlet {
    
    // Core data manager handle
    private ClientDAO clientDAO = ClientDAO.getInstance();

    // READ operation - Handles fetching the directory profiles data streams
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        
        List<Client> allClients = clientDAO.getAllClients();
        
        // Simple manual JSON conversion block loop to maintain zero-dependency scope
        StringBuilder json = new StringBuilder("[");
        for (int i = 0; i < allClients.size(); i++) {
            Client c = allClients.get(i);
            json.append(String.format(
                "{\"id\":\"%s\",\"name\":\"%s\",\"phone\":\"%s\",\"email\":\"%s\",\"address\":\"%s\"}",
                c.getId(), c.getName(), c.getPhone(), c.getEmail(), c.getAddress()
            ));
            if (i < allClients.size() - 1) {
                json.append(",");
            }
        }
        json.append("]");
        
        out.print(json.toString());
        out.flush();
    }

    // CREATE operation - Handles adding incoming client profiles submitted from the web forms
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // Extract parameters safely matching frontend field identifiers
        String id = request.getParameter("clientId");
        String name = request.getParameter("clientName");
        String phone = request.getParameter("clientPhone");
        String email = request.getParameter("clientEmail");
        String address = request.getParameter("clientAddress");

        // Simple validation rule guard clause
        if (id != null && !id.trim().isEmpty() && name != null && !name.trim().isEmpty()) {
            Client newClient = new Client(id.trim(), name.trim(), phone.trim(), email.trim(), address.trim());
            clientDAO.addClient(newClient);
            
            // Redirect back to frontend display system panel frame matrix cleanly
            response.sendRedirect(request.getContextPath() + "/clients.html?v=5");
        } else {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Missing required Client profile structural values.");
        }
    }
}

