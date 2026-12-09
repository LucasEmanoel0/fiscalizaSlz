export type ReportModel = {
    id: number;
    title: string;
    description: string;
    category: reportCategory;
    status: reportStatus;
    latitude: number;
    longitude: number;
    imageUrl?: string;
    createdAt: Date;

}


type reportCategory = "pothole" | "flooding" | "garbage" | "other" | "lighting";


type reportStatus = "pending" | "in_progress" | "resolved"  ;


