import { useEffect, useRef } from "react";
import { subscribeToAdminDataChanges } from "../services/adminDataSync";

const REFRESH_INTERVAL_MS = 5000;

export function useDataSync(
  onRefresh,
  { enabled = true, changeKeys } = {},
) {
  const refreshRef = useRef(onRefresh);
  const changeKey = changeKeys?.join("|") || "";

  useEffect(() => {
    refreshRef.current = onRefresh;
  }, [onRefresh]);

  useEffect(() => {
    if (!enabled) return undefined;

    let active = true;
    let isRefreshing = false;

    async function refresh() {
      if (
        !active ||
        isRefreshing ||
        document.visibilityState === "hidden"
      ) {
        return;
      }

      isRefreshing = true;
      try {
        await refreshRef.current();
      } finally {
        isRefreshing = false;
      }
    }

    const unsubscribe = subscribeToAdminDataChanges((changes) => {
      const listenedKeys = changeKey ? changeKey.split("|") : null;
      if (
        !listenedKeys ||
        listenedKeys.some((key) => changes?.[key])
      ) {
        void refresh();
      }
    });
    const intervalId = window.setInterval(() => {
      void refresh();
    }, REFRESH_INTERVAL_MS);
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refresh();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      active = false;
      unsubscribe();
      window.clearInterval(intervalId);
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    };
  }, [changeKey, enabled]);
}
