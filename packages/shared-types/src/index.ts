export interface Video {
  id: string;
  title: string;
  manifestUrl: string;
  createdAt: string;
}

export interface HealthResponse {
  status: 'ok' | 'degraded' | 'down';
  service: string;
  version: string;
  uptimeSeconds: number;
}
