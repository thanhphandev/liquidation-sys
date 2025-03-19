import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { ImagePlus, Trash2, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { UseFormReturn } from "react-hook-form";
import { IProductInput } from "@/types";
import { useMediaUploader } from "@/hooks/use-media-uploader";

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
  const {
    files,
    uploadedUrls,
    isUploading,
    onDrop,
    removeFile,
    removeMedia,
    retryUpload,
    isImageUrl,
    isVideoUrl
  } = useMediaUploader({ form, initialMedia, uploadEndpoint });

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

      {/* Upload progress display */}
      {files.map((file) => (
        <div className="relative" key={file.id}>
          {file.uploadProgress !== undefined && file.uploadProgress < 100 && (
            <div className="flex items-center gap-3">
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
            </div>
          )}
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
                  <img
                    src={url}
                    alt={`Uploaded media ${index + 1}`}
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