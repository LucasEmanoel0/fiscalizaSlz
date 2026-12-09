import type { ReportsRepository } from "../repositories/reports.repository.js";

export class ReportsService {
   

    private reportsRepository: ReportsRepository;

    constructor(reportsRepository: ReportsRepository) {
        this.reportsRepository = reportsRepository;
    }

    getAllReports() {
        return this.reportsRepository.getallReports();
    }
    
 }  