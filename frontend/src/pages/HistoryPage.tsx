import { useState } from "react";
import { Link } from "react-router-dom";
import { Inbox, TriangleAlert } from "lucide-react";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { PageContainer } from "@/components/layout/PageContainer";
import { HistoryToolbar } from "@/components/history/HistoryToolbar";
import { HistoryCard } from "@/components/history/HistoryCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useHistory } from "@/hooks/useHistory";
import { useToast } from "@/context/ToastContext";
import type { InterviewRecord } from "@/types/interview.types";

export function HistoryPage() {
  const { records, loading, error, query, setQuery, removeRecord } = useHistory();
  const { showToast } = useToast();
  const [pendingDelete, setPendingDelete] = useState<InterviewRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function confirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await removeRecord(pendingDelete.id);
      showToast("Interview record deleted.", "success");
    } catch {
      showToast("Couldn't delete that record.", "error");
    } finally {
      setDeleting(false);
      setPendingDelete(null);
    }
  }

  return (
    <div className="min-h-screen">
      <AppNavbar />
      <PageContainer className="py-12">
        <h1 className="text-[1.8rem] font-semibold tracking-tight text-ink-primary">History</h1>
        <p className="mt-1.5 text-[14px] text-ink-secondary">
          Every completed session, stored locally and searchable.
        </p>

        <div className="mt-8">
          <HistoryToolbar query={query} onQueryChange={setQuery} resultCount={records.length} />
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="flex justify-center py-16">
              <Spinner size={20} label="Loading history…" />
            </div>
          ) : error ? (
            <EmptyState icon={TriangleAlert} title="Couldn't load history" description={error} />
          ) : records.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title={query ? "No sessions match that search" : "No interviews yet"}
              description={
                query
                  ? "Try a different role, type, or keyword."
                  : "Completed sessions will show up here once you finish one."
              }
              action={
                !query && (
                  <Link to="/setup">
                    <Button size="sm">Start your first interview</Button>
                  </Link>
                )
              }
            />
          ) : (
            <div className="space-y-3">
              {records.map((record) => (
                <HistoryCard key={record.id} record={record} onDeleteRequest={setPendingDelete} />
              ))}
            </div>
          )}
        </div>
      </PageContainer>

      <Modal
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        title="Delete this interview?"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setPendingDelete(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={confirmDelete} loading={deleting}>
              Delete
            </Button>
          </>
        }
      >
        This removes the transcript and evaluation for this session permanently. This can&apos;t
        be undone.
      </Modal>
    </div>
  );
}
