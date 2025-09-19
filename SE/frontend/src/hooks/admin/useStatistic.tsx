"use client";
import { getStatistic } from "@/services/admin/dashboard.service";
import { IStatistic } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";

const useStatistic = () => {
  const [statistic, setStatistic] = useState<IStatistic>({} as IStatistic);
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getStatistic();
      setStatistic(data);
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
    statistic,
    loading,
    fetch,
  };
};

export default useStatistic;
