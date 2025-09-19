"use client";

import { SharedService } from "@/services/shared.service";
import { useCallback, useEffect, useState } from "react";
import { ITrashItem } from "@/types/shared";

export interface IClientTrashItem extends ITrashItem {
  id: string;
}
const useTrashData = ({
  sort,
  type,
  take,
  page,
}: {
  sort?: string;
  type?: string;
  take?: number;
  page?: number;
}) => {
  const [trashItems, setTrashItems] = useState<IClientTrashItem[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const response = await SharedService.getTrash(type, sort, take, page);
      const data = response.entities.map((d) => {
        return { ...d, id: d._id };
      });
      setTrashItems(data);
      setTotalPages(response.pagination.totalPages);
    } catch {
    } finally {
      setLoading(false);
    }
  }, [sort, type, take, page]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    trashItems,
    loading,
    totalPages,
    fetch,
  };
};

export default useTrashData;
