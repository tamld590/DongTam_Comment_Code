"use client";
import { getAccountAndProject } from "@/services/admin/dashboard.service";
import { IAccountAndProject } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";

const useAccountAndProject = (days: string) => {
  const [dataProject, setDataProjects] = useState<IAccountAndProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAccountAndProject(days);
      setDataProjects(data);
    } catch (error) {
      console.log("Something went wrong", error);
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    dataProject,
    loading,
    fetch,
  };
};

export default useAccountAndProject;
