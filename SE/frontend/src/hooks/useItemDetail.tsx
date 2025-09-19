/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { getResultByItemId } from "@/services/item.service";
import { IResultResponse } from "@/types/result";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const useItemDetail = ({ id, page }: { id?: string; page: number }) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [isPageEdited, setIsPageEdited] = useState<boolean>(true);
  const [resultList, setResultList] = useState<IResultResponse[]>([]);
  const [resultTable, setResultTable] = useState<IResultResponse>();

  const checkPageEdited = (resultList: IResultResponse[]): boolean => {
    return resultList.some((result) => result.isEdit === true);
  };

  const encodeKey = (key: string) =>
    encodeURIComponent(key).replace(/\./g, "%2E");
  const mapTableKeys = (rows: Record<string, any>[]) => {
    return rows.map((row) => {
      const newRow: Record<string, any> = {};
      Object.entries(row).forEach(([key, value]) => {
        newRow[encodeKey(key.trim())] = value;
      });
      return newRow;
    });
  };
  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getResultByItemId(id, page);

      const isEdited = checkPageEdited(response);
      setIsPageEdited(isEdited);

      // Normalize list
      const normalizedList = response.map((result) => {
        const name = result.isEdit ? result.editedName : result.name;
        const value = result.isEdit ? result.editedValue : result.value;

        // Nếu là TABLE thì encode key
        const finalValue =
          result.fieldType === "TABLE" && Array.isArray(value)
            ? mapTableKeys(value)
            : value;

        return {
          ...result,
          name,
          value: finalValue,
        };
      });

      setResultList(normalizedList);

      // Lấy riêng table
      const tableResult = normalizedList.find(
        (item) => item.fieldType === "TABLE"
      );
      setResultTable(tableResult);
    } catch {
      toast.error("Error when uploading file(s)");
    } finally {
      setLoading(false);
    }
  }, [id, page]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    loading,
    isPageEdited,
    resultTable,
    resultList,
    fetch,
  };
};

export default useItemDetail;
