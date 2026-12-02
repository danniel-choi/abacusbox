import { error, getD1Binding, isMissingTableError, json, requireAdmin, serviceUnavailable } from "../../_lib/http.js";

const TOPICS = [
  { key: "widget", label: "계산기 위젯·맞춤 도구" },
  { key: "template", label: "사업자용 계산 템플릿" },
  { key: "partnership", label: "콘텐츠·제휴 검토" }
];

const SOURCES = [
  { key: "business_hub", label: "사업자 허브" },
  { key: "widget_demo", label: "위젯 데모" },
  { key: "template_page", label: "템플릿 페이지" },
  { key: "calculator_page", label: "계산기 페이지" },
  { key: "contact_direct", label: "직접 문의" }
];

export async function onRequestGet(context) {
  if (!(await requireAdmin(context.request, context.env))) {
    return error("Unauthorized", 401);
  }

  try {
    const db = getD1Binding(context.env);
    if (!db) throw new Error("D1 binding is unavailable");
    const result = await db.prepare(`
      SELECT lead_topic, COUNT(*) AS count, MAX(created_at) AS latest_at
      FROM posts
      WHERE type = 'community'
        AND board = 'qna'
        AND slug LIKE 'contact-%'
        AND lead_topic IN ('widget', 'template', 'partnership')
      GROUP BY lead_topic
    `).all();

    const byTopic = new Map((result.results || []).map((row) => [row.lead_topic, row]));
    const items = TOPICS.map((topic) => {
      const row = byTopic.get(topic.key);
      return { ...topic, count: Number(row?.count || 0), latest_at: row?.latest_at || null };
    });
    const sourceResult = await db.prepare(`
      SELECT COALESCE(lead_source, 'contact_direct') AS lead_source, COUNT(*) AS count, MAX(created_at) AS latest_at
      FROM posts
      WHERE type = 'community'
        AND board = 'qna'
        AND slug LIKE 'contact-%'
        AND lead_topic IN ('widget', 'template', 'partnership')
      GROUP BY COALESCE(lead_source, 'contact_direct')
    `).all();
    const bySource = new Map((sourceResult.results || []).map((row) => [row.lead_source, row]));
    const sources = SOURCES.map((source) => {
      const row = bySource.get(source.key);
      return { ...source, count: Number(row?.count || 0), latest_at: row?.latest_at || null };
    });
    return json({ total: items.reduce((sum, item) => sum + item.count, 0), items, sources });
  } catch (cause) {
    if (!isMissingTableError(cause) && !String(cause?.message || cause).includes("D1 binding is unavailable")) throw cause;
    return serviceUnavailable("Business lead summary is unavailable until D1 migrations are applied.");
  }
}
