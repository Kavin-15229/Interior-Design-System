package com.studiosystem.dao;

import com.studiosystem.model.Project;
import java.util.ArrayList;
import java.util.List;

public class ProjectDAO {
    // Static instance variable for the Singleton Pattern
    private static ProjectDAO instance;
    
    // In-memory collection to temporarily hold active project streams
    private List<Project> projectList;

    // Private constructor prevents external creation
    private ProjectDAO() {
        projectList = new ArrayList<>();
        // Pre-populating a sample project linked directly to our sample client (C001)
        projectList.add(new Project("P001", "C001", "Luxury Villa Living Room", "Living Room", "PKG-01", "In Progress", 450000.00));
    }

    // Public gateway method to fetch the single global instance of this storage unit
    public static synchronized ProjectDAO getInstance() {
        if (instance == null) {
            instance = new ProjectDAO();
        }
        return instance;
    }

    // Create - Add a new project pipeline entry
    public void addProject(Project project) {
        projectList.add(project);
    }

    // Read - Retrieve all project records
    public List<Project> getAllProjects() {
        return projectList;
    }

    // Read - Fetch projects allocated to a specific client ID
    public List<Project> getProjectsByClientId(String clientId) {
        List<Project> clientProjects = new ArrayList<>();
        for (Project project : projectList) {
            if (project.getClientId().equalsIgnoreCase(clientId)) {
                clientProjects.add(project);
            }
        }
        return clientProjects;
    }
}

