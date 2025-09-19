"use client";
import { getProjectStatus } from "@/services/admin/dashboard.service";
import { IProjectStatus } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";

const useProjectStatus = (range: string) => {
  const [projectStatus, setProjectStatus] = useState<IProjectStatus[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getProjectStatus(range);
      setProjectStatus(data);
    } catch (error) {
      console.log("Something went wrong", error);
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    projectStatus,
    loading,
    fetch,
  };
};

export default useProjectStatus;
