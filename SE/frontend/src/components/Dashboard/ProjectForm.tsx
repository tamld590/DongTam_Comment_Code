"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { toast } from "sonner";
import { formatCurrentDateTime } from "@/utils/utils";
import { useEffect } from "react";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";

const projectSchema = z.object({
  name: z
    .string()
    .min(6, { message: "Project name must contain at least 6 characters." }),
  description: z.string().optional(),
});

type ProjectFormType = z.infer<typeof projectSchema>;
// Định nghĩa ProjectForm component cho Create Project Screen
export default function ProjectForm({ id }: { id?: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormType>({
    resolver: zodResolver(projectSchema),
  });

  // Fetch data nếu có id (edit mode)
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await api.get(`/project/${id}`);//Gọi API lấy project theo id
        const data = res.data;
        console.log(data);
        reset({
          name: data.name,
          description: data.description,
        });
      } catch (err) {
        console.error("Failed to fetch project", err);
      }
    };

    if (id) {
      fetchProject();
    }
  }, [id, reset]);

  const onSubmit = async (data: ProjectFormType) => {
    try {
      if (id !== undefined) {
        // Update mode
        await api.put(`/project/${id}`, data);//Gọi API cập nhật project theo id
        toast.success("Project has been updated", {
          description: formatCurrentDateTime(),
        });
      } else {
        // Create mode
        await api.post("/project", data);//Gọi API tạo project
        toast.success("Project has been created", {
          description: formatCurrentDateTime(),
        });
      }
      router.push("/project");
    } catch (error) {
      console.error(error);
    }
  };

  return (//trang tạo project hoặc chỉnh sửa project (Phần form của Create Project Screen)
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label className="block text-sm mb-2 font-semibold">
          Project name: <span className="text-red-500">*</span>
        </label>
        <Input
          type="text"
          placeholder="Enter project name"
          className="w-1/2 bg-white"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-0.5">*{errors.name.message}</p>
        )}
      </div>
      <div className="mt-6">
        <label className="block text-sm mb-2 font-semibold">Description:</label>
        <Textarea
          placeholder="Enter project description"
          className="w-1/2 bg-white min-h-[200px]"
          {...register("description")}
        />
      </div>

      <div className="flex items-center gap-2 mt-6 w-1/2 justify-end">
        <Button
          type="button"
          variant="secondary"
          className="border border-blue-500 bg-transparent hover:bg-blue-500 hover:text-white"
          onClick={() => router.push("/project")}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 hover:bg-blue-600 transition"
        >
          {isSubmitting ? "Submitting..." : id ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}
