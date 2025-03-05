export interface TransactionType {
    id: string;
    request_id: string;
    staff_id: string;
    status: "pending" | "contacted" | "completed" | "canceled";
    note?: string;
    created_at: string;
}
