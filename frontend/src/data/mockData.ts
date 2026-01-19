import { IncidentReport, TopicInfo, DashboardMetrics, ChartDataPoint, TimeSeriesDataPoint } from '@/types/incident';

export const sampleIncidents = [
  {
    title: "Needle-stick Injury (High Risk)",
    text: `Researcher injured by contaminated pipette tip during disposal in BSL-2 lab while handling E. coli samples. The researcher was wearing only a single glove and was rushing to complete the procedure. A sharp was protruding from the disposal container causing the needle-stick injury.`
  },
  {
    title: "Spill Incident (Critical)",
    text: `Major spill of Mycobacterium tuberculosis culture in BSL-3 facility. The centrifuge malfunctioned during operation causing tube breakage. Immediate containment procedures were activated. All personnel were wearing proper PPE including respirators.`
  },
  {
    title: "Minor Incident (Low Risk)",
    text: `Minor spill of BSL-1 E. coli culture in teaching laboratory. Student accidentally knocked over flask while reaching for equipment. Proper cleanup procedures followed immediately. No exposure risk.`
  }
];

export const mockIncidentReport: IncidentReport = {
  Incident_ID: "INC-2024-00142",
  Severity_Level: "High",
  Risk_Level: "High",
  PPE_Compliance: "No - Improper glove usage",
  Incident_Type: "Sharps Injury",
  Bio_Agent: "E. coli (BSL-2)",
  Equipment_Involved: "Pipette tips, Sharps container",
  BSL_Level: "BSL-2",
  Exposure_Type: "Percutaneous",
  Root_Cause: "Improper PPE Usage",
  Contributing_Factors: [
    "Time pressure leading to rushing",
    "Single glove instead of double gloving",
    "Overfilled sharps container",
    "Insufficient supervision during procedure"
  ],
  Compliance_Violated: "SOP-BIO-023: PPE Requirements for BSL-2 Operations",
  Cluster: "Sharps-Related Injuries",
  Topic_ID: 3,
  Timestamp_Analyzed: new Date().toISOString(),
  Summary: "A researcher sustained a needle-stick injury from a contaminated pipette tip while working in a BSL-2 laboratory handling E. coli samples. The incident occurred due to improper PPE usage (single glove) and rushing to complete the procedure. An overfilled sharps container with protruding sharps directly contributed to the injury.",
  Immediate_Action: [
    "Provide first aid and wound decontamination",
    "Report to occupational health immediately",
    "Document incident in biosafety log",
    "Secure and properly dispose of contaminated materials",
    "Initiate post-exposure monitoring protocol"
  ],
  Recommendations: [
    "Implement mandatory double-gloving for all BSL-2 procedures",
    "Install sharps container fill-level indicators",
    "Conduct refresher training on proper PPE protocols",
    "Review workload to reduce time pressure on researchers",
    "Increase frequency of sharps container replacement"
  ]
};

export const dashboardMetrics: DashboardMetrics = {
  totalIncidents: 247,
  highSeverity: 42,
  nonCompliantPPE: 68,
  bsl3Incidents: 23
};

export const severityDistribution: ChartDataPoint[] = [
  { name: 'Low', value: 124, color: 'hsl(142 71% 45%)' },
  { name: 'Medium', value: 81, color: 'hsl(38 92% 50%)' },
  { name: 'High', value: 42, color: 'hsl(0 84% 60%)' }
];

export const rootCauseData: ChartDataPoint[] = [
  { name: 'Improper PPE Usage', value: 68 },
  { name: 'Equipment Failure', value: 45 },
  { name: 'Procedural Error', value: 52 },
  { name: 'Training Gap', value: 38 },
  { name: 'Environmental Factor', value: 24 },
  { name: 'Human Error', value: 20 }
];

export const trendData: TimeSeriesDataPoint[] = [
  { date: '2024-01', count: 18 },
  { date: '2024-02', count: 22 },
  { date: '2024-03', count: 15 },
  { date: '2024-04', count: 28 },
  { date: '2024-05', count: 20 },
  { date: '2024-06', count: 25 },
  { date: '2024-07', count: 19 },
  { date: '2024-08', count: 32 },
  { date: '2024-09', count: 24 },
  { date: '2024-10', count: 21 },
  { date: '2024-11', count: 14 },
  { date: '2024-12', count: 9 }
];

export const topicData: TopicInfo[] = [
  { Topic: 0, Count: 45, Name: '0_spill_contamination_culture_decontamination' },
  { Topic: 1, Count: 38, Name: '1_sharps_needle_injury_disposal' },
  { Topic: 2, Count: 32, Name: '2_centrifuge_equipment_malfunction_breakage' },
  { Topic: 3, Count: 28, Name: '3_ppe_glove_protection_compliance' },
  { Topic: 4, Count: 25, Name: '4_exposure_aerosol_inhalation_respiratory' },
  { Topic: 5, Count: 22, Name: '5_containment_breach_seal_failure' },
  { Topic: 6, Count: 18, Name: '6_training_procedure_protocol_sop' },
  { Topic: 7, Count: 15, Name: '7_waste_disposal_biohazard_container' },
  { Topic: 8, Count: 12, Name: '8_autoclave_sterilization_temperature' },
  { Topic: 9, Count: 8, Name: '9_animal_bite_scratch_handler' },
  { Topic: -1, Count: 4, Name: '-1_outlier' }
];
