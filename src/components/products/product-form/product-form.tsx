"use client";

import { useCallback, useState, useRef, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Check, ImagePlus, Loader2, Trash2, Upload, Play, Pause } from "lucide-react";

// UI Components
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Actions and Models
import { createProduct, updateProduct } from "@/actions/products.action";
import { ProductInputSchema } from "@/lib/validator";
import { CategoryType } from "@/models/category.model";
import { generateSlug } from "@/lib/utils";
import { IProductInput } from "@/types";
import { getAllCategories } from "@/actions/categories.action";
import BasicInformation from "./basic-information";
import AdditionalDetails from "./additional-details";
import MediaUploader from "./media-uploader";


interface ProductFormProps {
    initialData?: IProductInput;
    productId?: string;
}

const ProductForm = ({ initialData, productId }: ProductFormProps) => {
    const router = useRouter();
    const [categories, setCategories] = useState<CategoryType[]>([]);

    const form = useForm<IProductInput>({
        resolver: zodResolver(ProductInputSchema),
        defaultValues: initialData || {
            name: "",
            description: "",
            slug: "",
            price: 0,
            quantity: 0,
            media: [],
            priority: false,
            dimensions: "",
            defects: [],
            notes: "",
            category: "",
        }
    });

    const onSubmit = async (data: IProductInput) => {
        try {
            data.slug = generateSlug(data.name);

            let result;
            if (initialData && productId) {
                result = await updateProduct(productId, data);
            } else {
                result = await createProduct(data);
            }

            if (result.success) {
                toast.success(initialData ? "Cập nhật sản phẩm thành công" : "Tạo sản phẩm thành công");
                router.push("/admin/products/list");
            } else {
                toast.error(result.message || "Có lỗi xảy ra khi tạo sản phẩm.");
            }
        } catch (error) {
            console.error("Error creating product:", error);
            toast.error("Có lỗi xảy ra khi tạo sản phẩm.");
        }
    };

    useEffect(() => {
        const fetchCategories = async () => {
            const response = await getAllCategories()
            if (response.success) {
                setCategories(response.data || []);
            }
        }
        fetchCategories();

    }, []);

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>{initialData ? "Cập Nhật Sản Phẩm" : "Thêm Sản Phẩm Mới"}</CardTitle>
                <CardDescription>
                    Nhập thông tin chi tiết của sản phẩm bạn muốn {initialData ? "cập nhật" : "thêm"}.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        {/* Media Upload Section */}
                        <MediaUploader
                            form={form}
                            initialMedia={initialData?.media}
                        />

                        <Separator />

                        {/* Basic Information Section */}
                        <BasicInformation
                            form={form}
                            categories={categories}
                        />

                        <Separator />

                        {/* Additional Details Section */}
                        <AdditionalDetails form={form} />

                        {/* Submit Button */}
                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                disabled={form.formState.isSubmitting}
                                className="px-6"
                            >
                                {form.formState.isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Đang xử lý...
                                    </>
                                ) : (
                                    <>
                                        <Check className="mr-2 h-4 w-4" />
                                        {initialData ? "Cập Nhật Sản Phẩm" : "Tạo Sản Phẩm"}
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};

export default ProductForm;