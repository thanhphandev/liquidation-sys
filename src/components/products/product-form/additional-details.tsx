import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { IProductInput } from "@/types";
import { Trash2 } from "lucide-react";

// UI Components
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

interface AdditionalDetailsProps {
  form: UseFormReturn<IProductInput>;
}

const AdditionalDetails = ({ form }: AdditionalDetailsProps) => {
  const [defectInput, setDefectInput] = useState("");

  // Handle adding defects
  const addDefect = () => {
    if (defectInput.trim()) {
      const currentDefects = form.getValues("defects") || [];
      form.setValue("defects", [...currentDefects, defectInput.trim()]);
      setDefectInput("");
    }
  };

  // Handle removing defects
  const removeDefect = (index: number) => {
    const currentDefects = [...form.getValues("defects")];
    currentDefects.splice(index, 1);
    form.setValue("defects", currentDefects);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Thông Tin Bổ Sung</h3>

      <FormField
        control={form.control}
        name="priority"
        render={({ field }) => (
          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
            <div className="space-y-0.5">
              <FormLabel>Sản phẩm ưu tiên</FormLabel>
              <FormDescription>
                Sản phẩm sẽ được hiển thị ở vị trí nổi bật
              </FormDescription>
            </div>
            <FormControl>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="dimensions"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Kích thước (Dài x Rộng x Cao)</FormLabel>
            <FormControl>
              <Input
                {...field}
                placeholder="VD: 10cm x 5cm x 2cm"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="space-y-2">
        <FormLabel>Lỗi/Khuyết điểm (nếu có)</FormLabel>
        <div className="flex">
          <Input
            type="text"
            value={defectInput}
            onChange={(e) => setDefectInput(e.target.value)}
            placeholder="Thêm lỗi/khuyết điểm"
            className="rounded-r-none"
          />
          <Button
            type="button"
            onClick={addDefect}
            variant="default"
            className="rounded-l-none"
          >
            Thêm
          </Button>
        </div>

        {form.watch("defects").length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {form.watch("defects").map((defect, index) => (
              <div key={index} className="inline-flex items-center bg-slate-100 px-2 py-1 rounded-md">
                <span className="text-sm text-slate-700">{defect}</span>
                <button
                  type="button"
                  onClick={() => removeDefect(index)}
                  className="ml-1 text-slate-500 hover:text-red-500"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <FormField
        control={form.control}
        name="notes"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Ghi chú nội bộ</FormLabel>
            <FormControl>
              <Textarea
                {...field}
                placeholder="Ghi chú này chỉ hiển thị với nhân viên nội bộ"
                rows={3}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FormField
          control={form.control}
          name="color"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Màu sắc</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  {...field}
                  value={ field.value ?? ""}
                  placeholder="Màu sắc của sản phẩm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="origin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nguồn gốc</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  {...field}
                  value={ field.value ?? ""}
                  placeholder="Nguồn gốc của sản phẩm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="material"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Chất liệu</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  {...field}
                  value={ field.value ?? ""}
                  placeholder="VD: gỗ, inox"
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

export default AdditionalDetails;
