import { Controller, UseFormReturn } from "react-hook-form";
import { IProductInput } from "@/types";
import { CategoryType } from "@/models/category.model";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Editor from "@/components/editor/Editor";
import { MultiSelect } from "@/components/ui/multi-select";
import { useEffect } from "react";

interface BasicInformationProps {
  form: UseFormReturn<IProductInput>;
  categories: CategoryType[];
}

const BasicInformation = ({ form, categories }: BasicInformationProps) => {

  const categoryList = categories.map(e => ({
    label: e.name,
    value: e._id
  }))

  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "category" && !value.category) {
        form.setValue("category", []);
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const getProductData = () => {
    const values = form.getValues();
    return values as IProductInput;
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Thông Tin Cơ Bản</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên sản phẩm  <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Nhập tên sản phẩm"
                />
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
                <Input
                  {...field}
                  placeholder="Nhập slug hoặc để trống để tạo tự động"
                />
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
            <FormLabel>Danh mục <span className="text-red-500">*</span></FormLabel>
            <FormControl>
              <MultiSelect
                key={JSON.stringify(field.value ?? [])} // Force re-render on reset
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
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Giá (VNĐ) <span className="text-red-500">*</span></FormLabel>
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
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="original_price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Giá Gốc</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  value={field.value ?? 0}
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
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="quantity"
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
