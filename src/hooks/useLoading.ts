import { useState, useEffect } from "react";
import { loadingStore } from "@/store/loadingStore";

export function useLoading() {
  const [loading, setLoading] = useState(loadingStore.getLoading());

  useEffect(() => {
    const unsubscribe = loadingStore.subscribe(setLoading);
    return () => {
      unsubscribe();
    };
  }, []);

  return loading;
}
