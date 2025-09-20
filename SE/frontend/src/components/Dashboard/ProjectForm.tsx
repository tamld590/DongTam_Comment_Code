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
//Validate dữ liệu form
const projectSchema = z.object({
  name: z
    .string()
    .min(6, { message: "Project name must contain at least 6 characters." }),//Validate tên project (kiểm tra độ dài ký tự của tên)
  description: z.string().optional(),//Mô tả project
});

type ProjectFormType = z.infer<typeof projectSchema>;//Kiểu dữ liệu dự án form

export default function ProjectForm({ id }: { id?: string }) {
  const router = useRouter();//Định nghĩa router
  const {
    register,//Đăng ký form
    handleSubmit,//Thực thi sau khi submit form
    reset,//Reset form
    formState: { errors, isSubmitting },//Trạng thái form
  } = useForm<ProjectFormType>({
    resolver: zodResolver(projectSchema),//Validate dữ liệu form
  });

  // Fetch data nếu có id (edit mode)(tức là thay đổi id thì thông tin của project thay đổi theo cho trùng khớp với thông tin chứa trong id đó)
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await api.get(`/project/${id}`);//Gọi API lấy project
        const data = res.data;//Dữ liệu project
        console.log(data);//In dữ liệu project
        reset({
          name: data.name,//Tên project của id
          description: data.description,//Mô tả project của id
        });//Cập nhật giá trị mặc định của các trường trong form
      } catch (err) {
        console.error("Failed to fetch project", err);//In lỗi
      }
    };

    if (id) {
      fetchProject();//thực thi lệnh thay đổi id của project
    }
  }, [id, reset]);//Khi có thay đổi id hoặc reset thì gọi lại useEffect

  //Thực thi sau khi submit form
  const onSubmit = async (data: ProjectFormType) => {
    try {
      if (id !== undefined) {
        //Update mode
        await api.put(`/project/${id}`, data);//Gọi API cập nhật project
        toast.success("Project has been updated", {
          description: formatCurrentDateTime(),//Thời gian cập nhật project
        });
      } else {
        //Create mode
        await api.post("/project", data);//Gọi API tạo project
        toast.success("Project has been created", {
          description: formatCurrentDateTime(),//Thời gian tạo project
        });
      }
      router.push("/project");//Chuyển đến trang project
    } catch (error) {
      console.error(error);//In lỗi
    }
  };

  return (//Form tạo hoặc cập nhật project)
    <form onSubmit={handleSubmit(onSubmit)/*Thực thi sau khi submit form*/} noValidate>
      <div>
        <label className="block text-sm mb-2 font-semibold">
          Project name: <span className="text-red-500">*</span>
        </label>
        <Input //Trường nhập tên project
          type="text"
          placeholder="Enter project name"
          className="w-1/2 bg-white"
          {...register("name")}//Tên project người dùng muốn nhập
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-0.5">*{errors.name.message}</p>
        )}
      </div>
      <div className="mt-6">
        <label className="block text-sm mb-2 font-semibold">Description:</label>
        <Textarea //Trường nhập mô tả project
          placeholder="Enter project description"
          className="w-1/2 bg-white min-h-[200px]"
          {...register("description")}//Mô tả project người dùng muốn nhập
        />
      </div>

      <div className="flex items-center gap-2 mt-6 w-1/2 justify-end">
        <Button
          type="button"
          variant="secondary"
          className="border border-blue-500 bg-transparent hover:bg-blue-500 hover:text-white"
          onClick={() => router.push("/project")}//Về lại trang project
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}//Nút submit bị disabled khi đang submit
          className="bg-blue-500 hover:bg-blue-600 transition"
        >
          {isSubmitting ? "Submitting..." : id ? "Update" : "Submit"}{/*Nút submit bị disabled khi đang submit*/}
        </Button>
      </div>
    </form>
  );
}
