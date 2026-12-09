import type { ReportModel } from "../models/report.models.js";

export class ReportsRepository {

    private reports:ReportModel[] = [{ id: 1, title: "Sample Report", description: "This is a sample report", category: "pothole", status: "pending", latitude: 0, longitude: 0, createdAt: new Date()}, { id: 2, title: "Sample Report 2", description: "This is another sample report", category: "flooding", status: "in_progress", latitude: 0, longitude: 0, createdAt: new Date()}, { id: 3, title: "Sample Report 3", description: "This is yet another sample report", category: "garbage", status: "resolved", latitude: 0, longitude: 0, createdAt: new Date()}];


    getallReports(): ReportModel[]{

        return this.reports

    }
}