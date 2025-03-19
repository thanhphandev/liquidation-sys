import { useState, useEffect, useCallback } from "react";
import { UseFormReturn } from "react-hook-form";
import { IProductInput } from "@/types";

export interface FileWithPreview extends File {
  preview: string;
  uploadProgress?: number;
  uploadedUrl?: string;
  error?: string;
  id: string;
}

interface UseMediaUploaderProps {
  form: UseFormReturn<IProductInput>;
  initialMedia?: string[];
  uploadEndpoint?: string;
}

export const useMediaUploader = ({
  form,
  initialMedia = [],
  uploadEndpoint = '/api/upload/cloudinary'
}: UseMediaUploaderProps) => {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Initialize media from form or from initialMedia prop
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
            } catch (error) {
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
  }, []);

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

  // Helper functions for file type checking
  const isImageUrl = (url: string) => {
    if (!url) return false;
    return /\.(jpeg|jpg|png|gif|webp)$/i.test(url);
  };

  const isVideoUrl = (url: string) => {
    if (!url) return false;
    return /\.(mp4|mov|avi)$/i.test(url);
  };

  return {
    files,
    uploadedUrls,
    isUploading,
    onDrop,
    removeFile,
    removeMedia,
    retryUpload,
    isImageUrl,
    isVideoUrl
  };
};