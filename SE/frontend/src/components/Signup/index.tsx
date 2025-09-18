// pages/signup.tsx
"use client";

import Link from "next/link";
import AuthLayout from "../Layout/AuthLayout";
import AnimatedPage from "../Shared/AnimatedPage";
import { Input } from "../ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "@/lib/axios";
import { toast } from "sonner";
import { useState } from "react";
const registerSchema = z
  .object({
    name: z.string().min(3, { message: "Name must be at least 3 characters." }),
    email: z.string().email({ message: "Invalid email." }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters." }),
    confirmPassword: z.string(),
  })
  .refine(
    (data) => {
      return data.confirmPassword === data.password;
    },
    {
      message: "Confirm password must match with password.",
      path: ["confirmPassword"],
    }
  );

type RegisterForm = z.infer<typeof registerSchema>;

export default function SignUp() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string>();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      // TODO: split code to an auth service
      const res = await api.post("/register", data);

      const { accessToken, refreshToken } = res.data;
      const user = JSON.stringify(res.data.user);

      // Lưu token vào localStorage
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("userInfo", user);

      router.push("/project");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err?.response?.data?.message === "EMAIL_EXISTS") {
        setErrorMessage("Email has been registered");
      } else {
        toast.error("Something went wrong", { position: "top-center" });
      }
    }
  };
  return (// Sign Up Screen
    <AuthLayout>
      <AnimatedPage>
        <h2 className="text-2xl font-semibold mb-2">Sign up</h2>
        <p className="text-sm mb-8">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
          noValidate
        >
          <div>
            <label className="block text-sm mb-1 font-semibold">Name</label>
            <Input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-white"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-red-500 mt-0.5 text-xs">
                *{errors.name.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-1 font-semibold">Email</label>
            <Input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white"
              {...register("email", {
                onChange: (e) => {
                  setErrorMessage("");
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 mt-0.5 text-xs">
                *{errors.email.message}
              </p>
            )}
            {errorMessage && (
              <p className="text-red-500 mt-0.5 text-xs">*{errorMessage}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-1 font-semibold">Password</label>
            <Input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-white"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-0.5">
                *{errors.password.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-1 font-semibold">
              Confirm password
            </label>
            <Input
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-white"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-0.5">
                *{errors.confirmPassword.message}
              </p>
            )}
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            {isSubmitting ? "Signing up..." : "Sign up"}
          </Button>
        </form>
      </AnimatedPage>
    </AuthLayout>
  );
}
