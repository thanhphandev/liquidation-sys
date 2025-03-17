import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Form } from "../ui/form";
import { UserInputSchema } from "@/lib/validator";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { IUserInput } from "@/types";

export default function UserForm({ role }: { role: string}) {

    const form = useForm<IUserInput>({
        resolver: zodResolver(UserInputSchema),
        defaultValues: {
            name: "",
            email: "",
            role: role,
        }
    });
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
)

}
