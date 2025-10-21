import { useEffect } from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { IProductInput } from "@/types";
import { CategoryType } from "@/models/category.model";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Editor from "@/components/editor/Editor";
import { MultiSelect } from "@/components/ui/multi-select";
import { generateSlug } from "@/lib/utils";

interface BasicInformationProps {
  form: UseFormReturn<IProductInput>;
  categories: CategoryType[];
}

const BasicInformation = ({ form, categories }: BasicInformationProps) => {
  const categoryList = categories.map((e) => ({
    label: e.name,
    value: e._id,
  }));

  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "name" && !form.getFieldState("slug").isDirty) {
        const slug = generateSlug(value.name || "");
        form.setValue("slug", slug || "");
      }

      if (name === "category" && !value.category) {
        form.setValue("category", []);
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const getProductData = () => form.getValues();

  const renderNumberInput = (name: keyof IProductInput, label: string, required = false) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {label}
            {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <Input
              type="number"
              min={0}
              value={typeof field.value === "boolean" ? "" : field.value ?? ""}
              onChange={(e) => {
                const value = e.target.value;
                field.onChange(value === "" ? "" : parseInt(value));
              }}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Thông Tin Cơ Bản</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Tên sản phẩm <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input {...field} placeholder="Nhập tên sản phẩm" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Slug</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Nhập slug hoặc để trống để tạo tự động" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="category"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Danh mục <span className="text-red-500">*</span>
            </FormLabel>
            <FormControl>
              <MultiSelect
                key={JSON.stringify(field.value ?? [])}
                options={categoryList}
                onValueChange={field.onChange}
                defaultValue={field.value}
                variant="inverted"
                asChild
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <Controller
        name="description"
        control={form.control}
        render={({ field }) => (
          <>
            <FormLabel>Mô tả sản phẩm</FormLabel>
            <Editor
              value={field.value}
              onChange={field.onChange}
              placeholder=""
              productData={getProductData()}
            />
          </>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {renderNumberInput("price", "Giá (VNĐ)", true)}
        {renderNumberInput("original_price", "Giá Gốc")}
        {renderNumberInput("quantity", "Số lượng", true)}
      </div>
    </div>
  );
};

export default BasicInformation;
