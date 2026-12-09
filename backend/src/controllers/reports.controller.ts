import type {Response, Request} from "express";
import type { ReportsService } from "../services/reports.service.js";


export class ReportsController {
    private reportsService: ReportsService;

    constructor(reportsReceived: ReportsService) {
        this.reportsService = reportsReceived;
    }

    getAllReports = (req: Request, res: Response) => {
        const reports = this.reportsService.getAllReports();
        res.status(200).json(reports);
    }
}

