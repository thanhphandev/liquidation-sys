export interface CustomerType {
    id: string;
    customer_name: string;
    phone: string;
    product_id: string;
    status: "pending" | "contacted" | "completed" | "canceled";
    created_at: string;
}
