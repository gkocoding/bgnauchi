// All calls to the Django backend go through our own /api/bg proxy, so the browser never hits CORS.
export const API_BASE = "/api/bg";
