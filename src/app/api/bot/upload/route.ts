import { NextRequest, NextResponse } from "next/server";
import { validateBotApiKey } from "../middleware";
import cloudinary from "cloudinary";

cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

/**
 * POST /api/bot/upload
 * Upload an image file to Cloudinary from the bot.
 * Accepts multipart/form-data with a "file" field.
 */
export async function POST(req: NextRequest) {
    const authError = await validateBotApiKey(req);
    if (authError) return authError;

    try {
        const data = await req.formData();
        const file = data.get("file") as File | null;

        if (!file) {
            return NextResponse.json(
                { success: false, message: "Không có file nào được gửi." },
                { status: 400 }
            );
        }

        const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json(
                { success: false, message: `Định dạng không hỗ trợ: ${file.type}` },
                { status: 400 }
            );
        }

        if (file.size > 20 * 1024 * 1024) {
            return NextResponse.json(
                { success: false, message: "File quá lớn (tối đa 20MB)." },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const uploadResult = await new Promise<any>((resolve, reject) => {
            cloudinary.v2.uploader
                .upload_stream(
                    {
                        resource_type: "image",
                        upload_preset: "liquidation",
                        folder: "bot-uploads",
                        transformation: [
                            { width: 1200, height: 1200, crop: "limit" },
                            { quality: "auto:good" },
                        ],
                    },
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    (error: any, result: any) => (error ? reject(error) : resolve(result))
                )
                .end(buffer);
        });

        return NextResponse.json({
            success: true,
            url: uploadResult.secure_url,
        });
    } catch (error) {
        console.error("❌ Bot upload error:", error);
        return NextResponse.json(
            { success: false, message: "Lỗi upload ảnh." },
            { status: 500 }
        );
    }
}
