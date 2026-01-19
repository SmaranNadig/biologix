import { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { IncidentForm } from '@/components/incident/IncidentForm';
import { AnalysisResult } from '@/components/incident/AnalysisResult';
import { IncidentReport } from '@/types/incident';
import { FlaskConical, Layers, Target, Shield, TrendingUp, FileText, Lightbulb } from 'lucide-react';
import { analyzeIncident } from '@/lib/api';
import { toast } from 'sonner';

const features = [
  { icon: Layers, title: 'Structured Extraction', description: 'Automatic data extraction from narrative' },
  { icon: Target, title: 'Root Cause Analysis', description: 'AI-powered risk interpretation' },
  { icon: Shield, title: 'Compliance Check', description: 'Safety verification protocols' },
  { icon: TrendingUp, title: 'Pattern Discovery', description: 'Trend and cluster identification' },
  { icon: FileText, title: 'Human Summary', description: 'Executive-ready reports' },
  { icon: Lightbulb, title: 'Recommendations', description: 'Preventive action guidance' },
];

export default function IncidentAnalysis() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<IncidentReport | null>(null);

  const handleAnalyze = async (text: string) => {
    setIsLoading(true);
    try {
      const data = await analyzeIncident(text);
      setReport(data);
      toast.success('Incident analyzed successfully');
    } catch (error) {
      console.error('Error analyzing incident:', error);
      toast.error('Failed to analyze incident. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <FlaskConical className="w-4 h-4" />
            AI-Powered Analysis
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Comprehensive Incident<br />
            <span className="text-gradient">Report Analysis</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform unstructured incident narratives into actionable, structured biosafety intelligence.
          </p>
        </div>

        {/* Features Grid */}
        {!report && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-card-hover p-4 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {!report ? (
            <div className="glass-card p-8 animate-scale-in">
              <IncidentForm onAnalyze={handleAnalyze} isLoading={isLoading} />
            </div>
          ) : (
            <AnalysisResult report={report} onReset={handleReset} />
          )}
        </div>
      </div>
    </PageLayout>
  );
}
