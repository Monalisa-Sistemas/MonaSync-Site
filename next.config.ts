export default {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/MonaSync-Site" : "",
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
};
