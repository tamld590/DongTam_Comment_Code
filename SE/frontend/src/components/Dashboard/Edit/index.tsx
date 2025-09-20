"use client"
import OCRContainer from "@/components/Shared/OCRContainer";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import ProjectForm from "../ProjectForm";
//Hiển thị form edit project
export default function EditProjectPage() {
  const params = useParams();//Lấy thông tin project
  const id = params.slug as string;//Lấy id project
  console.log(id);//In id project

  return (
    <OCRContainer>
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 text-xl font-medium text-neutral-950 items-center mb-4">
          <Link href={"/project"}>
            <Image alt="back-icon" width={24} height={24} src={"/icons/back.svg"} />
          </Link>{/*Icon quay lại trang project*/}
          Edit Project{/*Hiển thị label edit project*/}
        </div>
        <ProjectForm id={id} />{/*Hiển thị form create project nhưng với chức năng chỉnh sửa*/}
      </div>
    </OCRContainer>
  );
}
