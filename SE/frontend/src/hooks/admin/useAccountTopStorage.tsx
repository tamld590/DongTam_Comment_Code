"use client";
import { getUserTopStorage } from "@/services/admin/dashboard.service";
import { ITopUserStorage } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";

export interface ITopUserStorageClient extends ITopUserStorage {
  id: number;
}

const useAccountTopStorage = () => {
  const [accountTopStorage, setAccountTopStorage] = useState<
    ITopUserStorageClient[]
  >([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getUserTopStorage();
      const mappedData = data?.map((user, idx) => {
        return {
          ...user,
          id: idx + 1,
        };
      });
      setAccountTopStorage(mappedData);
    } catch (error) {
      console.log("Something went wrong", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    accountTopStorage,
    loading,
    fetch,
  };
};

export default useAccountTopStorage;
