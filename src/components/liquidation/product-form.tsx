"use client";


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { ILiquidationInfo } from "@/types";
import BasicInformation from "@/components/liquidation/product-form/basic-information";
import AdditionalDetails from "@/components/liquidation/product-form/additional-details";
import MediaUploader from "@/components/media-uploader/media-uploader";
import { UseFormReturn } from "react-hook-form";

interface ProductFormProps {
  form: UseFormReturn<ILiquidationInfo>;
}

export default function ProductForm({ form }: ProductFormProps) {

  return (
    <Card className="md:w-[50%] w-full">
      <CardHeader>
        <CardTitle>Sản phẩm</CardTitle>
        <CardDescription>
          Thông tin chi tiết sản phẩm
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-8">
        <MediaUploader
          form={form}
          initialMedia={[]}
          field="product.media"
          folder="customer"
        />
        <Separator />
        <BasicInformation form={form} />
        <Separator />
        <AdditionalDetails form={form} />
        </div>
      </CardContent>
    </Card>
  );
};
