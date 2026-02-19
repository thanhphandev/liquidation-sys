import { NextRequest, NextResponse } from "next/server";
import { validateBotApiKey } from "../middleware";
import { connectDb } from "@/lib/mongodb";
import { Product } from "@/models/product.model";
import { Category } from "@/models/category.model";

// GET /api/bot/stats
export async function GET(req: NextRequest) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        await connectDb();
        const productCount = await Product.countDocuments();
        const categoryCount = await Category.countDocuments();
        const priorityProductCount = await Product.countDocuments({ priority: true });

        const lowStockProducts = await Product.find({ quantity: { $lte: 2 } })
            .select('_id name quantity')
            .sort({ quantity: 1 })
            .lean();

        // Maybe total value?
        const result = await Product.aggregate([
            { $group: { _id: null, totalValue: { $sum: { $multiply: ["$price", "$quantity"] } } } }
        ]);
        const totalValue = result[0]?.totalValue || 0;

        return NextResponse.json({
            success: true,
            data: {
                total: productCount,
                products: productCount,
                categories: categoryCount,
                priorityCount: priorityProductCount,
                lowStockProducts,
                totalValue
            }
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("❌ GET /api/bot/stats error:", error);
        return NextResponse.json(
            { success: false, message: error.message || "Failed to fetch stats." },
            { status: 500 }
        );
    }
}
