// Placeholder until Auth.js is configured (docs/PLAN.md Phase 6).
function notImplemented() {
  return Response.json({ error: "Not implemented" }, { status: 501 });
}

export { notImplemented as GET, notImplemented as POST };
