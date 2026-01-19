import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Search, FileText, Sparkles, Upload } from 'lucide-react';
import { sampleIncidents } from '@/data/mockData';

interface IncidentFormProps {
  onAnalyze: (text: string) => void;
  isLoading?: boolean;
}

export function IncidentForm({ onAnalyze, isLoading }: IncidentFormProps) {
  const [incidentText, setIncidentText] = useState('');
  const [showSamples, setShowSamples] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (incidentText.trim()) {
      onAnalyze(incidentText);
    }
  };

  const handleSampleSelect = (text: string) => {
    setIncidentText(text);
    setShowSamples(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setIncidentText(text);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Textarea
            value={incidentText}
            onChange={(e) => setIncidentText(e.target.value)}
            placeholder="Paste the free-text incident report here... The system will extract all relevant information automatically."
            className="min-h-[180px] bg-card/50 backdrop-blur-sm border-border/50 resize-none text-base leading-relaxed focus:border-primary/50 focus:ring-primary/20 transition-all duration-300"
          />
          <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
            {incidentText.length} characters
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            type="submit"
            variant="hero"
            size="lg"
            disabled={!incidentText.trim() || isLoading}
            className="flex-1 sm:flex-none"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Analyze Incident
              </>
            )}
          </Button>

          <div className="relative flex-1 sm:flex-none">
            <input
              type="file"
              accept=".txt,.csv,.log"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              title="Upload incident report file"
            />
            <Button
              type="button"
              variant="glass"
              size="lg"
              className="w-full"
            >
              <Upload className="w-5 h-5" />
              Upload File
            </Button>
          </div>

          <Button
            type="button"
            variant="glass"
            size="lg"
            onClick={() => setShowSamples(!showSamples)}
            className="flex-1 sm:flex-none"
          >
            <FileText className="w-5 h-5" />
            View Samples
          </Button>
        </div>
      </form>

      {/* Sample Incidents */}
      {showSamples && (
        <div className="animate-fade-in-up space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Sample Incidents for Testing
          </h4>
          <div className="grid gap-3">
            {sampleIncidents.map((sample, index) => (
              <button
                key={index}
                onClick={() => handleSampleSelect(sample.text)}
                className="glass-card-hover p-4 text-left group"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {sample.title}
                    </h5>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {sample.text}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
