const API_BASE_URL = 'http://localhost:8000';

export async function analyzeIncident(text: string) {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) throw new Error('Analysis failed');
  return response.json();
}

export async function fetchDashboardMetrics() {
  const response = await fetch(`${API_BASE_URL}/analytics/metrics`);
  if (!response.ok) throw new Error('Failed to fetch metrics');
  return response.json();
}

export async function fetchSeverityDistribution() {
  const response = await fetch(`${API_BASE_URL}/analytics/severity-distribution`);
  if (!response.ok) throw new Error('Failed to fetch severity distribution');
  return response.json();
}

export async function fetchRootCauses() {
  const response = await fetch(`${API_BASE_URL}/analytics/root-causes`);
  if (!response.ok) throw new Error('Failed to fetch root causes');
  return response.json();
}

export async function fetchTrends() {
  const response = await fetch(`${API_BASE_URL}/analytics/trends`);
  if (!response.ok) throw new Error('Failed to fetch trends');
  return response.json();
}

export async function fetchTopicInfo() {
  const response = await fetch(`${API_BASE_URL}/topics/info`);
  if (!response.ok) throw new Error('Failed to fetch topic info');
  return response.json();
}

export async function fetchGroundingStats() {
  const response = await fetch(`${API_BASE_URL}/analytics/grounding-stats`);
  if (!response.ok) throw new Error('Failed to fetch grounding stats');
  return response.json();
}

export async function uploadUserData(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch(`${API_BASE_URL}/analytics/upload`, {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Upload failed');
  }
  
  return response.json();
}

export async function clearUserData() {
  const response = await fetch(`${API_BASE_URL}/analytics/upload`, {
    method: 'DELETE',
  });
  
  if (!response.ok) throw new Error('Failed to clear data');
  return response.json();
}

export async function fetchDataSourceInfo() {
  const response = await fetch(`${API_BASE_URL}/analytics/data-source-info`);
  if (!response.ok) throw new Error('Failed to fetch data source info');
  return response.json();
}

