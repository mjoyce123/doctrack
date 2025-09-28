module.exports = {
  apps: [
    {
      name: "psu_doc_track",
      script: "npm",
      args: "run start",
      env: {
        NODE_ENV: "production",
        ENV_VAR1: "environment-variable",
      }
    }
  ]
}