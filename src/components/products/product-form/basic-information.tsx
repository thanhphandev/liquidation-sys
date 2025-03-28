import { Controller, UseFormReturn } from "react-hook-form";
// import { Button } from '@/components/ui/button'
import { IProductInput } from "@/types";
import { CategoryType } from "@/models/category.model";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
// import RichTextEditor from "@/components/editor/RichTextEditor";
import Editor from "@/components/editor/Editor";
import { MultiSelect } from "@/components/ui/multi-select";
import { useEffect } from "react";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { CircleX } from "lucide-react";

interface BasicInformationProps {
  form: UseFormReturn<IProductInput>;
  categories: CategoryType[];
}

const BasicInformation = ({ form, categories }: BasicInformationProps) => {

  // const subcategories = () => {
  //   const category = categories.find(e => e._id === form.watch("category"));
  //
  //   if (!category) return [];
  //   return category.subcategories;
  // }

  // const handleReset = () => {
  //   if (form.getValues("subcategory") !== "") {
  //     form.setValue("subcategory", "");
  //   } else {
  //     form.setValue("category", "");
  //   }
  // }
  const categoryList = categories.map(e => ({
    label: e.name,
    value: e._id
  }))

  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "category" && !value.category) {
        form.setValue("category", []); // Reset giá trị category về mảng rỗng
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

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
      {/*
      <div className="flex flex-row gap-2">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => {
            return (
              <FormItem>
                <FormLabel>Danh mục *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn danh mục">
                      </SelectValue>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category) => {
                      return (
                        <SelectItem key={category._id} value={category._id}>
                          {category.name}
                        </SelectItem>
                      )
                    }
                    )}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            );
          }}
        />
        {
          subcategories().length > 0 &&
          <>
            <FormField
              control={form.control}
              name="subcategory"
              render={({ field }) => {
                return (
                  <FormItem>
                    <FormLabel>Danh mục con</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value ?? ""} value={field.value ?? ""}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn danh mục">
                          </SelectValue>
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {subcategories().map((category) => {
                          return (
                            <SelectItem key={category._id} value={category._id}>
                              {category.name}
                            </SelectItem>
                          )
                        }
                        )}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <div className="h-1/1 pt-[22px]">
              <Button type="button" variant={"outline"} onClick={() => handleReset()}>
                <CircleX size={16} />
              </Button>
            </div>
          </>
        }
      </div>
      */}
      <FormField
        control={form.control}
        name="category"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Danh mục <span className="text-red-500">*</span></FormLabel>
            <FormControl>
              <MultiSelect
                options={categoryList}
                onValueChange={field.onChange}
                defaultValue={field.value}
                variant={"inverted"}
                asChild={true}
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
            <Editor value={field.value} onChange={field.onChange} placeholder="" />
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
