/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { getResultByItemId } from "@/services/item.service";
import { IResultResponse } from "@/types/result";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
//Hook tùy chỉnh để quản lý và lấy dữ liệu item detail
const useItemDetail = ({ id, page }: { id?: string; page: number }) => {
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading
  const [isPageEdited, setIsPageEdited] = useState<boolean>(true);//Trạng thái thay đổi trong page
  const [resultList, setResultList] = useState<IResultResponse[]>([]);//Danh sách result
  const [resultTable, setResultTable] = useState<IResultResponse>();//Dữ liệu table
  //Kiểm tra xem có thay đổi trong page hay không
  const checkPageEdited = (resultList: IResultResponse[]): boolean => {
    return resultList.some((result) => result.isEdit === true);//Kiểm tra xem có thay đổi trong page hay không
  };
  //Encode key để tránh lỗi khi có dấu chấm trong key
  const encodeKey = (key: string) =>
    encodeURIComponent(key).replace(/\./g, "%2E");//Encode key để tránh lỗi khi có dấu chấm trong key
  //Chuyển đổi dữ liệu từ API thành dạng cần thiết
  const mapTableKeys = (rows: Record<string, any>[]) => {
    return rows.map((row) => {
      const newRow: Record<string, any> = {};
      Object.entries(row).forEach(([key, value]) => {
        newRow[encodeKey(key.trim())] = value;
      });
      return newRow;
    });
  };
  //Lấy dữ liệu từ API
  const fetch = useCallback(async () => {
    try {
      setLoading(true);//Bắt đầu loading
      const response = await getResultByItemId(id, page);//Lấy dữ liệu từ API

      const isEdited = checkPageEdited(response);
      setIsPageEdited(isEdited);//Cập nhật trạng thái thay đổi trong page

      //Chuyển đổi dữ liệu từ API thành dạng cần thiết (Normalize List)
      const normalizedList = response.map((result) => {
        const name = result.isEdit ? result.editedName : result.name;//Tạo tên cho result
        const value = result.isEdit ? result.editedValue : result.value;//Tạo giá trị cho result

        // Nếu là TABLE thì encode key
        const finalValue =
          result.fieldType === "TABLE" && Array.isArray(value)
            ? mapTableKeys(value)//Chuyển đổi dữ liệu từ API thành dạng cần thiết
            : value;//Nếu là TABLE thì chuyển đổi dữ liệu từ API thành dạng cần thiết

        return {
          ...result,
          name,
          value: finalValue,
        };//Trả về dữ liệu cần thiết
      });

      setResultList(normalizedList);//Cập nhật danh sách result

      // Lấy riêng table
      const tableResult = normalizedList.find(
        (item) => item.fieldType === "TABLE"
      );
      setResultTable(tableResult);//Cập nhật dữ liệu table
    } catch {
      toast.error("Error when uploading file(s)");//In ra lỗi lên console
    } finally {
      setLoading(false);//Tắt loading
    }
  }, [id, page]);

  useEffect(() => {
    fetch();//Gọi hàm fetch
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    loading,//Trạng thái loading
    isPageEdited,//Trạng thái thay đổi trong page
    resultTable,//Dữ liệu table
    resultList,//Danh sách result
    fetch,//Hàm fetch
  };
};

export default useItemDetail;
