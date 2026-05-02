const LOG_API_URL =
  import.meta.env.VITE_LOG_API_URL ||
  "http://20.207.122.201/evaluation-service/logs";

const AUTH_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

const VALID_STACKS = ["frontend", "backend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];
const VALID_PACKAGES = [
  "api",
  "component",
  "hook",
  "page",
  "state",
  "style",
  "auth",
  "config",
  "middleware",
  "utils",
];

export async function Log(stack, level, packageName, message) {
  const payload = {
    stack: String(stack).toLowerCase(),
    level: String(level).toLowerCase(),
    package: String(packageName).toLowerCase(),
    message,
  };

  if (!VALID_STACKS.includes(payload.stack)) {
    return null;
  }

  if (!VALID_LEVELS.includes(payload.level)) {
    return null;
  }

  if (!VALID_PACKAGES.includes(payload.package)) {
    return null;
  }

  if (!AUTH_TOKEN) {
    return null;
  }

  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AUTH_TOKEN}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Log API failed with status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return null;
  }
}
