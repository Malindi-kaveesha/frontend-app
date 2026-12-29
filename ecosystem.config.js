module.exports = {
  apps: [
    {
      name: 'freightflow-frontend',
      script: 'npx',
      args: 'vite preview --host 0.0.0.0 --port 3000',
      cwd: __dirname,
      autorestart: true,
      max_memory_restart: '256M',
    },
  ],
};
