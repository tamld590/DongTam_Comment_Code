"use client";

import { getProjectById } from "@/services/project.service";
import { IProject } from "@/types/project";
import { useCallback, useEffect, useState } from "react";

const useProject = (id?: string) => {
  const [projectList, setProjectList] = useState<IProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getProjectById(id);
      setProjectList(response);
    } catch {
      console.log("Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);
  return {
    projectList,
    fetch,
    loading,
  };
};

export default useProject;
