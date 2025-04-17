"use client"
import PersonalInfoForm from "@/components/liquidation/personal-info-form";
import ProductForm from "@/components/liquidation/product-form";
import { LiquidationInputSchema } from "@/lib/validator";
import { District, ICustomerInfo, ILiquidationInfo, Province } from "@/types";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { DISTRICTS, PROVINCES } from "@/lib/consts";
import { useRouter } from "next/navigation";
import { getFingerprint } from "@/lib/utils";
import { createLiquidation } from "@/actions/liquidation.action";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { ILiquidationDetail } from "@/types";
import { useCustomerInfoStore } from '@/stores/customer-info-store'

interface LiquidationFormProps {
  type: ILiquidationDetail["type"]
}

export default function LiquidationForm({ type }: LiquidationFormProps) {
  const [provinces, setProvinces] = useState<Province[]>([])
  const [districts, setDistricts] = useState<District[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const router = useRouter()
  const { setCustomerInfo } = useCustomerInfoStore();

  const form = useForm<ILiquidationInfo>({
    resolver: zodResolver(LiquidationInputSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      province: "",
      district: "",
      address: "",
      note: "",
      product: type == "san_pham" ? {
        name: "",
        description: "",
        price: 0,
        quantity: 1,
        media: [],
        dimensions: "",
        defects: [],
        color: "",
        material: "",
        origin: "",
      } : undefined
    }
  });

  useEffect(() => {
    setProvinces(PROVINCES);
    setDistricts(DISTRICTS);
  }, []);

  const onSubmit = async (data: ILiquidationInfo) => {
    if (!acceptedTerms) {
      toast.error('Vui lòng đồng ý với điều khoản và chính sách của chúng tôi');
      return;
    }

    setIsSubmitting(true)
    try {
      const selectedProvince = provinces.find(p => p.code === data.province);
      const selectedDistrict = districts.find(d => d.code === data.district);
      const customerInfo = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        province: selectedProvince ? selectedProvince.name : "",
        district: selectedDistrict ? selectedDistrict.name : "",
        address: data.address
      } as ICustomerInfo
      setCustomerInfo(customerInfo);
      
      const newData = {
        ...customerInfo,
        type: type,
      }
      const fingerprint = await getFingerprint();
      const response = await createLiquidation(newData, fingerprint);
      if (!response.success) {
        toast.error(response.message || 'Có lỗi xảy ra.');
        return;
      }
      form.reset();
      setAcceptedTerms(false);
      toast.success('Gửi thông tin thanh lý thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
      router.push(`/thanh-ly-thanh-cong`);
    } catch (error) {
      console.error("Error submitting liquidation order:", error);
      toast.error("Có lỗi xảy ra khi gửi thông tin.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {showGuide && (
        <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Hướng Dẫn Thanh Lý Sản Phẩm</h2>

          <div className="space-y-4">
            <Alert className="bg-blue-50 border-blue-200">
              <AlertTitle className="text-blue-700">Quy trình thanh lý sản phẩm</AlertTitle>
              <AlertDescription>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                  <li>Điền đầy đủ thông tin về sản phẩm cần thanh lý (tên, mô tả, số lượng, giá mong muốn)</li>
                  <li>Tải lên hình ảnh rõ nét của sản phẩm (tối thiểu 2 ảnh từ các góc khác nhau)</li>
                  <li>Mô tả chi tiết tình trạng sản phẩm, kích thước và các khuyết điểm (nếu có)</li>
                  <li>Điền thông tin cá nhân để chúng tôi liên hệ</li>
                  <li>Gửi yêu cầu và chờ phản hồi trong vòng 24 giờ làm việc</li>
                </ol>
              </AlertDescription>
            </Alert>

            <Alert className="bg-green-50 border-green-200">
              <AlertTitle className="text-green-700">Lợi ích khi sử dụng dịch vụ</AlertTitle>
              <AlertDescription>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Định giá miễn phí, công khai, minh bạch</li>
                  <li>Thanh toán tiền mặt ngay khi nhận sản phẩm</li>
                  <li>Hỗ trợ vận chuyển miễn phí trong khu vực Long Xuyên</li>
                  <li>Cam kết giá thu mua cạnh tranh nhất thị trường</li>
                </ul>
              </AlertDescription>
            </Alert>

            <Alert className="bg-amber-50 border-amber-200">
              <AlertTitle className="text-amber-700">Lưu ý quan trọng</AlertTitle>
              <AlertDescription>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Cung cấp thông tin chính xác để được định giá đúng</li>
                  <li>Sản phẩm thanh lý phải thuộc quyền sở hữu hợp pháp của bạn</li>
                  <li>Giá cuối cùng có thể điều chỉnh sau khi kiểm tra trực tiếp sản phẩm</li>
                  <li>Chúng tôi có quyền từ chối các sản phẩm không đáp ứng tiêu chuẩn</li>
                </ul>
              </AlertDescription>
            </Alert>
          </div>

          <Button
            className="mt-4 bg-gray-200 text-gray-700 hover:bg-gray-300"
            onClick={() => setShowGuide(false)}
          >
            Ẩn hướng dẫn
          </Button>
        </div>
      )}

      {!showGuide && (
        <Button
          className="mb-4 bg-gray-200 text-gray-700 hover:bg-gray-300"
          onClick={() => setShowGuide(true)}
        >
          Hiển thị hướng dẫn
        </Button>
      )}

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

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={acceptedTerms}
                onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                className="mt-1"
              />
              <div>
                <Label
                  htmlFor="terms"
                  className="font-medium text-gray-700"
                >
                  Tôi đã đọc và đồng ý với
                  <a href="/dieu-khoan-su-dung" className="text-blue-600 hover:underline mx-1" target="_blank">
                    Điều khoản sử dụng
                  </a>
                  và
                  <a href="/chinh-sach-bao-mat" className="text-blue-600 hover:underline mx-1" target="_blank">
                    Chính sách bảo mật
                  </a>
                  của dịch vụ thanh lý sản phẩm
                </Label>
                <p className="text-xs text-gray-500 mt-1">
                  Khi đồng ý, bạn cho phép chúng tôi sử dụng thông tin cung cấp để xử lý yêu cầu thanh lý
                  và liên hệ về các dịch vụ liên quan.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={isSubmitting || !acceptedTerms}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
            >
              {isSubmitting ? 'Đang xử lý...' : 'Gửi yêu cầu thanh lý'}
            </Button>
          </div>
        </form>
      </Form>
    </>
  )
}