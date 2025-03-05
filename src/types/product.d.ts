export interface ProductType {
    id: string;
    name: string;
    description?: string;
    quantity: number;
    price: number;
    media: string[];
    priority: boolean;
    created_at: string;
    dimensions?: string;
    defects?: string[];
    category_id: string;
}
