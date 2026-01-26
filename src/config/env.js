require('dotenv').config();

const config = {
  port: process.env.PORT || 5656,
  nodeEnv: process.env.NODE_ENV || 'development',
  isDevelopment: (process.env.NODE_ENV || 'development') === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',
  
  database: {
    url: process.env.DATABASE_URL || null
  },
  
  auth: {
    jwtSecret: process.env.JWT_SECRET || null
  },
  
  cors: {
    allowedOrigins: process.env.ALLOWED_ORIGINS 
      ? process.env.ALLOWED_ORIGINS.split(',').map(origin => origin.trim())
      : ['*']
  }
};

const validateConfig = () => {
  const warnings = [];
  
  if (!process.env.PORT) {
    warnings.push('PORT not set, using default: 5656');
  }
  
  if (!process.env.NODE_ENV) {
    warnings.push('NODE_ENV not set, using default: development');
  }
  
  if (config.isProduction) {
    if (!process.env.JWT_SECRET) {
      warnings.push('⚠️  JWT_SECRET not set in production!');
    }
    
    if (config.cors.allowedOrigins.includes('*')) {
      warnings.push('⚠️  CORS allows all origins in production!');
    }
  }
  
  return warnings;
};

const warnings = validateConfig();
if (warnings.length > 0 && config.isDevelopment) {
  console.log('\n📋 Environment Configuration Warnings:');
  warnings.forEach(warning => console.log(`  - ${warning}`));
  console.log('');
}

module.exports = config;
