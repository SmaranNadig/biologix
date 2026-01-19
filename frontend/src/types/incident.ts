export type SeverityLevel = 'Low' | 'Medium' | 'High';
export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type BSLLevel = 'BSL-1' | 'BSL-2' | 'BSL-3' | 'BSL-4';

export interface IncidentReport {
  Incident_ID: string;
  Severity_Level: SeverityLevel;
  Risk_Level: RiskLevel;
  PPE_Compliance: string;
  Incident_Type: string;
  Bio_Agent: string;
  Equipment_Involved: string;
  BSL_Level: BSLLevel;
  Exposure_Type: string;
  Root_Cause: string;
  Contributing_Factors: string[];
  Compliance_Violated: string;
  Cluster: string;
  Topic_ID?: number;
  Timestamp_Analyzed: string;
  Summary: string;
  Immediate_Action: string[];
  Recommendations: string[];
  WHO_Grounding?: {
    official_name: string;
    icd10: string;
    definition: string;
    is_who_monitored: boolean;
  };
  Real_World_Benchmarks?: any[];
  Compliance_Check?: {
    status: string;
    required_level: string;
    reported_level: string;
    risk: string;
    mitigation: string;
  };
  Trend_Analysis?: {
    detected_pattern: string;
    trend_direction: string;
    data_confidence: string;
    alert_triggered: string;
  };
}

export interface TopicInfo {
  Topic: number;
  Count: number;
  Name: string;
  Percentage?: string;
}

export interface DashboardMetrics {
  totalIncidents: number;
  highSeverity: number;
  nonCompliantPPE: number;
  bsl3Incidents: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface TimeSeriesDataPoint {
  date: string;
  count: number;
}
