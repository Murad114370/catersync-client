"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

export function useApi<T>(path: string) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    try {
      setData((await api<{ data: T }>(path)).data);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, [path]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, error, reload };
}