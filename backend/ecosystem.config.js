module.exports = {
  apps: [
    {
      name: "ems-backend",
      script: "dist/server.js",
      cwd: "/home/ubuntu/Emp-lomaa/ems-be",
      env: {
        NODE_ENV: "production",
        PORT: 4000,
        DB_HOST: "emsdb.ci7swy464ssw.us-east-1.rds.amazonaws.com",
        DB_PORT: 5432,
        DB_USER: "postgres",
        DB_PASSWORD: "lomaaitsolutions",
        DB_NAME: "emsdb",
        FRONTEND_URL: "http://34.231.104.209"
      }
    }
  ]
};
