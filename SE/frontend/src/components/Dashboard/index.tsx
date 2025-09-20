"use client";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import Link from "next/link";
import OCRContainer from "../Shared/OCRContainer";
import OCRProjectItem from "../Shared/OCRProjectItem";
import useProject from "@/hooks/useProject";
import { Skeleton } from "../ui/skeleton";
import { deleteProjectById } from "@/services/project.service";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
//Hiển thị dashboard
const Dashboard = () => {
  const router = useRouter();//Định nghĩa router
  const params = useParams();//Lấy thông tin project
  const id = params.id as string;//Lấy id project
  const [cardDisplay, setCardDisplay] = useState<"card" | "horizontal">();//Hiển thị style card
  const { projectList, loading, fetch } = useProject(id);

  useEffect(() => {
    const user = localStorage.getItem("userInfo");//Lấy thông tin user
    const userObj = user ? JSON.parse(user) : {};//Lấy object user
    if (userObj.cardDisplay) {
      setCardDisplay(userObj.cardDisplay);//Hiển thị style card
    } else {
      setCardDisplay("card");//Hiển thị style card
    }
  }, []);

  const handleChangeStyle = (value: "card" | "horizontal") => {//Thay đổi style card
    if (cardDisplay === value) {
      return;
    }
    const user = localStorage.getItem("userInfo");//Lấy thông tin user
    const userObj = user ? JSON.parse(user) : {};//Lấy object user
    const newUserInfo = { ...userObj, cardDisplay: value };//Lấy thông tin người dùng mới
    localStorage.setItem("userInfo", JSON.stringify(newUserInfo));//Lưu thông tin người dùng mới
    setCardDisplay(value);//Hiển thị style card
  };

  const handleEdit = (id: string) => {//Chuyển đến trang edit project
    router.push(`/project/${id}/edit`);//Endpoint edit project
  };
  const handleDelete = async (id: string) => {//Xóa project
    try {
      await deleteProjectById(id);//Gọi API xóa project
      fetch();
      toast.success("Project has been deleted");//Thông báo xóa project thành công
    } catch {
      toast.error("Something went wrong");//Thông báo xóa project thất bại
    }
  };
  return (
    <OCRContainer>
      <div className="flex flex-col items-center">
        <div className="w-full flex items-center justify-between">
          {loading ? (
            cardDisplay === "card" ? (
              <Skeleton className="w-[150px] h-10 bg-neutral-50" />
            ) : (
              <Skeleton className="w-full h-4 bg-neutral-50" />
            )
          ) : (
            <div className="text-xl text-neutral-950 font-bold">
              Project ({projectList?.length}){/* Hiển thị số lượng project hiện có*/}
            </div>
          )}

          <div className="flex items-center gap-2"> {/* Hiển thị 2 nút style (card và horizontal)*/}
            <div className="bg-neutral-200 flex gap-1 items-center rounded-lg ">
              <button
                onClick={() => handleChangeStyle("card")}/* Thay đổi style card (thẻ)*/
                className="p-2 bg-transparent rounded-l-lg border-none outline-none hover:bg-neutral-300"
              >
                <Image
                  width={20}
                  height={20}
                  alt="card"
                  src={
                    cardDisplay === "card"
                      ? "/icons/card.svg"
                      : "/icons/disable-card.svg"
                  }
                />
              </button>
              <div className="w-[1px] h-4 bg-neutral-400"></div>
              <button
                onClick={() => handleChangeStyle("horizontal")}/* Thay đổi style horizontal (que ngang) */
                className="p-2 bg-transparent rounded-r-lg border-none hover:bg-neutral-300"
              >
                <Image
                  width={20}
                  height={20}
                  alt="card"
                  className="text-neutral-950"
                  src={
                    cardDisplay === "horizontal"
                      ? "/icons/horizontal.svg"
                      : "/icons/disable-horizontal.svg"
                  }
                />
              </button>
            </div>
            {!id && (//Nút create project bên phải trên màn hình (tránh lộn với edit khi có id)
              <Button className="bg-blue-500 hover:bg-blue-600 transition cursor-pointer">
                <Link href={"/project/create"}>Create project</Link>
              </Button>
            )}
          </div>
        </div>
        {loading ? (
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-4 mt-6 w-full">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton
                key={index}
                className="bg-neutral-50 w-[270px] h-[136px]"
              />
            ))}
          </div>
        ) : (//Hiển thị toàn bộ project sau khi tạo ra, trước khi xóa
          <div
            className={cn(
              "grid lg:grid-cols-4 md:grid-cols-2 gap-4 mt-6 w-full",
              cardDisplay === "horizontal" && "flex flex-col"
            )}
          >
            {projectList?.map((item) => (
              <OCRProjectItem
                key={item._id}
                isView={id !== undefined}
                item={item}
                isAlignVertical={cardDisplay !== "card"}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </div>
        )}
      </div>
    </OCRContainer>
  );
};

export default Dashboard;
