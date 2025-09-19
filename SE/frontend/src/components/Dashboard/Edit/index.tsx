"use client"
import OCRContainer from "@/components/Shared/OCRContainer";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import ProjectForm from "../ProjectForm";

export default function EditProjectPage() {
  const params = useParams();
  const id = params.slug as string;
  console.log(id);

  return (
    <OCRContainer>
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 text-xl font-medium text-neutral-950 items-center mb-4">
          <Link href={"/project"}>
            <Image alt="back-icon" width={24} height={24} src={"/icons/back.svg"} />
          </Link>
          Edit Project
        </div>
        <ProjectForm id={id} />
      </div>
    </OCRContainer>
  );
}
