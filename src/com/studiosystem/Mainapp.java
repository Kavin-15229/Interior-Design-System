
package com.studiosystem;

import com.studiosystem.model.Client;
import com.studiosystem.model.Project;
import com.studiosystem.dao.ClientDAO;
import com.studiosystem.dao.ProjectDAO;

import java.util.Scanner;
import java.util.List;
import java.io.OutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

public class MainApp {

    public static void main(String[] args) {

        ClientDAO clientDAO = ClientDAO.getInstance();
        ProjectDAO projectDAO = ProjectDAO.getInstance();

        try {
            HttpServer server = HttpServer.create(
                new InetSocketAddress(8000), 0
            );

            server.setExecutor(
                java.util.concurrent.Executors.newCachedThreadPool()
            );

            // ==========================================
            // STATIC FILE WEB SERVER
            // ==========================================

            server.createContext("/", new HttpHandler() {

                @Override
                public void handle(HttpExchange exchange)
                        throws IOException {

                    String path = exchange.getRequestURI().getPath();

                    if (path.equals("/")) {
                        path = "/index.html";
                    }

                    File file = new File("." + path);

                    if (file.exists() && !file.isDirectory()) {

                        String mime = "text/html";

                        if (path.endsWith(".css")) {
                            mime = "text/css";
                        } else if (path.endsWith(".js")) {
                            mime = "application/javascript";
                        } else if (path.endsWith(".json")) {
                            mime = "application/json";
                        }

                        exchange.getResponseHeaders().set(
                            "Content-Type", mime
                        );

                        exchange.sendResponseHeaders(
                            200, file.length()
                        );

                        try (
                            FileInputStream fis =
                                new FileInputStream(file);
                            OutputStream os =
                                exchange.getResponseBody()
                        ) {
                            byte[] buffer = new byte[4096];
                            int bytesRead;

                            while ((bytesRead = fis.read(buffer)) != -1) {
                                os.write(buffer, 0, bytesRead);
                            }
                        }

                    } else {

                        byte[] errorBytes =
                            "File Resource Not Found".getBytes(
                                StandardCharsets.UTF_8
                            );

                        exchange.sendResponseHeaders(
                            404, errorBytes.length
                        );

                        try (OutputStream os =
                                exchange.getResponseBody()) {
                            os.write(errorBytes);
                        }
                    }
                }
            });

            // ==========================================
            // ENDPOINT 1: CLIENT MANAGEMENT
            // ==========================================

            server.createContext("/api/clients", new HttpHandler() {

                @Override
                public void handle(HttpExchange exchange)
                        throws IOException {

                    exchange.getResponseHeaders().set(
                        "Access-Control-Allow-Origin", "*"
                    );

                    exchange.getResponseHeaders().set(
                        "Access-Control-Allow-Methods",
                        "POST, GET, OPTIONS"
                    );

                    exchange.getResponseHeaders().set(
                        "Access-Control-Allow-Headers", "Content-Type"
                    );

                    exchange.getResponseHeaders().set(
                        "Content-Type", "application/json; charset=UTF-8"
                    );

                    if ("OPTIONS".equalsIgnoreCase(
                            exchange.getRequestMethod())) {

                        exchange.sendResponseHeaders(204, -1);
                        return;
                    }

                    String responseText =
                        "{\"error\":\"Invalid Request Method\"}";

                    int statusCode = 405;

                    // GET: Retrieve all clients
                    if ("GET".equalsIgnoreCase(
                            exchange.getRequestMethod())) {

                        List<Client> list = clientDAO.getAllClients();

                        StringBuilder json = new StringBuilder("[");

                        for (int i = 0; i < list.size(); i++) {

                            Client c = list.get(i);

                            json.append(String.format(
                                "{\"id\":\"%s\",\"name\":\"%s\","
                                + "\"phone\":\"%s\",\"email\":\"%s\","
                                + "\"address\":\"%s\"}",
                                
                                
                                escapeJson(c.getId()),
                                escapeJson(c.getName()),
                                escapeJson(c.getPhone()),
                                escapeJson(c.getEmail()),
                                escapeJson(c.getAddress())

                            ));

                            if (i < list.size() - 1) {
                                json.append(",");
                            }
                        }

                        json.append("]");

                        responseText = json.toString();
                        statusCode = 200;
                    }

                    // POST: Save a new client
                    if ("POST".equalsIgnoreCase(
                            exchange.getRequestMethod())) {

                        try (InputStream is =
                                exchange.getRequestBody()) {

                            String jsonString = new String(
                                is.readAllBytes(),
                                StandardCharsets.UTF_8
                            );

                            String id = extractJsonField(
                                jsonString, "id", "clientId"
                            );

                            String name = extractJsonField(
                                jsonString, "name", "clientName"
                            );

                            String phone = extractJsonField(
                                jsonString, "phone", "clientPhone"
                            );

                            String email = extractJsonField(
                                jsonString, "email", "clientEmail"
                            );

                            String address = extractJsonField(
                                jsonString, "address", "clientAddress"
                            );

                            Client newClient = new Client(
                                id, name, phone, email, address
                            );

                            clientDAO.addClient(newClient);

                            System.out.println(
                                "Saved Client #" + id + " (" + name + ")"
                            );

                            responseText =
                                "{\"status\":\"Success\","
                                + "\"message\":\"Client saved!\"}";

                            statusCode = 201;

                        } catch (Exception parseException) {

                            parseException.printStackTrace();

                            responseText =
                                "{\"error\":\"Error processing client data.\"}";

                            statusCode = 400;
                        }
                    }

                    byte[] responseBytes = responseText.getBytes(
                        StandardCharsets.UTF_8
                    );

                    exchange.sendResponseHeaders(
                        statusCode, responseBytes.length
                    );

                    try (OutputStream os =
                            exchange.getResponseBody()) {
                        os.write(responseBytes);
                    }
                }
            });

            // ==========================================
            // ENDPOINT 2: PROJECT MANAGEMENT
            // ==========================================

            server.createContext("/api/projects", new HttpHandler() {

                @Override
                public void handle(HttpExchange exchange)
                        throws IOException {

                    exchange.getResponseHeaders().set(
                        "Access-Control-Allow-Origin", "*"
                    );

                    exchange.getResponseHeaders().set(
                        "Access-Control-Allow-Methods",
                        "POST, GET, OPTIONS"
                    );

                    exchange.getResponseHeaders().set(
                        "Access-Control-Allow-Headers", "Content-Type"
                    );

                    exchange.getResponseHeaders().set(
                        "Content-Type", "application/json; charset=UTF-8"
                    );

                    if ("OPTIONS".equalsIgnoreCase(
                            exchange.getRequestMethod())) {

                        exchange.sendResponseHeaders(204, -1);
                        return;
                    }

                    String responseText =
                        "{\"error\":\"Invalid Request Method\"}";

                    int statusCode = 405;

                    // GET: Retrieve all projects
                    if ("GET".equalsIgnoreCase(
                            exchange.getRequestMethod())) {

                        List<Project> list =
                            projectDAO.getAllProjects();

                        StringBuilder json = new StringBuilder("[");

                        for (int i = 0; i < list.size(); i++) {

                            Project p = list.get(i);

                            json.append(String.format(
    "{\"id\":\"%s\",\"clientId\":\"%s\","
    + "\"title\":\"%s\",\"roomType\":\"%s\","
    + "\"status\":\"%s\","
    + "\"estimatedBudget\":%.2f}",

    escapeJson(p.getId()),
    escapeJson(p.getClientId()),
    escapeJson(p.getTitle()),
    escapeJson(p.getRoomType()),
    escapeJson(p.getStatus()),
    p.getEstimatedBudget()
));

                            if (i < list.size() - 1) {
                                json.append(",");
                            }
                        }

                        json.append("]");

                        responseText = json.toString();
                        statusCode = 200;
                    }

                    // POST: Save a new project
                    if ("POST".equalsIgnoreCase(
                            exchange.getRequestMethod())) {

                        try (InputStream is =
                                exchange.getRequestBody()) {

                            String jsonString = new String(
                                is.readAllBytes(),
                                StandardCharsets.UTF_8
                            );

                            String id = extractJsonField(
                                jsonString, "id", "projectId"
                            );

                            String clientId = extractJsonField(
                                jsonString, "clientId"
                            );

                            String title = extractJsonField(
                                jsonString, "title", "projectTitle"
                            );

                            String roomType = extractJsonField(
                                jsonString, "roomType"
                            );

                            String status = extractJsonField(
                                jsonString, "status", "projectStatus"
                            );

                            String budgetStr = extractJsonField(
                                jsonString, "estimatedBudget"
                            );

                            double budget = 0.0;

                            if (!budgetStr.isEmpty()) {
                                budget = Double.parseDouble(
                                    budgetStr.trim()
                                );
                            }

                            Project newProject = new Project(
                                id,
                                clientId,
                                title,
                                roomType,
                                "PKG-STANDARD",
                                status,
                                budget
                            );

                            projectDAO.addProject(newProject);

                            System.out.println(
                                "Saved Project #" + id + " (" + title + ")"
                            );

                            responseText =
                                "{\"status\":\"Success\","
                                + "\"message\":\"Project saved!\"}";

                            statusCode = 201;

                        } catch (Exception parseException) {

                            parseException.printStackTrace();

                            responseText =
                                "{\"error\":\"Error processing project data.\"}";

                            statusCode = 400;
                        }
                    }

                    byte[] responseBytes = responseText.getBytes(
                        StandardCharsets.UTF_8
                    );

                    exchange.sendResponseHeaders(
                        statusCode, responseBytes.length
                    );

                    try (OutputStream os =
                            exchange.getResponseBody()) {
                        os.write(responseBytes);
                    }
                }
            });

                        // ==========================================
            // ENDPOINT 3: PAYMENTS & MILLSTONE BILLING
            // ==========================================

            // Create a shared volatile data list inside our cached thread executor pool framework
            final java.util.List<String> paymentsMemoryDb = new java.util.ArrayList<>();

            final java.util.concurrent.atomic.AtomicInteger paymentIdCounter = new java.util.concurrent.atomic.AtomicInteger(1001);

            server.createContext("/api/payments", new HttpHandler() {

                @Override
                public void handle(HttpExchange exchange) throws IOException {

                    // Inject global system access cross-origin CORS headers handles
                    exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
                    exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
                    exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type");
                    exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");

                    if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                        exchange.sendResponseHeaders(204, -1);
                        return;
                    }

                    String responseText = "{\"error\":\"Invalid Request Method\"}";
                    int statusCode = 405;

                    // GET Method: Retrieve all transactions from volatile storage
                    if ("GET".equalsIgnoreCase(exchange.getRequestMethod())) {
                        StringBuilder json = new StringBuilder("[");
                        for (int i = 0; i < paymentsMemoryDb.size(); i++) {
                            json.append(paymentsMemoryDb.get(i));
                            if (i < paymentsMemoryDb.size() - 1) {
                                json.append(",");
                            }
                        }
                        json.append("]");
                        responseText = json.toString();
                        statusCode = 200;
                    }

                    // POST Method: Capture new transaction payloads safely
                    if ("POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                        try (InputStream is = exchange.getRequestBody()) {
                            String jsonString = new String(is.readAllBytes(), StandardCharsets.UTF_8);

                            // Extract values using your existing custom string lookup method
                            String clientId = extractJsonField(jsonString, "clientId");
                            String amountStr = extractJsonField(jsonString, "amount");
                            String paymentMethod = extractJsonField(jsonString, "paymentMethod");

                            int autoGeneratedId = paymentIdCounter.getAndIncrement();

                            // Format object cleanly to be stored directly inside our server string matrix
                            String formattedTxJson = String.format(
                                "{\"id\":%d,\"clientId\":\"%s\",\"amount\":%s,\"paymentMethod\":\"%s\"}",
                                autoGeneratedId,
                                escapeJson(clientId),
                                amountStr.isEmpty() ? "0.0" : amountStr.trim(),
                                escapeJson(paymentMethod.isEmpty() ? "Bank Transfer" : paymentMethod)
                            );

                            paymentsMemoryDb.add(formattedTxJson);
                            System.out.println("Logged Payment Ledger Transaction #" + autoGeneratedId + " for Client ID: " + clientId);

                            responseText = "{\"status\":\"Success\",\"message\":\"Transaction logged!\",\"paymentId\":" + autoGeneratedId + "}";
                            statusCode = 201;

                        } catch (Exception parseException) {
                            parseException.printStackTrace();
                            responseText = "{\"error\":\"Error parsing incoming billing payload details.\"}";
                            statusCode = 400;
                        }
                    }

                    byte[] responseBytes = responseText.getBytes(StandardCharsets.UTF_8);
                    exchange.sendResponseHeaders(statusCode, responseBytes.length);
                    try (OutputStream os = exchange.getResponseBody()) {
                        os.write(responseBytes);
                    }
                }
            });


