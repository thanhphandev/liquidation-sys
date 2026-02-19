import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

/**
 * Validates the x-bot-api-key header for all /api/bot/* routes.
 * Returns null if valid, or a 401/500 NextResponse if not.
 */
export async function validateBotApiKey(req: NextRequest): Promise<NextResponse | null> {
    const key = req.headers.get("x-bot-api-key");

    if (!key) {
        return NextResponse.json(
            { success: false, message: "Missing API Key." },
            { status: 401 }
        );
    }

    try {
        const result = await auth.api.verifyApiKey({
            body: { key },
            headers: await headers()
        });

        if (!result.valid) {
            return NextResponse.json(
                { success: false, message: "Invalid API Key." },
                { status: 401 }
            );
        }

        return null; // valid
    } catch (error) {
        console.error("❌ API Key verification error:", error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error." },
            { status: 500 }
        );
    }
}
