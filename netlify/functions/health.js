exports.handler = async () => ({
  statusCode: 200,
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ app: "DEMOPOST", status: "ok", note: "Backend function is reachable." })
});
