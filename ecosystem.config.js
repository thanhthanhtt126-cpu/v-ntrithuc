module.exports = {
  apps: [
    {
      name: 'vuon-tri-thuc',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
};
