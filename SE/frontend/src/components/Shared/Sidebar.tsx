"use client";
import useSidebar from "@/hooks/useSidebar";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

export default function Sidebar({
  role,
  loading,
}: {
  role: string;
  loading: boolean;
}) {
  const { sidebarItems } = useSidebar({ role: role });
  const router = useRouter();
  const pathname = usePathname();
  const [name, setName] = useState<string>();

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      const userName = JSON.parse(userInfo).name;
      setName(userName);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <aside className="w-64 bg-white text-white p-4 space-y-4 h-screen relative">
      {/* Logo */}
      <div className="text-xl font-bold mb-6">
        <Link href={"/"} className="flex gap-2 items-center">
          <Image
            width={36}
            height={36}
            alt="icon"
            src={"/icons/icon-blue.svg"}
          />
          <div className="text-blue-700">REDI-MIT</div>
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col space-y-2">
          {Array.from({ length: 3 }).map((i, idx) => (
            <Skeleton key={idx} className="w-full h-8 rounded-xl bg-neutral-100" />
          ))}
        </div>
      ) : (
        <nav className="space-y-2">
          {sidebarItems?.map((item, idx) => {
            const isActive = pathname.includes(item.url);

            return (
              <Link
                key={idx}
                href={item.url || "#"}
                className={cn(
                  "block px-3 py-2 rounded transition text-neutral-500",
                  isActive && "bg-blue-50 font-semibold text-blue-700"
                )}
              >
                <div className="flex items-center gap-2">
                  {isActive ? item.iconActive : item.icon}
                  <span>{item.title}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      )}
     {/* Phần avatar bên dưới thanh sidebar*/}
      <div className="h-[1px] w-[190px] bg-gray-200 absolute bottom-14"></div>
      {/* Account */}
      {loading ? (
        <div className="flex gap-2 absolute bottom-4 items-center">
          <Skeleton className="w-10 h-10 rounded-full bg-neutral-100" />
          <Skeleton className="w-[150px] h-6 rounded-lg bg-neutral-100" />
        </div>
      ) : (
        <Popover>
          <PopoverTrigger asChild>
            <div className="absolute px-3 py-2 w-[190px] bottom-4 cursor-pointer hover:bg-blue-50 transition rounded flex gap-2 items-center">
              <Image
                height={32}
                width={32}
                src={"/images/avatar.jpg"}
                alt="avatar"
                className="rounded-full"
              />
              <div className="text-blue-500 text-xs truncate font-medium">
                {name}
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent
            side="right"
            className="p-0 w-fit hover:border hover:border-blue-500 transition"
            align="start"
          >
            <div
              onClick={handleLogout}
              className="p-2 flex gap-1  cursor-pointer items-center"
            >
              <Image
                width={16}
                height={16}
                alt="icon-logout"
                src={"/icons/exit.svg"}
              />
              Log out
            </div>
          </PopoverContent>
        </Popover>
      )}
    </aside>
  );
}
