// CREATE TABLE transactions (
//     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
//     request_id UUID NOT NULL REFERENCES customer_requests(id) ON DELETE CASCADE,
//     staff_id UUID NOT NULL REFERENCES staffs(id) ON DELETE SET NULL,
//     status VARCHAR(20) CHECK (status IN ('pending', 'contacted', 'completed', 'canceled')),
//     note TEXT,
//     created_at TIMESTAMP DEFAULT NOW()
// );

export interface TransactionType {
    id: string;
    request_id: string;
    staff_id: string;
    status: "pending" | "contacted" | "completed" | "canceled";
    note?: string;
    created_at: string;
}
