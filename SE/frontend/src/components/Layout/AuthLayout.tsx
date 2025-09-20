// components/AuthLayout.tsx
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { Toaster } from "../ui/sonner";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (//Trang toàn diện form đăng ký, đăng nhập screen
    <div className="min-h-screen flex">
      {/* Left Panel: dynamic content (form) */}
      <div className="w-full relative md:static md:w-1/2 flex flex-col justify-center items-center bg-gray-100 p-8">
        {/* Logo */}
        <div className="text-2xl absolute top-8 left-8 font-bold text-blue-700 mb-6">
          <Link href={"/"} className="flex gap-2 items-center">
            <Image
              width={36}
              height={36}
              alt="icon"
              src={"/icons/icon-blue.svg"}//Logo bên trái màn hình
            />
            <div className="text-2xl font-bold">REDI-MIT</div>
          </Link>
        </div>

        {/* Form Content */}
        <div className="w-full max-w-sm mt-2">{children}</div>
      </div>

      {/* Right Panel: shared image (hình ảnh bên phải đơn đăng nhập, đăng ký) */}
      <div className="hidden md:block md:w-1/2 relative bg-blue-900">
        <Image
          fill
          src="/images/login.jpg"
          alt="Sign in visual"
          className="object-cover w-full h-full"
        />
      </div>
      <Toaster //Nơi phát ra thông báo (toast)
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          unstyled: true,
          className:
            "bg-white text-sm p-4 rounded-lg shadow-xl flex items-center gap-4",
          classNames: {
            error: "text-red-400 bg-white",
            success: "text-green-400 bg-white",
            warning: "text-yellow-400 bg-white",
            info: "text-blue-400",
            description: "text-xs text-neutral-500",
          },
        }}
      />
    </div>
  );
}
