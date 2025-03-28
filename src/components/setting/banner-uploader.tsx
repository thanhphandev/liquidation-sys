"use client"

import React, { useState } from 'react';
import { useDropzone } from "react-dropzone";
import { X, Upload } from "lucide-react";
import toast from "react-hot-toast";
import Image from 'next/image';
import { UseFormReturn } from 'react-hook-form';
import { ISetting } from '@/types';

interface BannerUploaderProps {
  form: UseFormReturn<ISetting>;
}

const BannerUploader: React.FC<BannerUploaderProps> = ({ form }) => {
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) {
      toast.error("Vui lòng chọn file hợp lệ");
      return;
    }

    const file = acceptedFiles[0];
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Chỉ chấp nhận file ảnh (JPEG, PNG, WEBP)");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      toast.error("Kích thước file không được vượt quá 50MB");
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload/cloudinary", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Upload thất bại");
      }

      // Add the new banner URL to the form's banners array
      const currentBanners = form.getValues("banners") || [];
      form.setValue("banners", [...currentBanners, result.url]);
      
      toast.success("Upload banner thành công");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Có lỗi xảy ra khi upload banner");
    } finally {
      setIsUploading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"]
    }
  });

  const removeBanner = (urlToRemove: string) => {
    const currentBanners = form.getValues("banners") || [];
    form.setValue("banners", currentBanners.filter((url: string) => url !== urlToRemove));
  };

  const banners = form.watch("banners") || [];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Quản lý Banner</h3>
      
      <div 
        {...getRootProps()} 
        className={`
          p-6 border-2 border-dashed rounded-lg text-center cursor-pointer 
          ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-2">
          <Upload className="w-10 h-10 text-gray-500" />
          <p className="text-sm text-gray-600">
            {isDragActive 
              ? "Thả file tại đây" 
              : "Kéo và thả file hoặc Click để chọn file"}
          </p>
          <p className="text-xs text-gray-500">
            Chỉ chấp nhận file ảnh (JPEG, PNG, WEBP) - Tối đa 50MB
          </p>
        </div>
      </div>

      {isUploading && (
        <div className="text-center text-sm text-blue-600 mt-2">
          Đang tải lên...
        </div>
      )}

      {banners.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {banners.map((bannerUrl: string, index: number) => (
            <div 
              key={index} 
              className="relative group border rounded-lg overflow-hidden"
            >
              <Image 
                src={bannerUrl} 
                alt={`Banner ${index + 1}`} 
                width={300} 
                height={200} 
                className="w-full h-40 object-cover"
              />
              <button 
                type="button"
                onClick={() => removeBanner(bannerUrl)}
                className="
                  absolute top-2 right-2 bg-red-500 text-white 
                  rounded-full p-1 opacity-0 group-hover:opacity-100 
                  transition-opacity duration-300 hover:bg-red-600
                "
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BannerUploader;