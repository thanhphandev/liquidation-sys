import { DEFAULT_IMAGE_URL } from "@/lib/consts";

export default function imageUrlOrDefault(image_url: string | null | undefined): string {
    if(!image_url|| image_url == "") {
        return DEFAULT_IMAGE_URL;
    }
    return image_url;
}
