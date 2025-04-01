"use client"
import PersonalInfoForm from "@/components/liquidation/personal-info-form";
import ProductForm from "@/components/liquidation/product-form";
import { LiquidationInputSchema } from "@/lib/validator";
import { District, ILiquidationInfo, Province } from "@/types";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { DISTRICTS, PROVINCES } from "@/lib/consts";
import { useRouter } from "next/navigation";
import { getFingerprint } from "@/lib/utils";
import { createLiquidation } from "@/actions/liquidation.action";

type Props = {
  type: "san_pham" | "tron_goi"
}

export default function LiquidationForm({ type }: Props) {
  const [provinces, setProvinces] = useState<Province[]>([])
  const [districts, setDistricts] = useState<District[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter()

  const form = useForm<ILiquidationInfo>({
    resolver: zodResolver(LiquidationInputSchema),
    defaultValues: {
      liquidationId: "",
      name: "",
      email: "",
      phone: "",
      province: "",
      district: "",
      address: "",
      note: "",
      product: {
        name: "",
        description: "",
        price: 0,
        quantity: 0,
        media: [],
        dimensions: "",
        defects: [],
        color: "",
        material: "",
        origin: "",
      }
    }
  });

  useEffect(() => {
    setProvinces(PROVINCES);
    setDistricts(DISTRICTS);
  }, []);



  const onSubmit = async (data: ILiquidationInfo) => {
    setIsSubmitting(true)
    try {
      const selectedProvince = provinces.find(p => p.code === data.province);
      const selectedDistrict = districts.find(d => d.code === data.district);
      const newData = {
        ...data,
        province: selectedProvince ? selectedProvince.name : "",
        district: selectedDistrict ? selectedDistrict.name : ""
      }
      const fingerprint = await getFingerprint();
      const response = await createLiquidation(newData, fingerprint);
      if (!response.success) {
        toast.error(response.message || 'Có lỗi xảy ra.');
        return;
      }

      toast.success('Gửi thông tin thanh lí thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
      router.push(`/order-success`);
      console.log(newData)
    } catch (error) {
      console.error("Error submitting liquidation order:", error);
      toast.error("Có lỗi xảy ra khi gửi thông tin.");
    } finally {
      setIsSubmitting(false);
    }
  };
  console.log(type)
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="flex flex-col md:flex-row gap-4">
            {
              type === "san_pham" &&
              <ProductForm form={form} />
            }
            <PersonalInfoForm
              form={form}
              provinces={provinces}
              districts={districts}
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </Form>
    </>
  )
}
