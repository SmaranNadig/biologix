import { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { MetricCard } from '@/components/common/MetricCard';
import { SeverityPieChart } from '@/components/charts/SeverityPieChart';
import { RootCauseBarChart } from '@/components/charts/RootCauseBarChart';
import { TrendLineChart } from '@/components/charts/TrendLineChart';
import { FileUploadZone } from '@/components/common/FileUploadZone';
import { fetchDashboardMetrics, fetchSeverityDistribution, fetchRootCauses, fetchTrends, fetchGroundingStats, fetchDataSourceInfo, clearUserData } from '@/lib/api';
import { DashboardMetrics, ChartDataPoint, TimeSeriesDataPoint } from '@/types/incident';
import { Database, AlertTriangle, ShieldX, Biohazard, Activity, Globe, ShieldCheck, ArrowRight, Trash2, LayoutDashboard, Network } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function MyDashboard() {
    const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
    const [severityDist, setSeverityDist] = useState<ChartDataPoint[]>([]);
    const [rootCauses, setRootCauses] = useState<ChartDataPoint[]>([]);
    const [trends, setTrends] = useState<TimeSeriesDataPoint[]>([]);
    const [groundingStats, setGroundingStats] = useState({ hdx_records: 0, who_don_events: 0 });
    const [dataSourceInfo, setDataSourceInfo] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    const loadDashboardData = async () => {
        try {
            setIsLoading(true);
            const [m, s, r, t, g, d] = await Promise.all([
                fetchDashboardMetrics(),
                fetchSeverityDistribution(),
                fetchRootCauses(),
                fetchTrends(),
                fetchGroundingStats(),
                fetchDataSourceInfo()
            ]);
            setMetrics(m);
            setSeverityDist(s);
            setRootCauses(r);
            setTrends(t);
            setGroundingStats(g);
            setDataSourceInfo(d);
        } catch (error) {
            console.error('Error loading dashboard data:', error);
            toast.error('Failed to load dashboard data');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
    }, []);

    const handleClearData = async () => {
        try {
            await clearUserData();
            toast.success('Reverted to training data');
            loadDashboardData();
        } catch (error) {
            toast.error('Failed to clear data');
        }
    };

    if (isLoading) {
        return (
            <PageLayout>
                <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[400px]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            </PageLayout>
        );
    }

    const hasUploadedData = dataSourceInfo?.uploaded;

    return (
        <PageLayout>
            <div className="container mx-auto px-4 py-12">
                {/* Header */}
                <div className="mb-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                        <Database className="w-4 h-4" />
                        My Data Analytics
                    </div>
                    <h1 className="font-display text-4xl font-bold text-foreground mb-2">
                        Your BioSafety Incident Report Data <span className="text-gradient">Analytics</span>
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Upload your biosafety incident reports to get personalized insights and analysis
                    </p>
                </div>

                {/* Data Source Banner */}
                {hasUploadedData ? (
                    <div className="glass-card p-6 mb-8 border-l-4 border-primary bg-primary/5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Database className="w-8 h-8 text-primary" />
                                <div>
                                    <h4 className="font-bold text-foreground">Currently Viewing: Your Data</h4>
                                    <p className="text-sm text-muted-foreground">
                                        {dataSourceInfo.filename} • {dataSourceInfo.records} incidents
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" onClick={() => navigate('/dashboard')}>
                                    <ArrowRight className="w-4 h-4 mr-2" />
                                    View Training Data
                                </Button>
                                <Button variant="destructive" onClick={handleClearData}>
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Clear & Revert
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* File Upload Section */}
                        <div className="mb-8">
                            <FileUploadZone onUploadSuccess={loadDashboardData} />
                        </div>

                        {/* Training Data Reference Section */}
                        <div className="glass-card p-8 mb-8 border-l-4 border-status-info bg-status-info/5">
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-bold text-foreground mb-2">
                                    Or Explore Training Data Analytics
                                </h3>
                                <p className="text-muted-foreground">
                                    View pre-computed analytics from 3,000 synthetic incidents as a reference
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="glass-card p-6 hover:bg-white/10 transition-all duration-300 border-2 border-white/10 hover:border-primary/50 group cursor-pointer text-left"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <LayoutDashboard className="w-6 h-6 text-primary" />
                                        </div>
                                        <h4 className="text-lg font-bold text-foreground">Dashboard Analytics</h4>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        View KPIs, severity distribution, root causes, and trend analysis from training data
                                    </p>
                                </button>

                                <button
                                    onClick={() => navigate('/topics')}
                                    className="glass-card p-6 hover:bg-white/10 transition-all duration-300 border-2 border-white/10 hover:border-primary/50 group cursor-pointer text-left"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Network className="w-6 h-6 text-primary" />
                                        </div>
                                        <h4 className="text-lg font-bold text-foreground">Topic Modeling</h4>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        Discover hidden patterns and themes across all incident reports using AI
                                    </p>
                                </button>
                            </div>
                        </div>
                    </>
                )}

                {/* Show analytics only if data is uploaded */}
                {hasUploadedData && (
                    <>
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
                    </>
                )}
            </div>
        </PageLayout>
    );
}
