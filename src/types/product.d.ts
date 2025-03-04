// {
//     id: "1",
//     name: "Apple iPhone 14 Pro",
//     description: "Tình trạng tốt, ít sử dụng.",
//     price: 20000000,
//     images: ["https://phuongstore.vn/uploads/images/detail%202022/giay-the-thao-trang-cho-be-gai-be-trai-tu-1-12-tuoi-PD411.jpg"],
//     condition: "like-new",
//     createdAt: "2025-02-23T00:00:00.000Z",
//     dimensions: "14.6 cm x 7.1 cm x 0.7 cm",
//     features: ["5G", "128GB Storage", "6.1-inch Display"],
//     brand: "Apple",
//     color: "Space Black",
//     usedTime: "1 tháng",
//     categoryId: "electronics",
// }

type coditionType = "new" | "like_new" | "used" | "damaged";

export interface ProductType {
    id: string;
    name: string;
    description?: string;
    quantity: number;
    price: number;
    media: string[];
    condition: coditionType;
    priority: boolean;
    created_at: string;
    dimensions?: string;
    defects?: string[];
    category_id: string;
}
