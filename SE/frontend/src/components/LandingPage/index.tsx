// pages/index.tsx
"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

export default function Home() {
  const [name, setName] = useState<string>();
  const [role, setRole] = useState<string>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetch = () => {
      setLoading(true);
      const accessToken = localStorage.getItem("accessToken");
      const userInfo = localStorage.getItem("userInfo");
      if (userInfo && accessToken) {
        const userName = JSON.parse(userInfo).name;
        const role = JSON.parse(userInfo).role;
        setRole(role);
        setName(userName);
      }
    };

    setTimeout(() => {
      fetch();
      setLoading(false);
    }, 1000);
  }, [name]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-[#1b263b] text-white">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6">
        <Link href={"/"} className="flex gap-2 items-center">
          <Image width={36} height={36} alt="icon" src={"/icons/icon.svg"} />
          <div className="text-2xl font-bold">REDI-MIT</div>
        </Link>{/*Logo REDI-MIT*/}
        {loading ? (
          <div className="gap-2 flex items-center">
            <Skeleton className="bg-neutral-50 rounded-full w-10 h-10" />{/*Skeleton tạo hiệu ứng loading*/}
            <Skeleton className="bg-neutral-50 rounded-xl w-[100px] h-[20px]" />{/*Skeleton tạo hiệu ứng loading*/}
          </div>
        ) : name !== undefined ? (//Hiển thị tên và avatar của người dùng khi đã đăng nhập
          <Popover>
            <PopoverTrigger asChild>{/*Popover tạo hiệu ứng dropdown (tên và avatar của người dùng)*/}
              <div className="flex gap-2 items-center cursor-pointer">
                <Image
                  height={32}
                  width={32}
                  src={"/images/avatar.jpg"}
                  alt="avatar"
                  className="rounded-full"
                />{/*Avatar người dùng*/}
                <div className="text-white text-xs truncate font-medium">
                  {name}
                </div>
              </div>
            </PopoverTrigger>

            <PopoverContent
              side="bottom"
              className="p-0 w-fit mt-2 transition"
              align="end"
            >
              <div className="flex flex-col gap-1 w-full">
                <Link /*Link đến trang dashboard hoặc project (cả cái nút Dashboard)*/
                  href={role === "000" ? "/admin/dashboard" : "/project"}
                  className="p-2 flex gap-1 hover:bg-neutral-100 transition rounded-lg cursor-pointer items-center"
                >
                  <Image
                    width={16}
                    height={16}
                    alt="icon-dashboard"
                    src={"/icons/dashboard.svg"}
                  />
                  Dashboard
                </Link>
                <div
                  onClick={handleLogout}/*Thực thi lệnh đăng xuất (cả cái nút Log out)*/
                  className="p-2 flex gap-1 hover:bg-neutral-100 transition rounded-lg cursor-pointer items-center"
                >
                  <Image
                    width={16}
                    height={16}
                    alt="icon-logout"
                    src={"/icons/exit.svg"}
                  />
                  Log out
                </div>
              </div>
            </PopoverContent>
          </Popover>
        ) : (//Hiển thị nút login và register khi chưa đăng nhập(người mới dùng)
          <div className="flex items-center gap-6">
            <Link href="/login">{/*Link đến trang login*/}
              <Button className="text-white bg-transparent rounded-lg px-4 py-2 hover:border-white hover:bg-transparent hover:border cursor-pointer">{/*Nút login*/}
                Log in
              </Button>
            </Link>

            <Link href="/signup">{/*Link đến trang register*/}
              <Button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer">{/*Nút register*/}
                Register
              </Button>
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-4 mt-20">
        <h1 className="text-4xl sm:text-5xl font-bold max-w-3xl leading-tight">
          Transform documents into <br />
          <span className="text-blue-400">useful data with AI-based IDP</span>
        </h1>
        <p className="text-lg text-gray-300 mt-6 max-w-2xl">
          REDI-MIT helps make inefficient manual entry a thing of the past—and
          reliable data insights a thing of the present.
        </p>
      </section>
    </main>
  );
}
