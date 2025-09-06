const safeParseInt = (value?: string) => {
  try {
    if (!value || typeof value !== "string") return value;

    return parseInt(value);
  } catch (e) {
    console.log(e);
    return value;
  }
};

export const settings = {
  port: safeParseInt(process.env["PORT"]) || 3000,
  environment: process.env["NODE_ENV"] || "development",
  backend: {
    baseUrl: process.env["BACKEND_BASE_URL"] || "http://localhost:8000",
    auth: {
      apiKey: process.env["BACKEND_API_KEY"] || "strongkey",
      headerName: process.env["BACKEND_API_KEY_HEADER_NAME"] || "X-api-key",
    },
  },
};
