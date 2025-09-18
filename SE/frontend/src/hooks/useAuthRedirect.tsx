"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export const useAuthRedirect = ({
  redirectIfFound,
  redirectTo,
}: {
  redirectIfFound?: boolean;
  redirectTo: string;
}) => {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (redirectIfFound && token) {
      router.replace(redirectTo);
    }

    if (!redirectIfFound && !token) {
      router.replace(redirectTo);
    }
  }, []);
};
