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

interface IProps {
  initData?: IUserResponse;
  disabled: boolean;
  loading: boolean;
  onSubmit: (value: AccountInfoFormData) => void;
  handleOpenEditMode: () => void;
  handleCloseEditMode: () => void;
}

const FormAccount = ({
  initData,
  disabled,
  loading,
  onSubmit,
  handleOpenEditMode,
  handleCloseEditMode,
}: IProps) => {
  const form = useForm<AccountInfoFormData>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: initData?.name,
      email: initData?.email,
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (initData) {
      form.reset({
        name: initData?.name,
        email: initData?.email,
        password: "",
        confirmPassword: "",
      });
    }
  }, [form, initData]);

  return (//Account Form (Profile Management Screen)
    <div className="h-full w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="h-full">
          <div className="grid grid-cols-2 gap-10 w-full h-full">
            <Card className="w-full h-full border-none">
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
                            preview={initData?.avatar}
                            disabled={disabled}
                            {...field}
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

            <Card className="w-full h-full">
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

                  {disabled ? (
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
                  ) : (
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
                    {disabled ? (
                      <Button
                        onClick={handleOpenEditMode}
                        type="button"
                        variant="default"
                        className="bg-blue-700 hover:bg-blue-600"
                      >
                        Edit
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={handleCloseEditMode}
                          type="button"
                          variant="outline"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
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
