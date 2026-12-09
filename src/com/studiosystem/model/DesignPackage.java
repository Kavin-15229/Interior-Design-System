package com.studiosystem.model;

public class DesignPackage {
    // Private instance fields (Encapsulation)
    private String id;
    private String name;        // e.g., Premium Minimalist, Royal Classic
    private String description;
    private double baseCost;
    private String styleTheme;  // e.g., Modern, Scandinavian, Industrial

    // Parameterized Constructor
    public DesignPackage(String id, String name, String description, double baseCost, String styleTheme) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.baseCost = baseCost;
        this.styleTheme = styleTheme;
    }

    // Public Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getBaseCost() {
        return baseCost;
    }

    public void setBaseCost(double baseCost) {
        this.baseCost = baseCost;
    }

    public String getStyleTheme() {
        return styleTheme;
    }

    public void setStyleTheme(String styleTheme) {
        this.styleTheme = styleTheme;
    }
}

