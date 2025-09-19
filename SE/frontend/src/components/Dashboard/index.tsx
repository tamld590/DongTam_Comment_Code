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

const Dashboard = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [cardDisplay, setCardDisplay] = useState<"card" | "horizontal">();
  const { projectList, loading, fetch } = useProject(id);

  useEffect(() => {
    const user = localStorage.getItem("userInfo");
    const userObj = user ? JSON.parse(user) : {};
    if (userObj.cardDisplay) {
      setCardDisplay(userObj.cardDisplay);
    } else {
      setCardDisplay("card");
    }
  }, []);

  const handleChangeStyle = (value: "card" | "horizontal") => {
    if (cardDisplay === value) {
      return;
    }
    const user = localStorage.getItem("userInfo");
    const userObj = user ? JSON.parse(user) : {};
    const newUserInfo = { ...userObj, cardDisplay: value };
    localStorage.setItem("userInfo", JSON.stringify(newUserInfo));
    setCardDisplay(value);
  };

  const handleEdit = (id: string) => {
    router.push(`/project/${id}/edit`);
  };
  const handleDelete = async (id: string) => {
    try {
      await deleteProjectById(id);
      fetch();
      toast.success("Project has been deleted");
    } catch {
      toast.error("Something went wrong");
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
              Project ({projectList?.length})
            </div>
          )}

          <div className="flex items-center gap-2">
            <div className="bg-neutral-200 flex gap-1 items-center rounded-lg ">
              <button
                onClick={() => handleChangeStyle("card")}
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
                onClick={() => handleChangeStyle("horizontal")}
                className="p-2 bg-transparent rounded-r-lg border-none hover:bg-neutral-300"
              >
                <Image
                  width={20}
                  height={20}
                  alt="card"
                  className="text-"
                  src={
                    cardDisplay === "horizontal"
                      ? "/icons/horizontal.svg"
                      : "/icons/disable-horizontal.svg"
                  }
                />
              </button>
            </div>
            {!id && (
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
        ) : (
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
