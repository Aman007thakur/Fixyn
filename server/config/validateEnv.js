const validateEnv = (env = process.env) => {
  const errors = [];

  // Required environment variables
  const requiredVariables = ['MONGO_URI', 'JWT_SECRET'];

  for (const variable of requiredVariables) {
    if (!env[variable]?.trim()) {
      errors.push(`${variable} is required`);
    }
  }

  // Validate JWT secret
  if (
    env.JWT_SECRET &&
    (
      env.JWT_SECRET.length < 32 ||
      env.JWT_SECRET === 'replace_with_a_long_random_secret'
    )
  ) {
    errors.push('JWT_SECRET must be a strong, unique secret');
  }

  // Validate server port
  const port = Number(env.PORT || 5000);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push('PORT must be between 1 and 65535');
  }

  // Validate production configuration
  if (env.NODE_ENV === 'production' && !env.CLIENT_URL?.trim()) {
    errors.push('CLIENT_URL is required in production');
  }

  // Prevent startup if configuration is invalid
  if (errors.length > 0) {
    throw new Error(
      `Environment validation failed:\n- ${errors.join('\n- ')}`
    );
  }

  console.log('[Fixyn] Environment validation passed');
};

module.exports = validateEnv;