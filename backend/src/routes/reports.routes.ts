import { Router } from "express";
import { ReportsController } from "../controllers/reports.controller.js";
import { ReportsService } from "../services/reports.service.js";
import { ReportsRepository } from "../repositories/reports.repository.js";

const reportsRepository = new ReportsRepository();
const reportsService = new ReportsService(reportsRepository);
const reportsController = new ReportsController(reportsService);

const routerReports = Router();

routerReports.get("/", reportsController.getAllReports);

export default routerReports;