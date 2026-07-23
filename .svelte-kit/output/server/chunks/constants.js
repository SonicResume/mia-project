const APP_NAME = "Justice On Call AI";
const WEBUI_BASE_URL = ``;
const WEBUI_API_BASE_URL = `${WEBUI_BASE_URL}/api/v1`;
const AUDIO_API_BASE_URL = `${WEBUI_BASE_URL}/api/v1/audio`;
const RETRIEVAL_API_BASE_URL = `${WEBUI_BASE_URL}/api/v1/retrieval`;
const WEBUI_VERSION = "0.9.6";
const WEBUI_BUILD_HASH = "dev-build";
const DEFAULT_CAPABILITIES = {
  file_context: true,
  vision: true,
  file_upload: true,
  web_search: true,
  image_generation: true,
  code_interpreter: true,
  terminal: true,
  citations: true,
  status_updates: true,
  usage: void 0,
  builtin_tools: true
};
export {
  AUDIO_API_BASE_URL as A,
  DEFAULT_CAPABILITIES as D,
  RETRIEVAL_API_BASE_URL as R,
  WEBUI_API_BASE_URL as W,
  WEBUI_BASE_URL as a,
  WEBUI_BUILD_HASH as b,
  WEBUI_VERSION as c,
  APP_NAME as d
};
//# sourceMappingURL=constants.js.map
