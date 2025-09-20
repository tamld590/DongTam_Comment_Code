"use client";
import React, { useEffect } from "react";
import z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import OCRFileAvatarUpload from "../Shared/OCRFileAvatarUpload";
import { Input } from "../ui/input";
import { Skeleton } from "../ui/skeleton";
import { IUserResponse } from "@/types/user";
import { formatSizeStorage } from "@/utils/utils";

export const accountSchema = z
  .object({
    name: z.string().min(2, {
      message: "Name must be at least 2 characters",
    }),
    password: z.string().min(6, {
      message: "Password must be at least 6 characters",
    }),
    confirmPassword: z.string(),
    email: z.string().email("Invalid email").optional(),
    avatar: z
      .instanceof(File, {
        message: "Avatar must be a file",
      })
      .refine((file) => file instanceof File, {
        message: "Avatar is required",
      })
      .refine((file) => file.size <= 2 * 1024 * 1024, {
        message: "Avatar file size must be less than 2MB",
      })
      .optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type AccountInfoFormData = z.infer<typeof accountSchema>;
// Định nghĩa interface cho props của component FormAccount
interface IProps {
  initData?: IUserResponse;// Dữ liệu ban đầu
  disabled: boolean;//disabled = true thì không thể thay đổi thông tin, disabled = false thì có thể thay đổi thông tin
  loading: boolean;//loading = true thì hiển thị loading, loading = false thì tắt loading
  onSubmit: (value: AccountInfoFormData) => void;//Thực thi lệnh submit sau khi nhấn nút submit
  handleOpenEditMode: () => void;//Mở form edit
  handleCloseEditMode: () => void;//Đóng form edit
}
// Hiển thị form thông tin tài khoản
const FormAccount = ({
  initData,// Dữ liệu ban đầu
  disabled,//disabled = true thì không thể thay đổi thông tin, disabled = false thì có thể thay đổi thông tin
  loading,//loading = true thì hiển thị loading, loading = false thì tắt loading
  onSubmit,//Thực thi lệnh submit sau khi nhấn nút submit
  handleOpenEditMode,//Mở form edit
  handleCloseEditMode,//Đóng form edit
}: IProps) => {
  const form = useForm<AccountInfoFormData>({
    resolver: zodResolver(accountSchema),// Kiểm tra dữ liệu nhập vào
    defaultValues: {
      name: initData?.name,//Tên tài khoản
      email: initData?.email,//Email tài khoản
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (initData) {
      form.reset({
        name: initData?.name,//Tên tài khoản
        email: initData?.email,//Email tài khoản
        password: "",
        confirmPassword: "",
      });
    }
  }, [form, initData]);

  return (
    <div className="h-full w-full">
      <Form {...form}>{/* Hiển thị form thông tin tài khoản */}
        <form onSubmit={form.handleSubmit(onSubmit)/* Thực thi lệnh submit sau khi nhấn nút submit */} className="h-full">
          <div className="grid grid-cols-2 gap-10 w-full h-full">
            <Card className="w-full h-full border-none">{/*Card bên trái hiển thị ảnh đại diện và thông tin tài khoản */}
              {loading ? (
                <div className="flex flex-col gap-2 items-center h-full justify-center">
                  <Skeleton className="bg-gray-100 w-[200px] h-[200px] rounded-full" />
                  <Skeleton className="bg-gray-100 w-[250px] h-8 rounded-full" />
                  <Skeleton className="bg-gray-100 w-[200px] h-6 rounded-full" />
                </div>
              ) : (
                <div className="flex flex-col gap-2 items-center h-full justify-center">
                  <FormField
                    control={form.control}
                    name="avatar"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <OCRFileAvatarUpload
                            preview={initData?.avatar}//Ảnh đại diện (avatar)
                            disabled={disabled}//disabled = true thì không thể thay đổi thông tin, disabled = false thì có thể thay đổi thông tin
                            {...field}//Giá trị của field
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  ></FormField>

                  <p className="text-base font-semibold">{initData?.name}</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {initData?.email}
                  </p>
                </div>
              )}
            </Card>

            <Card className="w-full h-full">{/*Card bên phải hiển thị thông tin của người dùng và form thay đổi thông tin người dùng*/}
              {loading ? (
                <div className="flex flex-col gap-6 px-8 py-4 h-full w-full">
                  <div className="flex flex-col gap-2">
                    <Skeleton className="bg-gray-100 w-[100px] h-5 rounded-lg" />
                    <Skeleton className="bg-gray-100 w-full h-10 rounded-lg" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Skeleton className="bg-gray-100 w-[100px] h-5 rounded-lg" />
                    <Skeleton className="bg-gray-100 w-full h-10 rounded-lg" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Skeleton className="bg-gray-100 w-[100px] h-5 rounded-lg" />
                    <Skeleton className="bg-gray-100 w-full h-10 rounded-lg" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6 px-8 py-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-semibold">
                          Username
                        </FormLabel>
                        <FormControl>
                          <Input
                            disabled={disabled}
                            placeholder="Name"
                            value={field.value}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  ></FormField>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-semibold">Email</FormLabel>
                        <FormControl>
                          <Input
                            disabled={true}
                            placeholder="Email"
                            value={field.value}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  ></FormField>

                  {disabled ? (//khi disabled = true thì hiển thị dung lượng sử dụng
                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-semibold">Storage use</p>
                      <div className="text-sm text-gray-700">
                        Used{" "}
                        <span className="text-2xl text-neutral-950">
                          {formatSizeStorage(initData?.storageUse ?? 0)}
                        </span>{" "}
                        / 2GB
                      </div>
                      <div className="relative w-full h-2 rounded-lg bg-gray-200">
                        <div
                          style={{
                            width: `${Math.min(
                              ((initData?.storageUse ?? 0) /
                                (2 * 1024 * 1024)) *
                                100,
                              100
                            )}%`,
                          }}
                          className="absolute left-0 h-full bg-blue-500 rounded-full"
                        ></div>
                      </div>
                    </div>
                  ) : (//khi disabled = false thì hiển thị 2 trường nhập bao gồm password và confirm password để thay đổi mật khẩu
                    <>
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">
                              Password
                            </FormLabel>
                            <FormControl>
                              <Input
                                disabled={disabled}
                                placeholder="Password"
                                value={field.value}
                                onChange={field.onChange}
                                type="password"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      ></FormField>
                      <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">
                              Confirm password
                            </FormLabel>
                            <FormControl>
                              <Input
                                disabled={disabled}
                                placeholder="Confirm password"
                                value={field.value}
                                onChange={field.onChange}
                                type="password"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      ></FormField>
                    </>
                  )}

                  <div className="w-full items-center flex justify-end gap-2 mt-10">
                    {disabled ? (// Khi disabled = true thì hiển thị nút Edit
                      <Button 
                        onClick={handleOpenEditMode}// Khi nhấn nút Edit thì mở form edit
                        type="button"
                        variant="default"
                        className="bg-blue-700 hover:bg-blue-600"
                      >
                        Edit
                      </Button>
                    ) : (// Khi disabled = false thì hiển thị nút Cancel và Submit
                      <>
                        <Button 
                          onClick={handleCloseEditMode}// Khi nhấn nút Cancel thì đóng form edit
                          type="button"
                          variant="outline"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"// Khi nhấn nút Submit thì thực thi lệnh form.handleSubmit(onSubmit)
                          variant="default"
                          className="bg-blue-700 hover:bg-blue-600"
                        >
                          Submit
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </Card>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default FormAccount;
