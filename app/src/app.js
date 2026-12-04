const express = require("express");
const promClient = require("prom-client");

function createApp() {
  const app = express();
  const register = new promClient.Registry();
  promClient.collectDefaultMetrics({ register });

  const httpRequestsTotal = new promClient.Counter({
    name: "http_requests_total",
    help: "Total number of HTTP requests",
    labelNames: ["method", "route", "status_code"],
    registers: [register]
  });

  app.use((req, res, next) => {
    res.on("finish", () => {
      const route = req.route ? req.route.path : req.path;
      httpRequestsTotal.inc({
        method: req.method,
        route,
        status_code: String(res.statusCode)
      });
    });
    next();
  });

  app.get("/", (_req, res) => res.send("DevOps Final Project"));
  app.get("/health", (_req, res) => res.json({ status: "ok" }));
  
  app.get("/metrics", async (_req, res, next) => {
    try {
      res.set("Content-Type", register.contentType);
      res.end(await register.metrics());
    } catch (error) {
      next(error);
    }
  });

  return app;
}

module.exports = { createApp };