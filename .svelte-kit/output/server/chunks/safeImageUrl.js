import { a as WEBUI_BASE_URL } from "./constants.js";
const PLACEHOLDER_IMAGE = "/favicon.png";
function safeImageUrl(url) {
  if (!url || url === "") {
    return `${WEBUI_BASE_URL}${PLACEHOLDER_IMAGE}`;
  }
  if (url.startsWith(WEBUI_BASE_URL) || url.startsWith("https://www.gravatar.com/avatar/") || url.startsWith("data:") || url.startsWith("/")) {
    return url;
  }
  return `${WEBUI_BASE_URL}${PLACEHOLDER_IMAGE}`;
}
export {
  safeImageUrl as s
};
//# sourceMappingURL=safeImageUrl.js.map
