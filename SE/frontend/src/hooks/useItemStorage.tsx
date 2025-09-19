"use client";
import { SharedService } from "@/services/shared.service";
import { IItemMap } from "@/types/item";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

export const useItemStorage = (sort: string, type: string) => {
  const [itemList, setItemList] = useState<IItemMap[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) setLoading(true);
        const response = await SharedService.getItemStorage(sort, type);
        console.log(response)
        const data = response.data.map((item) => {
          return {
            ...item,
            id: item._id,
          };
        });

        setItemList(data);
      } catch {
        toast.error("Error when loading file(s)");
      } finally {
        setLoading(false);
      }
    },
    [sort, type]
  );

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    itemList,
    loading,
    fetch,
  };
};
