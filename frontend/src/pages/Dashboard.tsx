import { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { MetricCard } from '@/components/common/MetricCard';
import { SeverityPieChart } from '@/components/charts/SeverityPieChart';
import { RootCauseBarChart } from '@/components/charts/RootCauseBarChart';
import { TrendLineChart } from '@/components/charts/TrendLineChart';
import { fetchDashboardMetrics, fetchSeverityDistribution, fetchRootCauses, fetchTrends, fetchGroundingStats } from '@/lib/api';
import { DashboardMetrics, ChartDataPoint, TimeSeriesDataPoint } from '@/types/incident';
import { LayoutDashboard, AlertTriangle, ShieldX, Biohazard, Activity, Globe, ShieldCheck, Database, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [severityDist, setSeverityDist] = useState<ChartDataPoint[]>([]);
  const [rootCauses, setRootCauses] = useState<ChartDataPoint[]>([]);
  const [trends, setTrends] = useState<TimeSeriesDataPoint[]>([]);
  const [groundingStats, setGroundingStats] = useState({ hdx_records: 0, who_don_events: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [m, s, r, t, g] = await Promise.all([
          fetchDashboardMetrics(),
          fetchSeverityDistribution(),
          fetchRootCauses(),
          fetchTrends(),
          fetchGroundingStats()
        ]);
        setMetrics(m);
        setSeverityDist(s);
        setRootCauses(r);
        setTrends(t);
        setGroundingStats(g);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  if (isLoading) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <LayoutDashboard className="w-4 h-4" />
            Training Data Reference
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">
            AI Training Data <span className="text-gradient">Insights</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Reference analytics from 3,000 synthetic incidents used to train our AI models
          </p>
        </div>

        {/* Info Banner */}
        <div className="glass-card p-6 mb-8 border-l-4 border-status-warning bg-status-warning/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-status-warning" />
              <div>
                <h4 className="font-bold text-foreground">Viewing: Training Data (Synthetic)</h4>
                <p className="text-sm text-muted-foreground">
                  This data was used to train the AI. Upload your own data for personalized insights.
                </p>
              </div>
            </div>
            <Button onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Analyze My Data
            </Button>
          </div>
        </div>

        {/* WHO Grounding Context Info Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="glass-card p-6 border-l-4 border-status-info bg-status-info/5">
            <div className="flex items-center gap-3">
              <Globe className="w-8 h-8 text-status-info" />
              <div>
                <h4 className="font-bold text-foreground">WHO Grounding Registry</h4>
                <p className="text-sm text-muted-foreground">
                  Validating against {groundingStats.hdx_records} authoritative HDX disease records.
                </p>
              </div>
            </div>
          </div>
          <div className="glass-card p-6 border-l-4 border-primary bg-primary/5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-primary" />
              <div>
                <h4 className="font-bold text-foreground">Real-World Benchmarks</h4>
                <p className="text-sm text-muted-foreground">
                  Calibrated by {groundingStats.who_don_events} historical WHO Disease Outbreak events.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        {metrics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <MetricCard
              title="Total Incidents"
              value={metrics.totalIncidents}
              icon={Activity}
              variant="primary"
            />
            <MetricCard
              title="High Severity"
              value={metrics.highSeverity}
              icon={AlertTriangle}
              variant="danger"
            />
            <MetricCard
              title="Non-Compliant PPE"
              value={metrics.nonCompliantPPE}
              icon={ShieldX}
              variant="warning"
            />
            <MetricCard
              title="BSL-3 Incidents"
              value={metrics.bsl3Incidents}
              icon={Biohazard}
              variant="danger"
            />
          </div>
        )}

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <SeverityPieChart data={severityDist} />
          <RootCauseBarChart data={rootCauses} />
        </div>

        {/* Charts Row 2 */}
        <TrendLineChart data={trends} />

        {/* Summary Stats */}
        {metrics && (
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="glass-card p-6 text-center">
              <p className="text-4xl font-display font-bold text-primary mb-2">
                {((metrics.highSeverity / metrics.totalIncidents) * 100).toFixed(1)}%
              </p>
              <p className="text-sm text-muted-foreground">High Severity Rate</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-4xl font-display font-bold text-status-warning mb-2">
                {((metrics.nonCompliantPPE / metrics.totalIncidents) * 100).toFixed(1)}%
              </p>
              <p className="text-sm text-muted-foreground">PPE Non-Compliance Rate</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-4xl font-display font-bold text-status-success mb-2">
                {(100 - (metrics.highSeverity / metrics.totalIncidents) * 100).toFixed(1)}%
              </p>
              <p className="text-sm text-muted-foreground">Low/Medium Severity Rate</p>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
