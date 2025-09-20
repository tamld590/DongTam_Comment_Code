"use client";

import { getProjectById } from "@/services/project.service";
import { IProject } from "@/types/project";
import { useCallback, useEffect, useState } from "react";
//Hook để lấy danh sách project
const useProject = (id?: string) => {
  const [projectList, setProjectList] = useState<IProject[]>([]);//Danh sách project
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading

  const fetch = useCallback(async () => {
    try {
      setLoading(true);//Bật loading
      const response = await getProjectById(id);//Service gọi API lấy danh sách project
      setProjectList(response);//Cập nhật danh sách dự án (project)
    } catch {
      console.log("Something went wrong");//Hiển thị thông báo lỗi
    } finally {
      setLoading(false);//Tắt loading
    }
  }, []);//Mảng phụ thuộc 

  useEffect(() => {
    fetch();
  }, [fetch]);//Mảng phụ thuộc chứa fetch
  return {
    projectList,//Danh sách project
    fetch,//Hàm fetch dữ liệu
    loading,//Trạng thái loading
  };
};

export default useProject;
