"use client";
import { getAccountUser } from "@/services/admin/account.service";
import { IUserResponse } from "@/types/user";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const useAccountList = ({ page, take }: { page: number; take: number }) => {
  const [userList, setUserList] = useState<IUserResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalPages, setTotalPages] = useState<number>(1);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getAccountUser({ page, take });
      const mappedUser = response.users.map((user) => {
        return {
          ...user,
          id: user._id,
        };
      });
      setUserList(mappedUser);
      setTotalPages(response.totalPages);
    } catch {
      toast.error("Error when loading file(s)");
    } finally {
      setLoading(false);
    }
  }, [take, page]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    userList,
    loading,
    totalPages,
    fetch,
  };
};

export default useAccountList;
