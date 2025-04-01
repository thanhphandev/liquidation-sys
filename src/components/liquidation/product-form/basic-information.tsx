import { UseFormReturn } from "react-hook-form";
import { ILiquidationInfo } from "@/types";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Pencil, XCircle } from "lucide-react";

interface BasicInformationProps {
  form: UseFormReturn<ILiquidationInfo>;
}

const BasicInformation = ({ form }: BasicInformationProps) => {
  const [isDisplayPrice, setIsDisplayPrice] = useState(false);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Thông Tin Cơ Bản</h3>

        <FormField
          control={form.control}
          name="product.name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên sản phẩm  <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Nhập tên sản phẩm"
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
       <FormField
        control={form.control}
        name="product.description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Mô tả</FormLabel>
            <FormControl>
              <Textarea
                {...field}
                placeholder="Mô tả chi tiết về sản phẩm"
                rows={4}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isDisplayPrice ?
        <FormField
          control={form.control}
          name="product.price"
          render={({ field }) => (
            <FormItem className="relative">
              <FormLabel>Giá (VNĐ)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  // onChange={(e) => field.onChange(Number(e.target.value))}
                  min={0}
                  onChange={event => {
                    if (event.target.value === "") {
                      return field.onChange(event.target.value);
                    }
                    return field.onChange(parseInt(event.target.value));
                  }}
                />
              </FormControl>
                <XCircle size={18} className="absolute right-2 bottom-2 cursor-pointer stroke-gray-600" onClick={() => {
                  form.setValue("product.price", 0)
                  setIsDisplayPrice(false)
                }}/>
              <FormMessage />
            </FormItem>
          )}
        />
        :
        <FormItem className="relative">
            <FormLabel>Giá </FormLabel>
            <Input placeholder="Giá thương lượng" disabled={true} />
            <Pencil size={18} className="absolute right-2 bottom-2 cursor-pointer stroke-gray-600" onClick={() => setIsDisplayPrice(true)}/>
        </FormItem>
        }
        <FormField
          control={form.control}
          name="product.quantity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Số lượng <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  min={0}
                  onChange={event => {
                    if (event.target.value === "") {
                      return field.onChange(event.target.value);
                    }
                    return field.onChange(parseInt(event.target.value));
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};

export default BasicInformation;
