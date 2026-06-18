import { Link } from "react-router-dom";
import { BarChart3, HelpCircle, Inbox, Minus, TrendingDown, TrendingUp, TriangleAlert } from "lucide-react";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatTile } from "@/components/analytics/StatTile";
import { TrendChart } from "@/components/analytics/TrendChart";
import { CategoryBreakdown } from "@/components/analytics/CategoryBreakdown";
import { ScoreBar } from "@/components/feedback/ScoreBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { Button } from "@/components/ui/Button";
import { useAnalytics } from "@/hooks/useAnalytics";

const trendConfig = {
  up: { icon: TrendingUp, label: "Improving", tone: "text-sage" },
  down: { icon: TrendingDown, label: "Declining", tone: "text-terracotta" },
  flat: { icon: Minus, label: "Steady", tone: "text-steel" },
  not_enough_data: { icon: HelpCircle, label: "Not enough data yet", tone: "text-ink-tertiary" },
} as const;

export function AnalyticsPage() {
  const { data, loading, error } = useAnalytics();

  return (
    <div className="min-h-screen">
      <AppNavbar />
      <PageContainer className="py-12">
        <h1 className="text-[1.8rem] font-semibold tracking-tight text-ink-primary">Analytics</h1>
        <p className="mt-1.5 text-[14px] text-ink-secondary">
          How your sessions are trending over time.
        </p>

        <div className="mt-8">
          {loading ? (
            <div className="flex justify-center py-16">
              <Spinner size={20} label="Loading analytics…" />
            </div>
          ) : error ? (
            <EmptyState icon={TriangleAlert} title="Couldn't load analytics" description={error} />
          ) : !data || data.interviewCount === 0 ? (
            <EmptyState
              icon={Inbox}
              title="No data yet"
              description="Complete an interview to start seeing trends here."
              action={
                <Link to="/setup">
                  <Button size="sm">Start an interview</Button>
                </Link>
              }
            />
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <StatTile label="Sessions completed" value={data.interviewCount} icon={BarChart3} />
                <StatTile
                  label="Average overall score"
                  value={data.averageOverallScore}
                  icon={BarChart3}
                  decimals={1}
                  suffix="/10"
                />
                <div className="rounded-lg border border-border bg-base-surface p-5">
                  <span className="text-[12.5px] text-ink-tertiary">Trend</span>
                  <div className="mt-2 flex items-center gap-2">
                    {(() => {
                      const trend = trendConfig[data.improvementTrend];
                      const Icon = trend.icon;
                      return (
                        <>
                          <Icon size={18} className={trend.tone} />
                          <span className="text-[15px] font-medium text-ink-primary">{trend.label}</span>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Score over time</CardTitle>
                </CardHeader>
                <CardBody>
                  <TrendChart data={data.scoresOverTime} />
                </CardBody>
              </Card>

              <div className="grid gap-4 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Average by dimension</CardTitle>
                  </CardHeader>
                  <CardBody className="space-y-4">
                    <ScoreBar label="Technical" score={data.averageTechnicalScore} />
                    <ScoreBar label="Communication" score={data.averageCommunicationScore} />
                    <ScoreBar label="Problem-solving" score={data.averageProblemSolvingScore} />
                    <ScoreBar label="Confidence" score={data.averageConfidenceScore} />
                  </CardBody>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>By role</CardTitle>
                  </CardHeader>
                  <CardBody>
                    <CategoryBreakdown data={data.roleBreakdown} />
                  </CardBody>
                </Card>
              </div>
            </div>
          )}
        </div>
      </PageContainer>
    </div>
  );
}
