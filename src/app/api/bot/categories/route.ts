import { NextRequest, NextResponse } from "next/server";
import { validateBotApiKey } from "../middleware";
import { connectDb } from "@/lib/mongodb";
import { Category } from "@/models/category.model";

/**
 * GET /api/bot/categories
 * Returns all parent categories for the bot to display as inline keyboard buttons.
 */
// ...
export async function GET(req: NextRequest) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        await connectDb();
        const categories = await Category.find({ has_parent: false })
            .select("_id name slug")
            .lean()
            .exec();

        return NextResponse.json({
            success: true,
            data: JSON.parse(JSON.stringify(categories)),
        });
    } catch (error) {
        console.error("❌ Bot categories error:", error);
        return NextResponse.json(
            { success: false, message: "Failed to fetch categories." },
            { status: 500 }
        );
    }
}
