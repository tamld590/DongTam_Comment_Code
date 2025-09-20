"use client";
import { getProjectMetadata } from "@/services/project.service";
import { Metadata } from "@/types/item";
import React, { useCallback, useEffect, useState } from "react";
//Hook để lấy metadata(thông tin) của project
const useProjectMetaData = ({ id }: { id: string }) => {
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading
  const [metadata, setMetadata] = useState<Metadata>();//Metadata của project

  const fetch = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) setLoading(true);//Bật loading
        const data = await getProjectMetadata(id);//Service gọi API lấy metadata của project
        setMetadata(data);//Cập nhật metadata
      } catch {
        console.log("Something went wrong");//Hiển thị thông báo lỗi
      } finally {
        setLoading(false);//Tắt loading
      }
    },
    [id]//Mảng phụ thuộc
  );

  useEffect(() => {
    fetch();
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    metadata,//Metadata của project
    loading,//Trạng thái loading
    fetch,//Hàm fetch dữ liệu
  };
};

export default useProjectMetaData;
