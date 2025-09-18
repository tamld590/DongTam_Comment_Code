"use client";
import { getProjectMetadata } from "@/services/project.service";
import { Metadata } from "@/types/item";
import React, { useCallback, useEffect, useState } from "react";

/**
 * Custom hook để quản lý và lấy thông tin metadata của project
 * @param id - ID của project cần lấy metadata
 * @returns {Object} Đối tượng chứa metadata, trạng thái loading và hàm fetch
 */
const useProjectMetaData = ({ id }: { id: string }) => {
  // State để theo dõi trạng thái loading khi gọi API
  const [loading, setLoading] = useState<boolean>(true);
  // State để lưu trữ thông tin metadata của project
  const [metadata, setMetadata] = useState<Metadata>();
  
  /**
   * Hàm gọi API để lấy metadata của project
   * @param showLoading - Có hiển thị trạng thái loading hay không (mặc định là true)
   */
  const fetch = useCallback(
    async (showLoading = true) => {
      try {
        // Nếu showLoading = true, bật trạng thái loading
        if (showLoading) setLoading(true);
        // Gọi API để lấy metadata dựa trên ID
        const data = await getProjectMetadata(id);
        // Cập nhật state metadata với dữ liệu nhận được
        setMetadata(data);
      } catch (error) {
        // Xử lý lỗi nếu có
        console.error("Lỗi khi lấy thông tin metadata:", error);
      } finally {
        // Tắt trạng thái loading dù có lỗi hay không
        setLoading(false);
      }
    },
    [id] // Chỉ chạy lại khi id thay đổi
  );

  // Effect để tự động gọi hàm fetch khi component được mount
  useEffect(() => {
    fetch();
  }, [fetch]);

  // Trả về các giá trị và hàm cần thiết cho component sử dụng
  return {
    metadata,   // Dữ liệu metadata của project
    loading,    // Trạng thái loading
    fetch,      // Hàm để gọi lại API nếu cần
  };
};

export default useProjectMetaData;
