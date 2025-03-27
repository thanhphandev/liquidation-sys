import { useCallback, useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { ImagePlus, Trash2, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { UseFormReturn } from "react-hook-form";
import { IProductInput } from "@/types";
import Image from "next/image";
import { useWatch } from "react-hook-form";


interface FileWithPreview extends File {
    preview: string;
    uploadProgress?: number;
    uploadedUrl?: string;
    error?: string;
    id: string;
}

interface MediaUploaderProps {
    form: UseFormReturn<IProductInput>;
    initialMedia?: string[];
    uploadEndpoint?: string;
}

const MediaUploader = ({
    form,
    initialMedia = [],
    uploadEndpoint = '/api/upload/cloudinary'
}: MediaUploaderProps) => {
    const [files, setFiles] = useState<FileWithPreview[]>([]);
    const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
    const [isUploading, setIsUploading] = useState(false);

    const mediaValues = useWatch({ control: form.control, name: "media" });
    
    useEffect(() => {
        if (mediaValues?.length === 0) {
            setFiles([]);
            setUploadedUrls([]);
        }
    }, [mediaValues]);
    
    
    useEffect(() => {
        try {
            const mediaFromForm = form.getValues("media") || [];

            if (mediaFromForm.length > 0) {
                setUploadedUrls(mediaFromForm);
            } else if (initialMedia && initialMedia.length > 0) {
                setUploadedUrls(initialMedia);
                form.setValue("media", initialMedia, {
                    shouldValidate: true,
                    shouldDirty: false
                });
            }
        } catch (error) {
            console.error("Error initializing media from form:", error);
        }
    }, [form, initialMedia]);

    // Clean up previews when component unmounts
    useEffect(() => {
        return () => {
            // Clean up the URL.createObjectURL
            files.forEach(file => {
                if (file.preview) URL.revokeObjectURL(file.preview);
            });
        };
    }, [files]);

    // Upload file function with better error handling and progress tracking
    const uploadFile = async (file: FileWithPreview) => {
        const formData = new FormData();
        formData.append("file", file);
        setIsUploading(true);

        try {
            const xhr = new XMLHttpRequest();

            xhr.upload.addEventListener("progress", (event) => {
                if (event.lengthComputable) {
                    const progress = Math.round((event.loaded * 100) / event.total);
                    setFiles((prev) =>
                        prev.map((f) =>
                            f.id === file.id ? { ...f, uploadProgress: progress } : f
                        )
                    );
                }
            });

            const uploadPromise = new Promise<string>((resolve, reject) => {
                xhr.open("POST", uploadEndpoint);

                xhr.onload = () => {
                    if (xhr.status >= 200 && xhr.status < 300) {
                        try {
                            const response = JSON.parse(xhr.responseText);
                            const url = response.url;

                            // Update file with completed status
                            setFiles((prev) =>
                                prev.map((f) =>
                                    f.id === file.id ? { ...f, uploadProgress: 100, uploadedUrl: url } : f
                                )
                            );
                            setUploadedUrls(prevUrls => [...prevUrls, url]);
                            resolve(url);
                        } catch {
                            setFiles((prev) =>
                                prev.map((f) =>
                                    f.id === file.id ? { ...f, error: "Invalid response format" } : f
                                )
                            );
                            reject(new Error("Invalid response format"));
                        }
                    } else {
                        setFiles((prev) =>
                            prev.map((f) =>
                                f.id === file.id ? { ...f, error: `Upload failed (${xhr.status})` } : f
                            )
                        );
                        reject(new Error(`Upload failed (${xhr.status})`));
                    }
                };

                xhr.onerror = () => {
                    setFiles((prev) =>
                        prev.map((f) =>
                            f.id === file.id ? { ...f, error: "Network error" } : f
                        )
                    );
                    reject(new Error("Network error"));
                };

                xhr.send(formData);
            });

            const uploadedUrl = await uploadPromise;

            form.setValue("media", [...form.getValues("media") || [], uploadedUrl], {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
            });

            return uploadedUrl;
        } catch (error) {
            console.error("Upload error:", error);
            return null;
        } finally {
            setIsUploading(false);
        }
    };

    // Improved drop handling
    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (!acceptedFiles || acceptedFiles.length === 0) return;

        const newFiles = acceptedFiles.map(file =>
            Object.assign(file, {
                preview: URL.createObjectURL(file),
                uploadProgress: 0,
                id: crypto.randomUUID ? crypto.randomUUID() : `file-${Date.now()}-${Math.random()}`
            })
        ) as FileWithPreview[];

        // Add new files to state
        setFiles(prev => [...prev, ...newFiles]);

        newFiles.forEach((file) => {
            uploadFile(file);
        });

    }, [uploadFile]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
            'video/*': ['.mp4', '.mov', '.avi']
        },
        multiple: true,
        maxSize: 50 * 1024 * 1024, // 50MB max size
        disabled: isUploading // Disable dropzone while uploading
    });

    // Remove file that's currently uploading
    const removeFile = (fileId: string) => {
        setFiles(prev => prev.filter(file => file.id !== fileId));
    };

    // Remove existing media
    const removeMedia = (url: string) => {
        if (!url) return;

        const newUploadedUrls = uploadedUrls.filter(item => item !== url);
        setUploadedUrls(newUploadedUrls);
        form.setValue("media", newUploadedUrls, {
            shouldValidate: true,
            shouldDirty: true,
            shouldTouch: true
        });
    };

    // Retry failed upload
    const retryUpload = (fileId: string) => {
        const fileToRetry = files.find(file => file.id === fileId);
        if (!fileToRetry) return;

        setFiles(prev =>
            prev.map((f) =>
                f.id === fileId ? { ...f, error: undefined, uploadProgress: 0 } : f
            )
        );

        uploadFile(fileToRetry);
    };

    // Check if this is an image URL
    const isImageUrl = (url: string) => {
        if (!url) return false;
        return /\.(jpeg|jpg|png|gif|webp)$/i.test(url);
    };

    // Check if this is a video URL
    const isVideoUrl = (url: string) => {
        if (!url) return false;
        return /\.(mp4|mov|avi)$/i.test(url);
    };

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-medium">Hình ảnh & Video</h3>

            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors 
          ${isDragActive ? 'border-primary-500 bg-primary-50' : 'border-slate-300'}
          ${isUploading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
                <input {...getInputProps()} />
                <ImagePlus className="mx-auto h-12 w-12 text-slate-400" />
                <p className="mt-2 text-sm text-slate-500">
                    {isUploading ? "Đang tải lên..." : "Kéo thả file hoặc click để tải lên"}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                    Hỗ trợ JPG, PNG, GIF, WEBP, MP4 (Tối đa 50MB)
                </p>
            </div>

            {files.map((file) => (
                <div
                    className="relative" key={file.id}
                >
                    {file.uploadProgress !== undefined && file.uploadProgress < 100 && <div className="flex items-center gap-3">
                        <div className="flex-grow">
                            {file.uploadProgress !== undefined && file.uploadProgress < 100 && (
                                <Progress value={file.uploadProgress} />
                            )}
                            {`Đã tải lên ${file.uploadProgress}%`}
                            {file.error && (
                                <div className="mt-2 flex items-center">
                                    <AlertCircle className="w-4 h-4 text-red-500 mr-1" />
                                    <p className="text-xs text-red-500">{file.error}</p>
                                    <Button
                                        type="button"
                                        variant="link"
                                        size="sm"
                                        onClick={() => retryUpload(file.id)}
                                        className="ml-2 text-xs h-auto p-0 text-blue-500"
                                    >
                                        Thử lại
                                    </Button>
                                </div>
                            )}
                        </div>
                        {file.uploadProgress !== 100 && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(file.id)}
                                className="h-8 w-8 p-0"
                            >
                                <Trash2 className="h-4 w-4 text-slate-500 hover:text-red-500 transition-colors" />
                            </Button>
                        )}
                    </div>}
                </div>
            ))}


            {/* Display form errors if any */}
            {form.formState.errors.media && (
                <p className="text-sm text-red-500 mt-1">{form.formState.errors.media.message}</p>
            )}

            {/* Display uploaded media */}
            {uploadedUrls.length > 0 && (
                <div className="mt-4">
                    <h4 className="text-sm font-medium mb-2">Tệp đã tải lên ({uploadedUrls.length})</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {uploadedUrls.map((url, index) => (
                            <div key={`existing-${index}`} className="relative group rounded-md overflow-hidden border border-slate-200 aspect-square">
                                {isImageUrl(url) ? (
                                    <Image
                                        src={url}
                                        alt={`Uploaded media ${index + 1}`}
                                        width={500}
                                        height={500}
                                        className="h-full w-full object-cover"
                                    />
                                ) : isVideoUrl(url) ? (
                                    <div className="h-full w-full bg-slate-100 aspect-video flex items-center justify-center">
                                        <video className="h-full w-full object-cover" controls>
                                            <source src={url} type="video/mp4" />
                                            Your browser does not support the video tag.
                                        </video>
                                    </div>
                                ) : (
                                    <div className="h-full w-full bg-slate-100 flex items-center justify-center">
                                        <p className="text-xs text-slate-500">Không hỗ trợ xem trước</p>
                                    </div>
                                )}

                                <Button
                                    type="button"
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => removeMedia(url)}
                                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}

                    </div>
                </div>
            )}
        </div>
    );
};

export default MediaUploader;
