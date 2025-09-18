"use client";
import { UserService } from "@/services/user.service";
import { IUserResponse } from "@/types/user";
import { useCallback, useEffect, useState } from "react";

const useUserInfo = () => {
  const [user, setUser] = useState<IUserResponse>();
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const data = await UserService.getUserAccount();
      setUser(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetch();
  }, [fetch]);
  return {
    user,
    loading,
    fetch,
  };
};

export default useUserInfo;
