import { IncidentReport } from '@/types/incident';
import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/common/SectionHeader';
import { InfoCard } from '@/components/common/InfoCard';
import { StatusBadge } from '@/components/common/StatusBadge';
import {
  Download,
  FileJson,
  FileText,
  RotateCcw,
  Target,
  AlertTriangle,
  Shield,
  TrendingUp,
  FileCheck,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Clock,
  Beaker,
  Wrench,
  Activity,
} from 'lucide-react';

interface AnalysisResultProps {
  report: IncidentReport;
  onReset: () => void;
}

export function AnalysisResult({ report, onReset }: AnalysisResultProps) {
  const handleDownloadJSON = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.Incident_ID}_comprehensive_report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTXT = () => {
    const text = `
BIOSAFETY INCIDENT REPORT
${report.Incident_ID}
Generated: ${report.Timestamp_Analyzed}

SEVERITY: ${report.Severity_Level} | RISK: ${report.Risk_Level}

SUMMARY:
${report.Summary}

ROOT CAUSE: ${report.Root_Cause}
COMPLIANCE VIOLATION: ${report.Compliance_Violated}

IMMEDIATE ACTIONS:
${report.Immediate_Action.map((a, i) => `${i + 1}. ${a}`).join('\n')}

RECOMMENDATIONS:
${report.Recommendations.map((r, i) => `${i + 1}. ${r}`).join('\n')}
    `.trim();

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.Incident_ID}_summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const ppeCompliant = report.PPE_Compliance.toLowerCase().includes('yes');
  const requiresMedical = report.Severity_Level === 'High' || report.Severity_Level === 'Medium';
  const requiresReporting = report.Risk_Level === 'High' || report.Risk_Level === 'Critical';

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Success Banner */}
      <div className="glass-card p-4 border-status-success/30 bg-status-success/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-status-success/20 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-status-success" />
          </div>
          <div>
            <p className="font-semibold text-status-success">Analysis Complete!</p>
            <p className="text-sm text-muted-foreground">Incident successfully processed and classified.</p>
          </div>
        </div>
      </div>

      {/* Section 1: Structured Information Extraction */}
      <section>
        <SectionHeader
          number={1}
          title="Structured Information Extraction"
          subtitle="Critical incident details automatically extracted from narrative"
        />

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <InfoCard
            iconEmoji={report.Severity_Level === 'High' ? '🔴' : report.Severity_Level === 'Medium' ? '🟡' : '🟢'}
            title="Severity"
            value={report.Severity_Level}
            variant={report.Severity_Level === 'High' ? 'danger' : report.Severity_Level === 'Medium' ? 'warning' : 'success'}
          />
          <InfoCard
            iconEmoji={report.Risk_Level === 'Critical' ? '🔴' : report.Risk_Level === 'High' ? '🟠' : report.Risk_Level === 'Medium' ? '🟡' : '🟢'}
            title="Risk Level"
            value={report.Risk_Level}
            variant={report.Risk_Level === 'Critical' || report.Risk_Level === 'High' ? 'danger' : report.Risk_Level === 'Medium' ? 'warning' : 'success'}
          />
          <InfoCard
            iconEmoji={ppeCompliant ? '✓' : '✗'}
            title="PPE Compliance"
            value={ppeCompliant ? 'Compliant' : 'Non-Compliant'}
            variant={ppeCompliant ? 'success' : 'danger'}
          />
          <InfoCard
            iconEmoji="⚠️"
            title="Incident Type"
            value={report.Incident_Type}
            variant="primary"
          />
        </div>

        {/* Detailed Information */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass-card p-5 space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground font-medium">Incident ID</span>
              <span className="font-mono text-foreground">{report.Incident_ID}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground font-medium flex items-center gap-2">
                <Beaker className="w-4 h-4" /> Bio-Agent
              </span>
              <span className="text-foreground">{report.Bio_Agent}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground font-medium flex items-center gap-2">
                <Wrench className="w-4 h-4" /> Equipment
              </span>
              <span className="text-foreground">{report.Equipment_Involved}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-muted-foreground font-medium">BSL Level</span>
              <StatusBadge type="severity" value={report.BSL_Level} size="sm" />
            </div>
          </div>

          <div className="glass-card p-5 space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground font-medium flex items-center gap-2">
                <Activity className="w-4 h-4" /> Exposure Type
              </span>
              <span className="text-foreground">{report.Exposure_Type}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground font-medium">Root Cause</span>
              <span className="px-2 py-1 rounded-md bg-status-error/10 text-status-error text-sm font-medium">
                {report.Root_Cause}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground font-medium">Cluster</span>
              <span className="text-foreground">{report.Cluster}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-muted-foreground font-medium flex items-center gap-2">
                <Clock className="w-4 h-4" /> Analyzed
              </span>
              <span className="text-foreground text-sm">
                {new Date(report.Timestamp_Analyzed).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Root Cause and Risk Interpretation */}
      <section>
        <SectionHeader
          number={2}
          title="Root Cause and Risk Interpretation"
          subtitle="Automated diagnosis of safety failure and risk assessment"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass-card p-6 border-l-4 border-status-error bg-status-error/5">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-status-error" />
              <h4 className="font-display font-semibold text-lg text-foreground">Primary Root Cause</h4>
            </div>
            <p className="text-xl font-semibold text-foreground mb-2">{report.Root_Cause}</p>
            <p className="text-sm text-muted-foreground">
              This represents the fundamental failure in the safety system that led to the incident.
            </p>
          </div>

          <div className="glass-card p-6 border-l-4 border-status-warning bg-status-warning/5">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-status-warning" />
              <h4 className="font-display font-semibold text-lg text-foreground">Contributing Factors</h4>
            </div>
            <ul className="space-y-2">
              {report.Contributing_Factors.map((factor, i) => (
                <li key={i} className="flex items-start gap-2 text-foreground">
                  <span className="text-status-warning mt-1">•</span>
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Safety Compliance Verification */}
      <section>
        <SectionHeader
          number={3}
          title="Safety Compliance Verification"
          subtitle="Automated SOP violation detection and escalation requirements"
        />

        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 glass-card p-6 border-l-4 border-status-warning bg-status-warning/5">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-status-warning" />
              <h4 className="font-display font-semibold text-lg text-foreground">Compliance Violation Detected</h4>
            </div>
            <p className="text-lg font-semibold text-foreground mb-2">{report.Compliance_Violated}</p>
            <p className="text-sm text-muted-foreground">
              This incident violates established biosafety protocols and requires documentation.
            </p>
          </div>

          <div className="glass-card p-6 border-l-4 border-status-success bg-status-success/5">
            <h4 className="font-display font-semibold text-lg text-foreground mb-4">Required Actions</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {requiresMedical ? (
                  <CheckCircle2 className="w-5 h-5 text-status-success" />
                ) : (
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                )}
                <span className={requiresMedical ? 'text-foreground' : 'text-muted-foreground'}>
                  Medical Attention
                </span>
              </div>
              <div className="flex items-center gap-2">
                {requiresReporting ? (
                  <CheckCircle2 className="w-5 h-5 text-status-success" />
                ) : (
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                )}
                <span className={requiresReporting ? 'text-foreground' : 'text-muted-foreground'}>
                  Escalation Required
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-status-success" />
                <span className="text-foreground">Incident Documentation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Trend and Pattern Discovery */}
      <section>
        <SectionHeader
          number={4}
          title="Trend and Pattern Discovery"
          subtitle="Incident classification into known risk clusters for pattern analysis"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass-card p-6 border-l-4 border-primary bg-primary/5">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h4 className="font-display font-semibold text-lg text-foreground">Assigned Risk Cluster</h4>
            </div>
            <p className="text-2xl font-display font-bold text-primary mb-3">{report.Cluster}</p>
            <p className="text-muted-foreground">
              This incident belongs to a recognized pattern of biosafety events.
            </p>
            {report.Topic_ID !== undefined && report.Topic_ID !== -1 && (
              <p className="mt-3 text-sm font-medium text-primary">Topic ID: {report.Topic_ID}</p>
            )}
          </div>

          <div className={`glass-card p-6 border-l-4 ${report.Trend_Analysis?.alert_triggered === 'YES' ? 'border-status-error bg-status-error/5' : 'border-status-info bg-status-info/5'}`}>
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h4 className="font-display font-semibold text-lg text-foreground">Phase 2: Trend Analysis</h4>
            </div>
            {report.Trend_Analysis ? (
              <div className="space-y-3">
                <p className="font-semibold text-foreground">{report.Trend_Analysis.detected_pattern}</p>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Trend Direction</span>
                  <span className={`font-bold ${report.Trend_Analysis.trend_direction.includes('Upward') ? 'text-status-error' : 'text-status-success'}`}>
                    {report.Trend_Analysis.trend_direction}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Data Confidence</span>
                  <span className="text-foreground">{report.Trend_Analysis.data_confidence}</span>
                </div>
                {report.Trend_Analysis.alert_triggered === 'YES' && (
                  <div className="px-3 py-1 rounded-full bg-status-error/20 text-status-error text-[10px] font-bold inline-block">
                    ⚠️ ANOMALY ALERT TRIGGERED
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">Trend data not available for this pathogen.</p>
            )}
          </div>
        </div>
      </section>

      {/* Section 4.5: Smart Compliance Engine (Phase 1) */}
      <section>
        <SectionHeader
          number={5}
          title="Phase 1: Smart Compliance Engine"
          subtitle="Automated validation of containment protocols for specific bio-agents"
        />

        <div className={`glass-card p-6 border-l-4 ${report.Compliance_Check?.status === 'CRITICAL VIOLATION' ? 'border-status-error bg-status-error/5' : 'border-status-success bg-status-success/5'}`}>
          {report.Compliance_Check ? (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  {report.Compliance_Check.status === 'CRITICAL VIOLATION' ? (
                    <XCircle className="w-8 h-8 text-status-error" />
                  ) : (
                    <CheckCircle2 className="w-8 h-8 text-status-success" />
                  )}
                  <div>
                    <h4 className="font-display font-bold text-xl text-foreground">
                      {report.Compliance_Check.status}
                    </h4>
                    <p className="text-sm text-muted-foreground">BSL-Pathogen Match Status</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-background/50 border border-border/50">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Required Level</p>
                    <p className="font-bold text-foreground">{report.Compliance_Check.required_level}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-border/50">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Reported Level</p>
                    <p className="font-bold text-foreground">{report.Compliance_Check.reported_level}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Risk Assessment</p>
                  <p className="text-sm text-muted-foreground">{report.Compliance_Check.risk}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Required Mitigation</p>
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-sm text-foreground">
                    {report.Compliance_Check.mitigation}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic">Compliance validation skipped for this agent.</p>
          )}
        </div>
      </section>

      {/* Section 5: Executive Summary */}
      <section>
        <SectionHeader
          number={6}
          title="Executive Summary"
          subtitle="Concise narrative for official reports and non-technical stakeholders"
        />

        <div className="glass-card p-6 border-l-4 border-status-info bg-status-info/5">
          <div className="flex items-center gap-3 mb-4">
            <FileCheck className="w-6 h-6 text-status-info" />
            <h4 className="font-display font-semibold text-lg text-foreground">Incident Summary</h4>
          </div>
          <p className="text-foreground leading-relaxed">{report.Summary}</p>
          <p className="mt-4 text-sm text-muted-foreground italic">
            This summary can be directly inserted into official incident reports and communications.
          </p>
        </div>
      </section>

      {/* Section 6: WHO World-Grounding Validation */}
      <section>
        <SectionHeader
          number={7}
          title="WHO World-Grounding Validation"
          subtitle="Real-world calibration using authoritative WHO disease outspread data"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass-card p-6 border-l-4 border-status-info bg-status-info/5">
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-6 h-6 text-status-info" />
              <h4 className="font-display font-semibold text-lg text-foreground">Authoritative Pathogen Context</h4>
            </div>
            {report.WHO_Grounding ? (
              <div className="space-y-3">
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground text-sm">Official Name</span>
                  <span className="font-semibold text-foreground">{report.WHO_Grounding.official_name}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground text-sm">ICD-10 Code</span>
                  <span className="font-mono text-foreground">{report.WHO_Grounding.icd10}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  <span className="font-bold">Registry Definition:</span> {report.WHO_Grounding.definition}
                </p>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-status-success/10 text-status-success text-[10px] font-bold mt-2">
                  <CheckCircle2 className="w-3 h-3" />
                  VERIFIED BY WHO HDX REGISTRY
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">
                No exact match found in WHO HDX Registry for this pathogen variant.
              </p>
            )}
          </div>

          <div className="glass-card p-6 border-l-4 border-primary bg-primary/5">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h4 className="font-display font-semibold text-lg text-foreground">Real-World Outbreak Benchmarks</h4>
            </div>
            {report.Real_World_Benchmarks && report.Real_World_Benchmarks.length > 0 ? (
              <div className="space-y-4">
                {report.Real_World_Benchmarks.map((bench: any, i: number) => (
                  <div key={i} className="text-sm border-b border-border/50 last:border-0 pb-3 last:pb-0">
                    <p className="font-bold text-foreground flex justify-between">
                      <span>{bench.country_extracted} ({bench.date_extracted})</span>
                      <span className="text-primary">{bench.virus_extracted}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Reported Cases: <span className="text-foreground font-medium">{bench.cases_extracted}</span> |
                      Deaths: <span className="text-status-error font-medium">{bench.deaths_extracted}</span>
                    </p>
                  </div>
                ))}
                <p className="text-[10px] text-muted-foreground italic mt-2">
                  Data derived via LLM-Ensemble analysis of official WHO Disease Outbreak News (DONs).
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">
                No recent real-world narrative benchmarks available for this specific bio-agent.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Section 7: Immediate Actions */}
      <section>
        <SectionHeader
          number={8}
          icon={AlertTriangle}
          title="Immediate Actions Required"
          subtitle="Critical steps to be taken immediately following this incident"
        />

        <div className="space-y-3">
          {report.Immediate_Action.map((action, i) => (
            <div
              key={i}
              className="glass-card p-4 border-l-4 border-status-warning bg-status-warning/5 animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-status-warning/20 flex items-center justify-center text-sm font-bold text-status-warning">
                  {i + 1}
                </span>
                <span className="text-foreground">{action}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Recommendations */}
      <section>
        <SectionHeader
          number={9}
          icon={Lightbulb}
          title="Preventive Action Recommendations"
          subtitle="Decision-support measures to prevent future incidents"
        />

        <div className="space-y-3">
          {report.Recommendations.map((rec, i) => (
            <div
              key={i}
              className="glass-card p-4 border-l-4 border-status-success bg-status-success/5 animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-status-success/20 flex items-center justify-center text-sm font-bold text-status-success">
                  {i + 1}
                </span>
                <span className="text-foreground">{rec}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Export Options */}
      <section className="pt-6 border-t border-border/50">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Download className="w-5 h-5 text-primary" />
          Export Options
        </h3>

        <div className="flex flex-wrap gap-3">
          <Button variant="glass" onClick={handleDownloadJSON} className="flex-1 sm:flex-none">
            <FileJson className="w-5 h-5" />
            Download Full Report (JSON)
          </Button>
          <Button variant="glass" onClick={handleDownloadTXT} className="flex-1 sm:flex-none">
            <FileText className="w-5 h-5" />
            Download Summary (TXT)
          </Button>
          <Button variant="outline" onClick={onReset} className="flex-1 sm:flex-none">
            <RotateCcw className="w-5 h-5" />
            Analyze New Incident
          </Button>
        </div>
      </section>
    </div>
  );
}
