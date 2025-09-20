import OCRContainer from "@/components/Shared/OCRContainer";
import Link from "next/link";
import Image from "next/image";
import ProjectForm from "../ProjectForm";

export default function CreateProjectPage() {
  return (
    <OCRContainer>
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 text-xl font-medium text-neutral-950 items-center mb-4">
          <Link href={"/project"}>
            <Image
              alt="back-icon"
              width={24}
              height={24}
              src={"/icons/back.svg"}
            />
          </Link>{/*Icon quay lại trang project*/}
          Create Project{/*Hiển thị label create project*/}
        </div>
        <ProjectForm />{/*Hiển thị form create project với chức năng tạo mới*/}
      </div>
    </OCRContainer>
  );
}
