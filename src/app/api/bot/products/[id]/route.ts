import { NextRequest, NextResponse } from "next/server";
import { validateBotApiKey } from "../../middleware";
import { connectDb } from "@/lib/mongodb";
import { Product } from "@/models/product.model";

// GET /api/bot/products/[id]
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        await connectDb();
        const { id } = await params;
        const product = await Product.findById(id).lean();

        if (!product) {
            return NextResponse.json(
                { success: false, message: "Product not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: JSON.parse(JSON.stringify(product)),
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("❌ GET /api/bot/products/[id] error:", error);
        return NextResponse.json(
            { success: false, message: error.message || "Failed to fetch product." },
            { status: 500 }
        );
    }
}

// PUT /api/bot/products/[id]
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        await connectDb();
        const { id } = await params;
        const body = await req.json();

        // Prevent updating immutable fields if necessary, or sanitize
        // For now, allow updating everything passed
        const updatedProduct = await Product.findByIdAndUpdate(id, body, { new: true }).lean();

        if (!updatedProduct) {
            return NextResponse.json(
                { success: false, message: "Product not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: JSON.parse(JSON.stringify(updatedProduct)),
            message: "Product updated successfully.",
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("❌ PUT /api/bot/products/[id] error:", error);
        return NextResponse.json(
            { success: false, message: error.message || "Failed to update product." },
            { status: 500 }
        );
    }
}

// DELETE /api/bot/products/[id]
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        await connectDb();
        const { id } = await params;
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return NextResponse.json(
                { success: false, message: "Product not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Product deleted successfully.",
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("❌ DELETE /api/bot/products/[id] error:", error);
        return NextResponse.json(
            { success: false, message: error.message || "Failed to delete product." },
            { status: 500 }
        );
    }
}
