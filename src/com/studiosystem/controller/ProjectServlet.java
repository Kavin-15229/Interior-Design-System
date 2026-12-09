package com.studiosystem.controller;

import com.studiosystem.model.Project;
import com.studiosystem.dao.ProjectDAO;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ProjectServlet extends HttpServlet {
    
    // Core data manager handle
    private ProjectDAO projectDAO = ProjectDAO.getInstance();

    // READ operation - Handles fetching the active project stream data
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        
        List<Project> allProjects = projectDAO.getAllProjects();
        
        // Manual JSON compilation stream to maintain zero-dependency architectural scope
        StringBuilder json = new StringBuilder("[");
        for (int i = 0; i < allProjects.size(); i++) {
            Project p = allProjects.get(i);
            json.append(String.format(
                "{\"id\":\"%s\",\"clientId\":\"%s\",\"title\":\"%s\",\"roomType\":\"%s\",\"designPackageId\":\"%s\",\"status\":\"%s\",\"estimatedBudget\":%.2f}",
                p.getId(), p.getClientId(), p.getTitle(), p.getRoomType(), p.getDesignPackageId(), p.getStatus(), p.getEstimatedBudget()
            ));
            if (i < allProjects.size() - 1) {
                json.append(",");
            }
        }
        json.append("]");
        
        out.print(json.toString());
        out.flush();
    }

    // CREATE operation - Handles adding incoming project allocations submitted from the UI panels
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // Extract parameters safely matching frontend form attributes
        String id = request.getParameter("projectId");
        String clientId = request.getParameter("projectClientId");
        String title = request.getParameter("projectTitle");
        String roomType = request.getParameter("projectRoomType");
        String designPackageId = request.getParameter("projectPackageId");
        String status = request.getParameter("projectStatus");
        String budgetStr = request.getParameter("projectBudget");

        double budget = 0.0;
        try {
            if (budgetStr != null && !budgetStr.trim().isEmpty()) {
                budget = Double.parseDouble(budgetStr.trim());
            }
        } catch (NumberFormatException e) {
            budget = 0.0; // Graceful fallback parameter safeguard
        }

        // Basic verification rule guard clause
        if (id != null && !id.trim().isEmpty() && clientId != null && !clientId.trim().isEmpty()) {
            Project newProject = new Project(id.trim(), clientId.trim(), title.trim(), roomType.trim(), designPackageId.trim(), status.trim(), budget);
            projectDAO.addProject(newProject);
            
            // Redirect back to frontend display system panel frame cleanly
            response.sendRedirect(request.getContextPath() + "/projects.html?v=5");
        } else {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Missing required Project mapping fields.");
        }
    }
}
