"use client";
import Link from "next/link";
import AuthLayout from "../Layout/AuthLayout";
import AnimatedPage from "../Shared/AnimatedPage";
import { Input } from "../ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "@/lib/axios";
import { toast } from "sonner";
const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

type LoginForm = z.infer<typeof loginSchema>;// Định nghĩa typeLoginForm

export default function SignIn() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      // TODO: split code to an auth service
      const res = await api.post("/login", data); // gọi API login
      console.log(res.data);
      const { accessToken, refreshToken } = res.data;
      const user = JSON.stringify(res.data.user);

      // Lưu token vào localStorage
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("userInfo", user);// Lưu thông tin user vào localStorage

      // Redirect user
      if (res.data.user.role === "000") {
        router.push("/admin/dashboard");
      } else {
        router.push("/project");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error?.response?.data?.message === "INVALID_PASSWORD") {
        toast.error("Email or password are not valid", {
          position: "top-center",
        });
      } else {
        toast.error("Something went wrong", {
          position: "top-center",
        });
      }
    }
  };

  return (
    <AuthLayout> {/*Sign In Screen*/}
      <AnimatedPage>
        <h2 className="text-2xl font-semibold mb-2">Sign in</h2>
        <p className="text-sm mb-8">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <div>
            <label className="block text-sm mb-1 font-semibold">Email</label>
            <Input
              type="email"
              placeholder="Enter Email"
              className="w-full bg-white"
              {...register("email")}
            />
            {errors.email && (
              <p className=" text-red-500 mt-0.5 text-xs">
                *{errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-1 font-semibold">Password</label>
            <Input
              type="password"
              placeholder="Enter Password"
              className="w-full bg-white"
              {...register("password")}
            />
            {errors.password && (
              <p className=" text-red-500 text-xs mt-0.5">
                *{errors.password.message}
              </p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="mt-4 text-sm text-center">
          <Link href="#" className="text-blue-600 hover:underline">
            Forgot your password?
          </Link>
        </div>
      </AnimatedPage>
    </AuthLayout>
  );
}
