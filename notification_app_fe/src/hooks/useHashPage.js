import { useCallback, useEffect, useState } from "react";
import { Log } from "../../../logging_middleware/logging";

const VALID_PAGES = ["all", "priority"];

function readPageFromHash() {
  const page = window.location.hash.replace("#/", "").replace("#", "");
  return VALID_PAGES.includes(page) ? page : "all";
}

export function useHashPage() {
  const [page, setPage] = useState(readPageFromHash);

  useEffect(() => {
    function handleHashChange() {
      setPage(readPageFromHash());
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const updatePage = useCallback((nextPage) => {
    if (!VALID_PAGES.includes(nextPage)) {
      return;
    }

    window.location.hash = `/${nextPage}`;
    setPage(nextPage);
    void Log("frontend", "info", "page", `Opened ${nextPage} notifications page`);
  }, []);

  return [page, updatePage];
}
