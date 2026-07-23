import { W as WEBUI_API_BASE_URL } from "./constants.js";
const getTerminalServers = async (token) => {
  const res = await fetch(`${WEBUI_API_BASE_URL}/terminals/`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).catch(() => null);
  if (!res || !res.ok) return [];
  return res.json().catch(() => []);
};
const listFiles = async (baseUrl, apiKey, path = "/", sessionId) => {
  const url = `${baseUrl.replace(/\/$/, "")}/files/list?directory=${encodeURIComponent(path)}`;
  const headers = { Authorization: `Bearer ${apiKey}` };
  if (sessionId) headers["X-Session-Id"] = sessionId;
  const res = await fetch(url, { headers }).then(async (res2) => {
    if (!res2.ok) throw await res2.json();
    return res2.json();
  }).catch((err) => {
    return null;
  });
  return res?.entries ?? null;
};
const readFile = async (baseUrl, apiKey, path, sessionId) => {
  const url = `${baseUrl.replace(/\/$/, "")}/files/read?path=${encodeURIComponent(path)}`;
  const headers = { Authorization: `Bearer ${apiKey}` };
  if (sessionId) headers["X-Session-Id"] = sessionId;
  const res = await fetch(url, { headers }).catch((err) => {
    return null;
  });
  if (!res || !res.ok) return null;
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.startsWith("image/") || contentType.startsWith("application/octet")) {
    return `[Binary file: ${contentType}]`;
  }
  const json = await res.json().catch(() => null);
  return json?.content ?? null;
};
const downloadFileBlob = async (baseUrl, apiKey, path, sessionId) => {
  const url = `${baseUrl.replace(/\/$/, "")}/files/view?path=${encodeURIComponent(path)}`;
  const headers = { Authorization: `Bearer ${apiKey}` };
  if (sessionId) headers["X-Session-Id"] = sessionId;
  const res = await fetch(url, { headers }).catch(() => null);
  if (!res || !res.ok) return null;
  const filename = path.split("/").pop() ?? "file";
  const blob = await res.blob();
  return { blob, filename };
};
const archiveFromTerminal = async (baseUrl, apiKey, paths, sessionId) => {
  const url = `${baseUrl.replace(/\/$/, "")}/files/archive`;
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json"
  };
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ paths })
  }).catch(() => null);
  if (!res || !res.ok) return null;
  const disposition = res.headers.get("content-disposition") ?? "";
  const match = disposition.match(/filename="?([^"]+)"?/);
  const filename = match?.[1] ?? "download.zip";
  const blob = await res.blob();
  return { blob, filename };
};
const uploadToTerminal = async (baseUrl, apiKey, directory, file, sessionId) => {
  const url = `${baseUrl.replace(/\/$/, "")}/files/upload?directory=${encodeURIComponent(directory)}`;
  const body = new FormData();
  body.append("file", file);
  const headers = { Authorization: `Bearer ${apiKey}` };
  if (sessionId) headers["X-Session-Id"] = sessionId;
  const res = await fetch(url, {
    method: "POST",
    headers,
    body
  }).then(async (res2) => {
    if (!res2.ok) throw await res2.json();
    return res2.json();
  }).catch((err) => {
    return null;
  });
  return res;
};
const setCwd = async (baseUrl, apiKey, path, sessionId) => {
  const url = `${baseUrl.replace(/\/$/, "")}/files/cwd`;
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json"
  };
  if (sessionId) headers["X-Session-Id"] = sessionId;
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ path })
  }).then(async (res2) => {
    if (!res2.ok) throw await res2.json();
    return res2.json();
  }).catch((err) => {
    return null;
  });
  return res;
};
const moveEntry = async (baseUrl, apiKey, source, destination, sessionId) => {
  const url = `${baseUrl.replace(/\/$/, "")}/files/move`;
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json"
  };
  if (sessionId) headers["X-Session-Id"] = sessionId;
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ source, destination })
  }).then(async (res2) => {
    if (!res2.ok) throw await res2.json();
    return res2.json();
  }).catch((err) => {
    return { error: err?.detail ?? "Move failed" };
  });
  return res;
};
const getListeningPorts = async (baseUrl, apiKey) => {
  const url = `${baseUrl.replace(/\/$/, "")}/ports`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${apiKey}` }
  }).catch(() => null);
  if (!res || !res.ok) return [];
  const json = await res.json().catch(() => null);
  return json?.ports ?? [];
};
const getPortProxyUrl = (baseUrl, port, path = "") => {
  return `${baseUrl.replace(/\/$/, "")}/proxy/${port}/${path}`;
};
export {
  getListeningPorts as a,
  getPortProxyUrl as b,
  archiveFromTerminal as c,
  downloadFileBlob as d,
  getTerminalServers as g,
  listFiles as l,
  moveEntry as m,
  readFile as r,
  setCwd as s,
  uploadToTerminal as u
};
//# sourceMappingURL=index10.js.map
