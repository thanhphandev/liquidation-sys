const DEFAULT_IMAGE_URL = "/next.svg"

export default function imageUrlOrDefault(image_url: string | null | undefined): string {
    if(!image_url|| image_url == "") {
        return DEFAULT_IMAGE_URL;
    }
    return image_url;
}
