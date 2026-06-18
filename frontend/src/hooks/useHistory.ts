import { useCallback, useEffect, useState } from "react";
import { deleteHistoryRecord, getHistory } from "@/services/historyApi";
import { ApiError } from "@/lib/api";
import type { InterviewRecord } from "@/types/interview.types";

interface UseHistoryResult {
  records: InterviewRecord[];
  loading: boolean;
  error: string | null;
  query: string;
  setQuery: (q: string) => void;
  removeRecord: (id: string) => Promise<void>;
  refetch: () => void;
}

export function useHistory(): UseHistoryResult {
  const [records, setRecords] = useState<InterviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const handle = setTimeout(() => {
      getHistory(query)
        .then((data) => {
          if (!cancelled) setRecords(data);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err instanceof ApiError ? err.message : "Couldn't load interview history.");
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, query ? 250 : 0);

    return () => {
      cancelled = true;
      clearTimeout(handle);
    };
  }, [query, refreshKey]);

  const removeRecord = useCallback(async (id: string) => {
    await deleteHistoryRecord(id);
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const refetch = useCallback(() => setRefreshKey((k) => k + 1), []);

  return { records, loading, error, query, setQuery, removeRecord, refetch };
}
