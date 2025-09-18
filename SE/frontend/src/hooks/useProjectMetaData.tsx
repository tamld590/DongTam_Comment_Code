"use client";
import { getProjectMetadata } from "@/services/project.service";
import { Metadata } from "@/types/item";
import React, { useCallback, useEffect, useState } from "react";

const useProjectMetaData = ({ id }: { id: string }) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [metadata, setMetadata] = useState<Metadata>();

  const fetch = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) setLoading(true);
        const data = await getProjectMetadata(id);
        setMetadata(data);
      } catch {
      } finally {
        setLoading(false);
      }
    },
    [id]
  );

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    metadata,
    loading,
    fetch,
  };
};

export default useProjectMetaData;
