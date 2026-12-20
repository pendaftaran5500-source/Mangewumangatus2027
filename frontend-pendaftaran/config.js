window.EVENT_CONFIG = {
  EVENT_NAME: "Mangewumangatus 2027",
  EVENT_YEAR: 2027,
  API_BASE_URL: "https://api-mangewumangatus.pendaftaran-5500.workers.dev",
  ENDPOINTS: {
    CONFIG: "/api/config",
    REGISTER: "/api/register"
  },
  UPLOAD: {
    MAX_IMAGE_MB: 5,
    ALLOWED_PROOF_TYPES: ["image/jpeg", "image/png", "application/pdf"]
  }
};

function apiUrl(path) {
  const base = (window.EVENT_CONFIG?.API_BASE_URL || "").replace(/\/+$/, "");
  return `${base}${path}`;
}
