export default {
  apps: [
    {
      name: 'Yohaku',
      script: './server.js',
      // type: 'module', // 这一行在 ESM 环境下其实可以省略，PM2 会自动识别
      cwd: process.cwd(), // __dirname 在 ESM 中不可用，直接用 process.cwd() 即可
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '180M',
      env: {
        NODE_ENV: 'production',
        HOSTNAME: '0.0.0.0',
        PORT: process.env.PORT || 2323,
      },
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true,
    },
  ],
};