            // ==========================================
            // START SERVER
            // ==========================================

            server.start();

            System.out.println(
                "\n=============================================="
            );

            System.out.println(
                "SERVER RUNNING AT: http://localhost:8000/"
            );

            System.out.println(
                "Type 'exit' to stop the server."
            );

            System.out.println(
                "=============================================="
            );

            Scanner scanner = new Scanner(System.in);

            while (scanner.hasNextLine()) {

                String input = scanner.nextLine().trim();

                if ("exit".equalsIgnoreCase(input)) {

                    System.out.println("Stopping server...");

                    server.stop(1);
                    break;
                }
            }

            scanner.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // ==========================================
    // EXTRACT JSON FIELD
    // ==========================================

    private static String extractJsonField(
            String json, String... keys) {

        for (String key : keys) {

            String fullKey = "\"" + key + "\"";

            int startIdx = json.indexOf(fullKey);

            if (startIdx != -1) {

                int colonIdx = json.indexOf(":", startIdx);

                if (colonIdx == -1) {
                    continue;
                }

                int valueStart = colonIdx + 1;

                while (valueStart < json.length()
                        && Character.isWhitespace(
                            json.charAt(valueStart))) {
                    valueStart++;
                }

                if (valueStart >= json.length()) {
                    continue;
                }

                // Handle string values
                if (json.charAt(valueStart) == '"') {

                    int quoteEnd = json.indexOf(
                        "\"", valueStart + 1
                    );

                    if (quoteEnd != -1) {
                        return json.substring(
                            valueStart + 1, quoteEnd
                        );
                    }

                } else {

                    // Handle numeric and other unquoted values
                    int endIdx = valueStart;

                    while (endIdx < json.length()
                            && json.charAt(endIdx) != ','
                            && json.charAt(endIdx) != '}') {
                        endIdx++;
                    }

                    return json.substring(
                        valueStart, endIdx
                    ).trim();
                }
            }
        }

        return "";
    }

    // ==========================================
    // ESCAPE JSON STRINGS
    // ==========================================

    private static String escapeJson(String str) {
        if (str == null) {
            return "";
        }

        return str
              .replace("\\", "\\\\")
              .replace("\"", "\\\"")
              .replace("\n", "\\n")
              .replace("\r", "\\r")
              .replace("\t", "\\t");
    }

}
