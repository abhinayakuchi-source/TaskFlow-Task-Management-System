
const swaggerJsDoc = require("swagger-jsdoc");
const path = require("path");

// Locate the routes folder
const routesPath = path
  .resolve(__dirname, "../routes/*.js")
  .replace(/\\/g, "/");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "TaskFlow API",
      version: "1.0.0",
      description: "API documentation for the TaskFlow Task Management System"
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local development server"
      },
      {
        url: "https://taskflow-task-management-system-llqw.onrender.com",
        description: "Production server"
      }
    ]
  },
  apis: [routesPath]
};

// Generate Swagger specification
const swaggerSpec = swaggerJsDoc(options);

// Diagnostic information
console.log("Swagger scanning routes:", routesPath);
console.log(
  "Swagger detected paths:",
  Object.keys(swaggerSpec.paths || {})
);

module.exports = swaggerSpec;
