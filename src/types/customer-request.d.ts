// CREATE TABLE customer_requests (
//     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
//     customer_name TEXT NOT NULL,
//     phone TEXT NOT NULL,
//     product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
//     status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'completed', 'canceled')),
//     created_at TIMESTAMP DEFAULT NOW()
// );

export interface CustomerRequestType {
    id: string;
    customer_name: string;
    phone: string;
    product_id: string;
    status: "pending" | "contacted" | "completed" | "canceled";
    created_at: string;
}
