import { NextRequest, NextResponse } from "next/server";
import { validateBotApiKey } from "../middleware";
import { connectDb } from "@/lib/mongodb";
import { Product } from "@/models/product.model";
import "@/models/category.model"; // Register Category schema for .populate()
import { generateSlug } from "@/lib/utils";

// GET /api/bot/products
// List products with optional search, limit, page
export async function GET(req: NextRequest) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        await connectDb();
        const { searchParams } = new URL(req.url);
        const search = searchParams.get("search");
        const limit = parseInt(searchParams.get("limit") || "10");
        const page = parseInt(searchParams.get("page") || "1");
        const sort = searchParams.get("sort") || "-createdAt";

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const query: any = {};
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { slug: { $regex: search, $options: "i" } },
            ];
        }

        const skip = (page - 1) * limit;

        const products = await Product.find(query)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .populate("category", "name slug")
            .populate("subcategory", "name slug")
            .lean()
            .exec();

        const total = await Product.countDocuments(query);

        return NextResponse.json({
            success: true,
            data: JSON.parse(JSON.stringify(products)),
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("❌ GET /api/bot/products error:", error);
        return NextResponse.json(
            { success: false, message: error.message || "Failed to fetch products." },
            { status: 500 }
        );
    }
}

// POST /api/bot/products
// Create a new product
export async function POST(req: NextRequest) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        await connectDb();
        const body = await req.json();

        // Basic validation
        if (!body.name || !body.price || !body.quantity) {
            return NextResponse.json(
                { success: false, message: "Missing required fields (name, price, quantity)." },
                { status: 400 }
            );
        }

        // Generate slug if not provided
        let slug = body.slug;
        if (!slug) {
            slug = generateSlug(body.name);
        }

        // Ensure slug uniqueness
        const existingProduct = await Product.findOne({ slug });
        if (existingProduct) {
            slug = `${slug}-${Date.now()}`;
        }

        const newProduct = await Product.create({
            ...body,
            slug,
        });

        return NextResponse.json({
            success: true,
            data: JSON.parse(JSON.stringify(newProduct)),
            message: "Product created successfully.",
        }, { status: 201 });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("❌ POST /api/bot/products error:", error);
        return NextResponse.json(
            { success: false, message: error.message || "Failed to create product." },
            { status: 500 }
        );
    }
}
