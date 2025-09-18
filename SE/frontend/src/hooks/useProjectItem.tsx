import { getItemsByProjectId } from "@/services/item.service";
import { IItemMap } from "@/types/item";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const useProjectItem = ({
  id,
  page,
  take,
}: {
  id: string;
  page: number;
  take: number;
}) => {
  const [itemList, setItemList] = useState<IItemMap[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetch = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) setLoading(true);
        const response = await getItemsByProjectId({ id, page, take });
        const data = response?.items.map((item) => {
          return {
            ...item,
            id: item._id,
          };
        });
        setTotalPages(response?.totalPages);
        setItemList(data);
      } catch {
        toast.error("Error when loading file(s)");
      } finally {
        setLoading(false);
      }
    },
    [id, take, page]
  );

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    itemList,
    totalPages,
    loading,
    fetch,
  };
};

export default useProjectItem;
