import { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { MetricCard } from '@/components/common/MetricCard';
import { fetchTopicInfo, fetchDataSourceInfo } from '@/lib/api';
import { TopicInfo } from '@/types/incident';
import {
  Puzzle,
  Database,
  Users,
  TrendingUp,
  Download,
  Search,
  ChevronDown,
  Info,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';

export default function TopicModeling() {
  const [topics, setTopics] = useState<TopicInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(10);
  const [dataSourceInfo, setDataSourceInfo] = useState<any>(null);

  useEffect(() => {
    async function loadTopics() {
      try {
        const [data, sourceInfo] = await Promise.all([
          fetchTopicInfo(),
          fetchDataSourceInfo()
        ]);
        setTopics(data);
        setDataSourceInfo(sourceInfo);
      } catch (error) {
        console.error('Error loading topics:', error);
        toast.error('Failed to load topic analysis');
      } finally {
        setIsLoading(false);
      }
    }
    loadTopics();
  }, []);

  const downloadCSV = () => {
    const headers = ['Topic ID', 'Count', 'Percentage', 'Name'];
    const csvContent = [
      headers.join(','),
      ...topics.map(t => [t.Topic, t.Count, t.Percentage || '', `"${t.Name}"`].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'biologix_topic_analysis.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  const totalDocuments = topics.reduce((acc, t) => acc + t.Count, 0);
  const avgDocsPerTopic = totalDocuments / (topics.length || 1);

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <Puzzle className="w-4 h-4" />
            Topic Modeling
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">
            Incident <span className="text-gradient">Topic Analysis</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Discovering hidden patterns and themes in biosafety reporting
          </p>
        </div>

        {/* Data Source Banner */}
        <div className={`glass-card p-6 mb-8 border-l-4 ${dataSourceInfo?.uploaded ? 'border-primary bg-primary/5' : 'border-status-info bg-status-info/5'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className={`w-8 h-8 ${dataSourceInfo?.uploaded ? 'text-primary' : 'text-status-info'}`} />
              <div>
                <h4 className="font-bold text-foreground">
                  {dataSourceInfo?.uploaded ? 'Topic Analysis from Your Uploaded Data' : 'Reference Topics from Training Data'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {dataSourceInfo?.uploaded
                    ? `Analysis based on ${dataSourceInfo.records} incidents from ${dataSourceInfo.filename}`
                    : 'Topics discovered from 3,000 synthetic incidents - use these as a reference for understanding common patterns'}
                </p>
              </div>
            </div>

            {!dataSourceInfo?.uploaded && (
              <Button variant="outline" onClick={() => window.location.href = '/'}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to My Data
              </Button>
            )}
          </div>

          {!dataSourceInfo?.uploaded && (
            <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">📌 Note:</strong> Topic modeling requires large datasets (500+ incidents) and significant computing time.
                These pre-computed topics serve as a reference to help you understand what patterns typically emerge in biosafety data.
                You can use these insights to manually review patterns in your own uploaded data.
              </p>
            </div>
          )}
        </div>

        {/* What is Topic Modeling - Explanation Banner */}
        <div className="glass-card p-6 mb-8 border-l-4 border-primary bg-primary/5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-foreground mb-2">What is Topic Modeling?</h3>
              <p className="text-muted-foreground mb-4">
                Topic Modeling is an AI-powered feature that automatically reads through <strong>all your incident reports</strong> and groups similar ones together.
                Think of it as a smart assistant that finds patterns you might miss when reading reports one by one.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-2xl">🔍</span> What it Does
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Groups similar incidents together automatically</li>
                    <li>• Identifies recurring themes across all reports</li>
                    <li>• Shows you which problems happen most often</li>
                  </ul>
                </div>

                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-2xl">💡</span> Why it's Useful
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Spot systemic problems, not just isolated events</li>
                    <li>• Prioritize where to focus your safety budget</li>
                    <li>• Discover issues before they become major crises</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-status-info/10 border border-status-info/20 rounded-lg">
                <p className="text-sm text-foreground">
                  <strong>Example:</strong> Instead of seeing "200 random incidents," you'll see:
                  <span className="text-status-info"> "50 incidents about needlesticks, 35 about autoclave failures, 28 about PPE violations"</span>
                  - Now you know exactly where the problems are!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How to Read This Page */}
        <div className="glass-card p-6 mb-8">
          <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="text-2xl">📖</span> How to Read This Page
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-semibold text-primary mb-1">1. Check the Numbers</div>
              <p className="text-muted-foreground">Each topic shows how many incidents fall into that group</p>
            </div>
            <div>
              <div className="font-semibold text-primary mb-1">2. Read the Keywords</div>
              <p className="text-muted-foreground">Keywords tell you what that topic is about (e.g., "centrifuge, failure, spin")</p>
            </div>
            <div>
              <div className="font-semibold text-primary mb-1">3. Find Patterns</div>
              <p className="text-muted-foreground">Topics with high incident counts need your attention first</p>
            </div>
          </div>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <MetricCard
            title="Total Topics"
            value={topics.length}
            icon={Database}
            variant="primary"
          />
          <MetricCard
            title="Total Documents"
            value={totalDocuments}
            icon={Users}
            variant="success"
          />
          <MetricCard
            title="Avg Docs / Topic"
            value={Math.round(avgDocsPerTopic)}
            icon={TrendingUp}
            variant="warning"
          />
        </div>

        {/* Topics List */}
        <div className="space-y-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Search className="w-6 h-6 text-primary" />
                Discovered Topic Clusters
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Each cluster represents a group of similar incident reports. The keywords show what ties them together.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Showing top {displayCount}</span>
              <Button variant="outline" size="sm" onClick={downloadCSV}>
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            {topics.slice(0, displayCount).map((topic) => (
              <div
                key={topic.Topic}
                className="glass-card p-6 border-l-4 border-l-primary hover:bg-white/5 transition-colors animate-fade-in-up"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-foreground">
                        {(topic as any).HumanTitle || `Topic ${topic.Topic}`}
                      </h3>
                      <div className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded">
                        #{topic.Topic}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground font-medium">
                      <strong className="text-foreground">{topic.Count}</strong> incidents grouped here •
                      <strong className="text-foreground ml-1">{topic.Percentage}</strong> of all reports
                    </p>
                    {topic.Topic === -1 && (
                      <p className="text-xs text-status-warning mt-1">
                        These incidents don't fit neatly into any major pattern
                      </p>
                    )}
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-xs text-muted-foreground mb-2">Key themes:</p>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {topic.Name.split('_').slice(1, 8).map((keyword, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/5 border border-white/10 text-xs text-muted-foreground rounded-md hover:bg-white/10 transition-colors"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                {topic.Count > avgDocsPerTopic && (
                  <div className="mt-4 flex items-center gap-2 text-xs text-status-warning">
                    <TrendingUp className="w-3 h-3" />
                    <span>⚠️ Above average - This pattern occurs frequently</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {displayCount < topics.length && (
            <div className="text-center mt-8">
              <Button
                variant="ghost"
                onClick={() => setDisplayCount(prev => Math.min(prev + 10, topics.length))}
                className="text-primary hover:text-primary/80"
              >
                <ChevronDown className="w-4 h-4 mr-2" />
                Load More Topics
              </Button>
            </div>
          )}
        </div>

        {/* Detailed Table */}
        <div className="glass-card overflow-hidden mb-8">
          <div className="p-6 border-b border-white/10 flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            <h2 className="font-bold">Detailed Analysis Table</h2>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Topic ID</TableHead>
                <TableHead>Documents</TableHead>
                <TableHead>Percentage</TableHead>
                <TableHead>Keywords (Representative)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topics.map((topic) => (
                <TableRow key={topic.Topic}>
                  <TableCell className="font-bold">{topic.Topic}</TableCell>
                  <TableCell>{topic.Count}</TableCell>
                  <TableCell>{topic.Percentage}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {topic.Name.split('_').slice(1, 6).join(' • ')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* What to Do Next - Action Items */}
        <div className="glass-card p-6 border-l-4 border-status-success bg-status-success/5 mb-8">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="text-2xl">✅</span> What to Do With This Information
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-semibold text-status-success mb-2">1. Prioritize High-Count Topics</h4>
              <p className="text-sm text-muted-foreground">
                Topics with many incidents (above average) should be your first focus. These are systemic issues affecting multiple people.
              </p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-semibold text-status-success mb-2">2. Look for Equipment Patterns</h4>
              <p className="text-sm text-muted-foreground">
                If you see keywords like "centrifuge," "autoclave," or "freezer," you might need equipment maintenance or replacement.
              </p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-semibold text-status-success mb-2">3. Identify Training Gaps</h4>
              <p className="text-sm text-muted-foreground">
                Topics with "PPE," "gloves," "procedure," or "protocol" keywords suggest staff training opportunities.
              </p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-semibold text-status-success mb-2">4. Create Targeted Solutions</h4>
              <p className="text-sm text-muted-foreground">
                Use each topic to design specific interventions instead of generic "be more careful" messages.
              </p>
            </div>
          </div>
        </div>

        {/* AI Insights - Smart Analysis */}
        {topics.length > 0 && (
          <div className="glass-card p-8 border-l-4 border-primary bg-gradient-to-r from-primary/10 to-transparent mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">AI Insights & Key Findings</h2>
                <p className="text-sm text-muted-foreground">What your data is telling you in plain English</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Dominant Pattern */}
              <div className="bg-status-danger/10 border border-status-danger/30 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">⚠️</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-status-danger mb-2">Dominant Pattern Detected</h3>
                    <p className="text-foreground mb-3">
                      <strong>{topics[0].Percentage}</strong> ({topics[0].Count} incidents) fall under "{(topics[0] as any).HumanTitle || `Topic ${topics[0].Topic}`}".
                      This is your <strong className="text-status-danger">most critical issue</strong>.
                    </p>
                    <div className="bg-black/20 p-3 rounded border border-white/10">
                      <p className="text-sm text-muted-foreground mb-2"><strong className="text-foreground">What this means:</strong></p>
                      <p className="text-sm text-muted-foreground">
                        Nearly {topics[0].Percentage} of all reported incidents share similar characteristics involving{' '}
                        <strong className="text-foreground">{topics[0].Name.split('_').slice(1, 4).join(', ')}</strong>.
                        This isn't random—it's a <strong className="text-status-danger">systemic problem</strong> that needs immediate attention.
                      </p>
                    </div>
                    <div className="mt-3 p-3 bg-status-danger/20 rounded border border-status-danger/50">
                      <p className="text-sm font-semibold text-foreground mb-1">💡 Recommended Action:</p>
                      <p className="text-sm text-muted-foreground">
                        {topics[0].Name.toLowerCase().includes('ppe') || topics[0].Name.toLowerCase().includes('glove') || topics[0].Name.toLowerCase().includes('mask')
                          ? 'Launch mandatory PPE compliance training immediately. Review PPE procurement and availability.'
                          : topics[0].Name.toLowerCase().includes('autoclave') || topics[0].Name.toLowerCase().includes('centrifuge') || topics[0].Name.toLowerCase().includes('freezer')
                            ? 'Schedule urgent equipment inspection and maintenance. Consider equipment replacement if failures are recurring.'
                            : topics[0].Name.toLowerCase().includes('sharps') || topics[0].Name.toLowerCase().includes('needle')
                              ? 'Redesign sharps disposal workflow. Increase sharps container availability and visibility.'
                              : topics[0].Name.toLowerCase().includes('spill') || topics[0].Name.toLowerCase().includes('chemical')
                                ? 'Review chemical handling protocols. Ensure spill kits are accessible in all work areas.'
                                : 'Conduct root cause analysis on these incidents. Form a task force to develop targeted interventions.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Concerns */}
              {topics.length > 1 && (
                <div className="bg-status-warning/10 border border-status-warning/30 rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">📊</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-status-warning mb-2">Secondary Concerns Identified</h3>
                      <div className="space-y-3">
                        {topics.slice(1, 3).map((topic, idx) => (
                          <div key={topic.Topic} className="bg-black/20 p-3 rounded border border-white/10">
                            <p className="text-sm text-foreground font-semibold mb-1">
                              {idx + 2}. {(topic as any).HumanTitle || `Topic ${topic.Topic}`} ({topic.Percentage})
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {topic.Count} incidents showing patterns with: <strong>{topic.Name.split('_').slice(1, 5).join(', ')}</strong>
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground mt-3">
                        While not as prevalent as the top issue, these patterns still represent <strong>significant safety gaps</strong> worth addressing.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Pattern Distribution Summary */}
              <div className="bg-status-info/10 border border-status-info/30 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">📈</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-status-info mb-2">Overall Pattern Distribution</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Your data has been grouped into <strong className="text-foreground">{topics.length} distinct topics</strong>.
                      Here's what that tells us:
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>
                          {topics.length < 5
                            ? '✅ Few distinct topics = Issues are concentrated in specific areas (easier to fix)'
                            : topics.length < 15
                              ? '⚠️ Moderate diversity = Multiple safety concerns need parallel attention'
                              : '🔴 High topic diversity = Safety issues are widespread (systemic review needed)'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>
                          Top 3 topics represent <strong className="text-foreground">
                            {topics.slice(0, 3).reduce((sum, t) => sum + parseFloat(t.Percentage.replace('%', '')), 0).toFixed(1)}%
                          </strong> of all incidents
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>
                          {topics.find(t => t.Topic === -1)
                            ? `${topics.find(t => t.Topic === -1)?.Percentage} are outliers (unique/rare incidents)`
                            : 'No significant outliers detected'}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-status-success/10 border border-status-success/30 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">✅</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-status-success mb-3">Your Action Plan</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <strong className="text-status-success min-w-[60px]">Week 1:</strong>
                        <span className="text-muted-foreground">
                          Address the top topic ({(topics[0] as any).HumanTitle || `Topic ${topics[0].Topic}`}). Form a rapid response team.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <strong className="text-status-success min-w-[60px]">Week 2-3:</strong>
                        <span className="text-muted-foreground">
                          Develop targeted interventions for secondary topics. Allocate resources and assign ownership.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <strong className="text-status-success min-w-[60px]">Month 2:</strong>
                        <span className="text-muted-foreground">
                          Re-run analysis with new data to measure improvement. Adjust strategies based on results.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}