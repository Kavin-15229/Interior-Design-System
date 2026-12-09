package com.studiosystem.model;

public class Project {
    private String id;
    private String clientId;
    private String title;
    private String roomType;
    private String designPackageId;
    private String status;
    private double estimatedBudget;

    // Constructor
    public Project(String id, String clientId, String title, String roomType, String designPackageId, String status, double estimatedBudget) {
        this.id = id;
        this.clientId = clientId;
        this.title = title;
        this.roomType = roomType;
        this.designPackageId = designPackageId;
        this.status = status;
        this.estimatedBudget = estimatedBudget;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getClientId() { return clientId; }
    public void setClientId(String clientId) { this.clientId = clientId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getRoomType() { return roomType; }
    public void setRoomType(String roomType) { this.roomType = roomType; }

    public String getDesignPackageId() { return designPackageId; }
    public void setDesignPackageId(String designPackageId) { this.designPackageId = designPackageId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public double getEstimatedBudget() { return estimatedBudget; }
    public void setEstimatedBudget(double estimatedBudget) { this.estimatedBudget = estimatedBudget; }
}

