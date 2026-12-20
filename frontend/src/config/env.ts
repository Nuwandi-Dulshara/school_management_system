export const appEnv = {
  appName: import.meta.env.VITE_APP_NAME?.trim() || 'EduSphere',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL?.trim() || 'http://localhost:8080/api/v1',
  isDev: import.meta.env.DEV,
} as const;

