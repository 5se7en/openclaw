import { createSubsystemLogger } from "../logging/subsystem.js";

const log = createSubsystemLogger("agent/turn-trace");

/** 公共前缀，便于 grep 过滤，例如: grep "OpenClaw 对话追踪" */
export const TURN_TRACE_PREFIX = "[OpenClaw 对话追踪] ";

function envFlag(name: string): boolean {
  const raw = process.env[name];
  if (!raw) {
    return false;
  }
  const normalized = raw.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes" || normalized === "on";
}

export function isTurnTraceEnabled(): boolean {
  // return true;
  return envFlag("OPENCLAW_TURN_TRACE");
}

/**
 * Full I/O trace can be extremely large. Keep it behind a separate switch.
 * When enabled, both tool args/results and LLM input/output are logged.
 */
export function isTurnTraceIoEnabled(): boolean {
  // return true;
  return envFlag("OPENCLAW_TURN_TRACE_IO");
}

export function truncateForLog(value: string, maxChars: number): string {
  if (value.length <= maxChars) {
    return value;
  }
  const head = value.slice(0, Math.max(0, maxChars - 40));
  return `${head}\n… (已截断，共 ${value.length} 字符)`;
}

export function safeJson(value: unknown, maxChars: number): string {
  let json = "";
  try {
    json = JSON.stringify(value);
  } catch (err) {
    json = JSON.stringify({ error: "json_stringify_failed", message: String(err) });
  }
  return truncateForLog(json, maxChars);
}

export type TurnTraceLlmCall = {
  index: number;
  provider?: string;
  model?: string;
  // Keep both raw and summarized forms available to callers.
  input?: unknown;
  output?: unknown;
  startedAt: number;
  durationMs?: number;
  error?: string;
};

export type TurnTraceSummary = {
  runId: string;
  sessionId: string;
  sessionKey?: string;
  provider?: string;
  model?: string;
  llmCalls: number;
  tools: number;
  skills: number;
  ok: boolean;
  durationMs?: number;
};

export function logTurnTraceSummary(summary: TurnTraceSummary): void {
  const status = summary.ok ? "成功" : "失败";
  const ioHint =
    summary.llmCalls > 0 && !isTurnTraceIoEnabled()
      ? " （完整请求/响应需设置 OPENCLAW_TURN_TRACE_IO=1）"
      : "";
  log.info(
    `${TURN_TRACE_PREFIX}本轮对话处理完成 状态=${status} runId=${summary.runId} sessionId=${summary.sessionId}` +
      `${summary.sessionKey ? ` sessionKey=${summary.sessionKey}` : ""} ` +
      `模型=${summary.provider ?? "?"}/${summary.model ?? "?"} ` +
      `大模型调用=${summary.llmCalls}次 工具调用=${summary.tools}次 技能=${summary.skills}个` +
      `${typeof summary.durationMs === "number" ? ` 耗时=${summary.durationMs}ms` : ""}${ioHint}`,
  );
}
