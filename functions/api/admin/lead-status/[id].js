import { error, getD1Binding, isMissingTableError, json, readJson, requireAdmin, serviceUnavailable } from "../../../_lib/http.js";

const LEAD_STATUSES = new Set(["new", "reviewing", "won", "closed"]);

export async function onRequestPatch(context) {
  if (!(await requireAdmin(context.request, context.env))) {
    return error("Unauthorized", 401);
  }

  const postId = Number(context.params?.id);
  if (!Number.isFinite(postId)) return error("id is required", 400);

  const payload = await readJson(context.request);
  const leadStatus = String(payload?.lead_status || "").trim();
  if (!LEAD_STATUSES.has(leadStatus)) return error("invalid lead_status", 400);

  try {
    const db = getD1Binding(context.env);
    if (!db) throw new Error("D1 binding is unavailable");

    const result = await db.prepare(`
      UPDATE posts
      SET lead_status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
        AND lead_topic IN ('widget', 'template', 'partnership')
    `).bind(leadStatus, postId).run();

    if (!result.meta?.changes) return error("Business lead not found", 404);
    return json({ ok: true, id: postId, lead_status: leadStatus });
  } catch (cause) {
    if (!isMissingTableError(cause) && !String(cause?.message || cause).includes("D1 binding is unavailable")) throw cause;
    return serviceUnavailable("Lead status is unavailable until D1 migrations are applied.");
  }
}
