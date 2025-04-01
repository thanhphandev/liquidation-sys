import { NextRequest, NextResponse } from "next/server";
import cloudinary from "cloudinary";
import sharp from "sharp";
import { Readable } from "stream";
import { env } from "@/env";


export const config = {
    api: {
        bodyParser: false,
    },
};

// Cấu hình Cloudinary
cloudinary.v2.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
});

// Định nghĩa các loại file hỗ trợ
const MAX_FILE_SIZE_MB = 50;
const MAX_IMAGE_WIDTH = 1200;
const MAX_IMAGE_HEIGHT = 720;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"];

export async function POST(req: NextRequest) {
    try {
        const data = await req.formData();
        const file = data.get("file") as File | null;
        const folder = data.get("folder") as string;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
        }

        // Kiểm tra kích thước file
        if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
            return NextResponse.json({ error: `File exceeds ${MAX_FILE_SIZE_MB}MB.` }, { status: 400 });
        }

        // Kiểm tra định dạng file
        const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
        const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type);

        if (!isImage && !isVideo) {
            return NextResponse.json({ error: `Unsupported file type: ${file.type}` }, { status: 400 });
        }

        // Chuyển file thành Buffer
        let fileBuffer = Buffer.from(await file.arrayBuffer()) as Buffer;

        if (isImage) {
            fileBuffer = await sharp(fileBuffer)
                .resize({ width: MAX_IMAGE_WIDTH, height: MAX_IMAGE_HEIGHT, fit: "inside" })
                .toBuffer();
        }

        // Chuyển buffer thành stream để upload lên Cloudinary
        const stream = Readable.from(fileBuffer);
        const uploadResult = await new Promise<cloudinary.UploadApiResponse>((resolve, reject) => {
            const uploadStream = cloudinary.v2.uploader.upload_stream(
                { resource_type: isVideo ? "video" : "image", upload_preset: "liquidation", folder},
                (error, result) => (error ? reject(error) : resolve(result as cloudinary.UploadApiResponse))
            );
            stream.pipe(uploadStream);
        });

        return NextResponse.json({ url: uploadResult.secure_url }, { status: 200 });

    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
