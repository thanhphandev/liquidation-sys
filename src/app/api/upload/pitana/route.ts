import { pinata } from "@/lib/pinata";
import { NextResponse, NextRequest } from "next/server";
import sharp from "sharp";

export const config = {
  api: {
    bodyParser: false,
  },
};

// Define constants
const MAX_FILE_SIZE_MB = 50; // Tăng giới hạn lên 50MB để hỗ trợ video
const MAX_IMAGE_WIDTH = 1200;
const MAX_IMAGE_HEIGHT = 720;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"];

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData();
    const file = data.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      return NextResponse.json(
        { error: `File size exceeds ${MAX_FILE_SIZE_MB}MB limit.` },
        { status: 400 }
      );
    }

    // Validate MIME type
    const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
    const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: `Unsupported file type: ${file.type}.` },
        { status: 400 }
      );
    }

    let uploadFile: File;

    if (isImage) {
      // Convert file to Buffer
      const fileBuffer = Buffer.from(await file.arrayBuffer());

      // Resize image
      const resizedBuffer = await sharp(fileBuffer)
        .resize({
          width: MAX_IMAGE_WIDTH,
          height: MAX_IMAGE_HEIGHT,
          fit: "inside",
        })
        .withMetadata() // Preserve EXIF metadata
        .toBuffer();

      uploadFile = new File([resizedBuffer], file.name, { type: file.type });
    } else {
      // Video không cần xử lý
      uploadFile = file;
    }

    // Upload file to Pinata
    const uploadData = await pinata.upload.file(uploadFile);
    if (!uploadData || !uploadData.IpfsHash) {
      throw new Error("Failed to upload to Pinata.");
    }

    const url = await pinata.gateways.convert(uploadData.IpfsHash);
    return NextResponse.json({ url }, { status: 200 });

  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
