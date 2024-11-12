exports.config = {
  app_name: [process.env.NEW_RELIC_APP_NAME], // Replace with your app name
  license_key: process.env.NEW_RELIC_LICENSE_KEY, // Replace with your New Relic license key
  logging: {
    level: "info", // Log level: 'trace', 'debug', 'info', 'warn', 'error', 'fatal'
    filepath: "stdout", // Log file destination: 'stdout' or 'stderr'
  },
  distributed_tracing: {
    enabled: true, // Enable distributed tracing if needed
  },
  logs: {
    forward: true, // Forward logs to New Relic
  },
  application_logging: {
    forwarding: {
      enabled: true,
    },
  },
};
