import { f as fallback, b as attr_class, c as clsx, j as slot, d as bind_props, g as getContext, a as attr, s as store_get, u as unsubscribe_stores, i as stringify, e as escape_html, l as attr_style, h as ensure_array_like, J as getAllContexts, x as derived, I as on, t as spread_props, y as props_id, n as attributes, H as element } from "./root.js";
import { o as onDestroy, m as mount, u as unmount, t as tick } from "./index-server.js";
import { marked } from "marked";
import { B as renderVegaVisualization, C as unescapeHtml, D as initMermaid, E as renderMermaidDiagram, F as decodeString, G as markedKatexExtension, H as markedExtension, I as replaceTokens, J as processResponseContent } from "./index2.js";
import { e as settings, i as config, q as channels, m as models, u as user } from "./index3.js";
import { decode } from "html-entities";
import fileSaver from "file-saver";
import { a as WEBUI_BASE_URL } from "./constants.js";
import hljs from "highlight.js";
import "./Toaster.svelte_svelte_type_style_lang.js";
/* empty css                */
import equal from "fast-deep-equal";
import "./codemirror.js";
import { basicSetup, EditorView } from "codemirror";
import { keymap, placeholder } from "@codemirror/view";
import { Compartment } from "@codemirror/state";
import { acceptCompletion } from "@codemirror/autocomplete";
import { indentWithTab } from "@codemirror/commands";
import { indentUnit } from "@codemirror/language";
import { languages } from "@codemirror/language-data";
import DOMPurify from "dompurify";
import "panzoom";
import { T as Tooltip } from "./Tooltip.js";
import { C as Clipboard } from "./Clipboard.js";
import { D as Download, C as ChevronDown } from "./Download.js";
import { h as html } from "./ConfirmDialog.js";
import "@sveltejs/kit/internal";
import "./exports.js";
import "./utils2.js";
import "@sveltejs/kit/internal/server";
import "./state.svelte.js";
import { s as safeImageUrl } from "./safeImageUrl.js";
import { X as XMark } from "./XMark.js";
import { i as isBrowser, d as afterSleep, e as afterTick, f as isElementOrSVGElement, D as DOMContext, h as isHTMLElement, j as contains, c as useId, k as isIOS, F as FloatingContentState, L as LinkPreviewContentState, l as getFloatingContentCSSVars, m as Link_preview, n as Link_preview_trigger, U as UserStatusLinkPreview } from "./Badge.js";
import { C as Context, h as boxWith, w as watch, e as createBitsAttrs, n as noop, u as executeCallbacks, v as ESCAPE, s as simpleBox, x as composeHandlers, y as SvelteMap, m as mergeProps, g as createId } from "./create-id.js";
import "clsx";
import { tabbable, focusable, isFocusable } from "tabbable";
import { C as ChevronUp, a as Collapsible } from "./Collapsible.js";
import { v4 } from "uuid";
import { S as Spinner } from "./Spinner.js";
import { a as CheckCircle, D as DocumentDuplicate } from "./CheckCircle.js";
function PanzoomContainer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let className = fallback($$props["className"], "");
    let options = fallback($$props["options"], () => ({}), true);
    const reset = () => {
    };
    $$renderer2.push(`<div${attr_class(clsx(className))}><!--[-->`);
    slot($$renderer2, $$props, "default", {}, null);
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { className, options, reset });
  });
}
function ImagePreview($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const { saveAs } = fileSaver;
    let show = fallback($$props["show"], false);
    let src = fallback($$props["src"], "");
    let alt = fallback($$props["alt"], "");
    getContext("i18n");
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        /* @__PURE__ */ console.log("Escape");
        show = false;
      }
    };
    onDestroy(() => {
      window.removeEventListener("keydown", handleKeyDown);
      show = false;
      document.body.style.overflow = "unset";
    });
    if (
      // NOTE: If multiple modals can stack in the future, direct "unset" may
      // re-enable page scroll too early. Consider a shared body-scroll lock manager.
      show
    ) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="modal fixed top-0 right-0 left-0 bottom-0 bg-black text-white w-full min-h-screen h-screen flex justify-center z-9999 overflow-hidden overscroll-contain"><div class="absolute left-0 w-full flex justify-between select-none z-20"><div><button class="p-5">`);
      XMark($$renderer2, { className: "size-6" });
      $$renderer2.push(`<!----></button></div> <div><button class="p-5 z-999"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-6 h-6"><path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z"></path><path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z"></path></svg></button></div></div> `);
      PanzoomContainer($$renderer2, {
        className: "flex h-full max-h-full justify-center items-center z-0",
        children: ($$renderer3) => {
          $$renderer3.push(`<img${attr("src", src)}${attr("alt", alt)} class="mx-auto h-full object-scale-down select-none" draggable="false"/>`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { show, src, alt });
  });
}
function Image($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let src = fallback($$props["src"], "");
    let alt = fallback($$props["alt"], "");
    let className = fallback($$props["className"], () => ` w-full ${store_get($$store_subs ??= {}, "$settings", settings)?.highContrastMode ?? false ? "" : "outline-hidden focus:outline-hidden"}`, true);
    let imageClassName = fallback($$props["imageClassName"], "rounded-lg");
    let dismissible = fallback($$props["dismissible"], false);
    let onDismiss = fallback($$props["onDismiss"], () => {
    });
    const i18n = getContext("i18n");
    let _src = "";
    let showImagePreview = false;
    _src = safeImageUrl(src.startsWith("/") ? `${WEBUI_BASE_URL}${src}` : src);
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      ImagePreview($$renderer3, {
        src: _src,
        alt,
        get show() {
          return showImagePreview;
        },
        set show($$value) {
          showImagePreview = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> <div class="relative group w-fit flex items-center"><button${attr_class(clsx(className))}${attr("aria-label", store_get($$store_subs ??= {}, "$i18n", i18n).t("Show image preview"))} type="button"><img${attr("src", _src)}${attr("alt", alt)}${attr_class(clsx(imageClassName))} draggable="false" data-cy="image"/></button> `);
      if (dismissible) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<div class="absolute -top-1 -right-1"><button${attr("aria-label", store_get($$store_subs ??= {}, "$i18n", i18n).t("Remove image"))} class="bg-white text-black border border-white rounded-full group-hover:visible invisible transition" type="button">`);
        XMark($$renderer3, { className: "size-4" });
        $$renderer3.push(`<!----></button></div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--></div>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { src, alt, className, imageClassName, dismissible, onDismiss });
  });
}
function Sparkles($$renderer, $$props) {
  let className = fallback($$props["className"], "w-4 h-4");
  let strokeWidth = fallback($$props["strokeWidth"], "1.5");
  $$renderer.push(`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"${attr("stroke-width", strokeWidth)} stroke="currentColor" aria-hidden="true"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
function Info($$renderer, $$props) {
  let className = fallback($$props["className"], "size-4");
  let strokeWidth = fallback($$props["strokeWidth"], "1.5");
  $$renderer.push(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"${attr("stroke-width", strokeWidth)} stroke="currentColor"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
const disableSingleTilde = {
  tokenizer: {
    del(src) {
      const doubleMatch = /^~~(?=\S)([\s\S]*?\S)~~/.exec(src);
      if (doubleMatch) {
        return {
          type: "del",
          raw: doubleMatch[0],
          text: doubleMatch[1],
          tokens: this.lexer.inlineTokens(doubleMatch[1])
        };
      }
      const singleMatch = /^~(?=\S)([\s\S]*?\S)~/.exec(src);
      if (singleMatch) {
        return {
          type: "text",
          raw: singleMatch[0],
          text: singleMatch[0]
          // include both tildes as literal text
        };
      }
      return false;
    }
  }
};
function escapeHtml$1(s) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}
function mentionStart(src) {
  return src.indexOf("<");
}
function mentionRenderer(token, options = {}) {
  const trigger = options.triggerChar ?? "@";
  const cls = options.className ?? "mention";
  const extra = options.extraAttrs ?? {};
  const attrs = Object.entries({
    class: cls,
    "data-type": "mention",
    "data-id": token.id,
    "data-mention-suggestion-char": trigger,
    ...extra
  }).map(([k, v]) => `${k}="${escapeHtml$1(String(v))}"`).join(" ");
  return `<span ${attrs}>${escapeHtml$1(trigger + token.label)}</span>`;
}
function mentionExtension(opts = {}) {
  const trigger = opts.triggerChar ?? "@";
  const re = new RegExp(`^<\\${trigger}([\\w.\\-:/]+)(?:\\|([^>]*))?>`);
  const snapshot = {
    triggerChar: trigger,
    className: opts.className,
    extraAttrs: opts.extraAttrs
  };
  return {
    name: "mention",
    level: "inline",
    start: mentionStart,
    tokenizer(src) {
      const m = re.exec(src);
      if (!m) return;
      const [, id, label] = m;
      return {
        type: "mention",
        raw: m[0],
        triggerChar: trigger,
        id,
        label: label && label.length > 0 ? label : id
      };
    },
    renderer(token) {
      return mentionRenderer(token, snapshot);
    }
  };
}
function colonFenceTokenizer(src) {
  const match = /^:::([\w-]+)[^\n]*\n([\s\S]*?)(?:\n:::(?:\s*(?:\n|$)))/.exec(src);
  if (match) {
    const fenceType = match[1];
    const text = match[2].trim();
    const raw = match[0];
    const tokens = [];
    this.lexer.blockTokens(text, tokens);
    return {
      type: "colonFence",
      raw,
      fenceType,
      text,
      tokens
    };
  }
}
function colonFenceStart(src) {
  const idx = src.match(/^:::\w/m);
  return idx ? idx.index : -1;
}
function colonFenceRenderer(token) {
  return `<div class="colon-fence colon-fence-${token.fenceType}">${token.text}</div>`;
}
function colonFenceExtension() {
  return {
    name: "colonFence",
    level: "block",
    start: colonFenceStart,
    tokenizer: colonFenceTokenizer,
    renderer: colonFenceRenderer
  };
}
function colonFenceExtension$1(options = {}) {
  return {
    extensions: [colonFenceExtension()]
  };
}
function CodeEditor($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let boilerplate = fallback($$props["boilerplate"], "");
    let value = fallback($$props["value"], "");
    let onSave = fallback($$props["onSave"], () => {
    });
    let onChange = fallback($$props["onChange"], () => {
    });
    let _value = "";
    const updateValue = () => {
      if (_value !== value) {
        findChanges(_value, value);
        _value = value;
      }
    };
    function findChanges(oldStr, newStr) {
      let start = 0;
      while (start < oldStr.length && start < newStr.length && oldStr[start] === newStr[start]) {
        start++;
      }
      if (oldStr === newStr) return [];
      let endOld = oldStr.length, endNew = newStr.length;
      while (endOld > start && endNew > start && oldStr[endOld - 1] === newStr[endNew - 1]) {
        endOld--;
        endNew--;
      }
      return [
        { from: start, to: endOld, insert: newStr.slice(start, endNew) }
      ];
    }
    let id = fallback($$props["id"], "");
    let lang = fallback($$props["lang"], "");
    const focus = () => {
    };
    let editorTheme = new Compartment();
    let editorLanguage = new Compartment();
    const getLang = async () => {
      const language = languages.find((l) => l.alias.includes(lang));
      return await language?.load();
    };
    const formatPythonCodeHandler = async () => {
      return false;
    };
    [
      basicSetup,
      keymap.of([{ key: "Tab", run: acceptCompletion }, indentWithTab]),
      indentUnit.of("    "),
      placeholder(store_get($$store_subs ??= {}, "$i18n", i18n).t("Enter your code here...")),
      EditorView.updateListener.of((e) => {
        if (e.docChanged) {
          _value = e.state.doc.toString();
          onChange(_value);
        }
      }),
      editorTheme.of([]),
      editorLanguage.of([])
    ];
    const setLanguage = async () => {
      await getLang();
    };
    onDestroy(() => {
    });
    if (value) {
      updateValue();
    }
    if (lang) {
      setLanguage();
    }
    $$renderer2.push(`<div${attr("id", `code-textarea-${stringify(
      // Check if html class has dark mode
      // python code editor, highlight python code
      // listen to html class changes this should fire only when dark mode is toggled
      // Format code when Ctrl + Shift + F is pressed
      // Must destroy EditorView so CodeMirror releases internal DOMObserver and DOM refs
      id
    )}`)} class="h-full w-full text-sm"></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      boilerplate,
      value,
      onSave,
      onChange,
      id,
      lang,
      focus,
      formatPythonCodeHandler
    });
  });
}
function Reset($$renderer, $$props) {
  let className = fallback($$props["className"], "size-4");
  let strokeWidth = fallback($$props["strokeWidth"], "2");
  $$renderer.push(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"${attr("stroke-width", strokeWidth)} stroke="currentColor"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
function SVGPanZoom($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const { saveAs } = fileSaver;
    const i18n = getContext("i18n");
    let className = fallback($$props["className"], "");
    let svg = fallback($$props["svg"], "");
    let content = fallback($$props["content"], "");
    $$renderer2.push(`<div${attr_class(`relative ${stringify(className)}`)}>`);
    PanzoomContainer($$renderer2, {
      className: "flex h-full max-h-full justify-center items-center",
      children: ($$renderer3) => {
        $$renderer3.push(`${html(DOMPurify.sanitize(svg, {
          USE_PROFILES: { svg: true, svgFilters: true },
          WHOLE_DOCUMENT: false,
          ADD_TAGS: ["style", "foreignObject"],
          ADD_ATTR: [
            "class",
            "style",
            "id",
            "data-*",
            "viewBox",
            "preserveAspectRatio",
            "markerWidth",
            "markerHeight",
            "markerUnits",
            "refX",
            "refY",
            "orient",
            "href",
            "xlink:href",
            "dominant-baseline",
            "text-anchor",
            "clipPathUnits",
            "filterUnits",
            "patternUnits",
            "patternContentUnits",
            "maskUnits",
            "role",
            "aria-label",
            "aria-labelledby",
            "aria-hidden",
            "tabindex"
          ],
          SANITIZE_DOM: true
        }))}`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!----> `);
    if (content) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="absolute top-2.5 right-2.5"><div class="flex gap-1">`);
      Tooltip($$renderer2, {
        content: store_get($$store_subs ??= {}, "$i18n", i18n).t("Download as SVG"),
        children: ($$renderer3) => {
          $$renderer3.push(`<button class="p-1.5 rounded-lg border border-gray-100 dark:border-none dark:bg-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800 transition">`);
          Download($$renderer3, { className: " size-4" });
          $$renderer3.push(`<!----></button>`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----> `);
      Tooltip($$renderer2, {
        content: store_get($$store_subs ??= {}, "$i18n", i18n).t("Reset view"),
        children: ($$renderer3) => {
          $$renderer3.push(`<button class="p-1.5 rounded-lg border border-gray-100 dark:border-none dark:bg-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800 transition">`);
          Reset($$renderer3, { className: " size-4" });
          $$renderer3.push(`<!----></button>`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----> `);
      Tooltip($$renderer2, {
        content: store_get($$store_subs ??= {}, "$i18n", i18n).t("Copy to clipboard"),
        children: ($$renderer3) => {
          $$renderer3.push(`<button class="p-1.5 rounded-lg border border-gray-100 dark:border-none dark:bg-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800 transition">`);
          Clipboard($$renderer3, { className: " size-4", strokeWidth: "1.5" });
          $$renderer3.push(`<!----></button>`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { className, svg, content });
  });
}
function ChevronUpDown($$renderer, $$props) {
  let className = fallback($$props["className"], "w-4 h-4");
  let strokeWidth = fallback($$props["strokeWidth"], "1.5");
  $$renderer.push(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"${attr("stroke-width", strokeWidth)} stroke="currentColor"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
function CodeBlock($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let id = fallback($$props["id"], "");
    let edit = fallback($$props["edit"], true);
    let onSave = fallback($$props["onSave"], (e) => {
    });
    let onUpdate = fallback($$props["onUpdate"], (e) => {
    });
    let onPreview = fallback($$props["onPreview"], (e) => {
    });
    let save = fallback($$props["save"], false);
    let run = fallback($$props["run"], true);
    let preview = fallback($$props["preview"], false);
    let collapsed = fallback($$props["collapsed"], false);
    let token = $$props["token"];
    let lang = fallback($$props["lang"], "");
    let code = fallback($$props["code"], "");
    let attributes2 = fallback($$props["attributes"], () => ({}), true);
    let className = fallback($$props["className"], "");
    let editorClassName = fallback($$props["editorClassName"], "");
    let stickyButtonsClassName = fallback($$props["stickyButtonsClassName"], "top-0");
    let _code = "";
    const updateCode = () => {
      _code = code;
    };
    let _token = null;
    let renderHTML = null;
    let renderError = null;
    let stdout = null;
    let stderr = null;
    let result = null;
    let files = null;
    let saved = false;
    const saveCode = () => {
      saved = true;
      code = _code;
      onSave(code);
      setTimeout(
        () => {
          saved = false;
        },
        1e3
      );
    };
    const checkPythonCode = (str) => {
      const pythonSyntax = [
        "def ",
        "else:",
        "elif ",
        "try:",
        "except:",
        "finally:",
        "yield ",
        "lambda ",
        "assert ",
        "nonlocal ",
        "del ",
        "True",
        "False",
        "None",
        " and ",
        " or ",
        " not ",
        " in ",
        " is ",
        " with "
      ];
      for (let syntax of pythonSyntax) {
        if (str.includes(syntax)) {
          return true;
        }
      }
      return false;
    };
    let mermaid = null;
    const renderMermaid = async (code2) => {
      if (!mermaid) {
        mermaid = await initMermaid();
      }
      return await renderMermaidDiagram(mermaid, code2);
    };
    const render = async () => {
      onUpdate(token);
      if (lang === "mermaid" && (token?.raw ?? "").slice(-4).includes("```")) {
        try {
          renderHTML = await renderMermaid(code);
        } catch (error) {
          /* @__PURE__ */ console.error("Failed to render mermaid diagram:", error);
          const errorMsg = error instanceof Error ? error.message : String(error);
          renderError = store_get($$store_subs ??= {}, "$i18n", i18n).t("Failed to render diagram") + `: ${errorMsg}`;
          renderHTML = null;
        }
      } else if ((lang === "vega" || lang === "vega-lite") && (token?.raw ?? "").slice(-4).includes("```")) {
        try {
          renderHTML = await renderVegaVisualization(code);
        } catch (error) {
          /* @__PURE__ */ console.error("Failed to render Vega visualization:", error);
          const errorMsg = error instanceof Error ? error.message : String(error);
          renderError = store_get($$store_subs ??= {}, "$i18n", i18n).t("Failed to render visualization") + `: ${errorMsg}`;
          renderHTML = null;
        }
      }
    };
    const onAttributesUpdate = () => {
      if (attributes2?.output) {
        try {
          const output = JSON.parse(unescapeHtml(attributes2.output));
          stdout = output.stdout;
          stderr = output.stderr;
          result = output.result;
        } catch (error) {
          /* @__PURE__ */ console.error("Error:", error);
        }
      }
    };
    onDestroy(() => {
    });
    if (code) {
      updateCode();
    }
    if (token) {
      if (token.text !== _token?.text || token.raw !== _token?.raw) {
        _token = token;
      } else if (!equal(token, _token)) {
        _token = token;
      }
    }
    if (_token) {
      render();
    }
    if (attributes2) {
      onAttributesUpdate();
    }
    $$renderer2.push(`<div><div${attr_class(`relative ${stringify(className)} flex flex-col rounded-2xl border border-gray-100/30 dark:border-gray-850/30 my-0.5`)} dir="ltr">`);
    if (["mermaid", "vega", "vega-lite"].includes(lang)) {
      $$renderer2.push("<!--[0-->");
      if (renderHTML) {
        $$renderer2.push("<!--[0-->");
        SVGPanZoom($$renderer2, {
          className: " rounded-2xl max-h-fit overflow-hidden",
          svg: renderHTML,
          content: _token.text
        });
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="p-3">`);
        if (renderError) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="flex gap-2.5 border px-4 py-3 border-red-600/10 bg-red-600/10 rounded-2xl mb-2">${escape_html(renderError)}</div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <pre>${escape_html(code)}</pre></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div${attr_class(`sticky ${stringify(stickyButtonsClassName)} left-0 right-0 py-1.5 px-3.5 gap-2 flex items-center justify-end w-full z-10 text-xs text-black dark:text-white bg-white dark:bg-black rounded-t-2xl`)}><div class="flex-1 truncate">`);
      Tooltip($$renderer2, {
        content: lang,
        placement: "top-start",
        children: ($$renderer3) => {
          $$renderer3.push(`<span class="truncate text-ellipsis">${escape_html(lang)}</span>`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----></div> <div class="flex items-center gap-0.5 shrink-0"><button class="flex gap-1 items-center bg-none border-none transition rounded-md px-1.5 py-0.5 bg-white dark:bg-black"><div class="-translate-y-[0.5px]">`);
      ChevronUpDown($$renderer2, { className: "size-3" });
      $$renderer2.push(`<!----></div> <div>${escape_html(collapsed ? store_get($$store_subs ??= {}, "$i18n", i18n).t("Expand") : store_get($$store_subs ??= {}, "$i18n", i18n).t("Collapse"))}</div></button> `);
      if ((store_get($$store_subs ??= {}, "$config", config)?.features?.enable_code_execution ?? true) && (lang.toLowerCase() === "python" || lang.toLowerCase() === "py" || lang === "" && checkPythonCode(code))) {
        $$renderer2.push("<!--[0-->");
        if (run) {
          $$renderer2.push("<!--[1-->");
          $$renderer2.push(`<button class="flex gap-1 items-center run-code-button bg-none border-none transition rounded-md px-1.5 py-0.5 bg-white dark:bg-black"><div>${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Run"))}</div></button>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (save) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<button class="save-code-button bg-none border-none transition rounded-md px-1.5 py-0.5 bg-white dark:bg-black">${escape_html(saved ? store_get($$store_subs ??= {}, "$i18n", i18n).t("Saved") : store_get($$store_subs ??= {}, "$i18n", i18n).t("Save"))}</button>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button class="copy-code-button bg-none border-none transition rounded-md px-1.5 py-0.5 bg-white dark:bg-black">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Copy"))}</button> `);
      if (preview && ["html", "svg"].includes(lang)) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<button class="flex gap-1 items-center run-code-button bg-none border-none transition rounded-md px-1.5 py-0.5 bg-white dark:bg-black"><div>${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Preview"))}</div></button>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div></div> <div${attr_class(`language-${stringify(lang)} rounded-t-2xl -mt-8 ${stringify(editorClassName ? editorClassName : stdout || stderr || result ? "" : "rounded-b-2xl")} overflow-hidden`)}><div class="pt-6.5 bg-white dark:bg-black"></div> `);
      if (!collapsed) {
        $$renderer2.push("<!--[0-->");
        if (edit) {
          $$renderer2.push("<!--[0-->");
          CodeEditor($$renderer2, {
            value: code,
            id,
            lang,
            onSave: () => {
              saveCode();
            },
            onChange: (value) => {
              _code = value;
            }
          });
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<pre class="hljs p-4 px-5 overflow-x-auto"${attr_style(`border-top-left-radius: 0px; border-top-right-radius: 0px; ${stringify((stdout || stderr || result) && "border-bottom-left-radius: 0px; border-bottom-right-radius: 0px;")}`)}><code${attr_class(`language-${stringify(lang)} rounded-t-none whitespace-pre text-sm`)}>${html(hljs.highlightAuto(code, hljs.getLanguage(lang)?.aliases).value || code)}</code></pre>`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="bg-white dark:bg-black dark:text-white rounded-b-2xl! pt-1 pb-2 px-4 flex flex-col gap-2 text-xs"><span class="text-gray-500 italic">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("{{COUNT}} hidden lines", { COUNT: code.split("\n").length }))}</span></div>`);
      }
      $$renderer2.push(`<!--]--></div> `);
      if (!collapsed) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div${attr("id", `plt-canvas-${stringify(id)}`)} class="bg-gray-50 dark:bg-black dark:text-white max-w-full overflow-x-auto scrollbar-hidden"></div> `);
        if (stdout || stderr || result || files) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="bg-gray-50 dark:bg-black dark:text-white rounded-b-2xl! pt-2 pb-3 px-3.5 flex flex-col gap-2">`);
          {
            $$renderer2.push("<!--[-1-->");
            if (stdout || stderr) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<div><div class="text-gray-500 text-xs mb-1">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("STDOUT/STDERR"))}</div> <div${attr_class(`text-sm font-mono whitespace-pre-wrap ${stdout?.split("\n")?.length > 100 ? `max-h-96` : ""} overflow-y-auto`)}>${escape_html(stdout || stderr)}</div></div>`);
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (result || files) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<div><div class="text-gray-500 text-xs mb-1">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("RESULT"))}</div> `);
              if (result) {
                $$renderer2.push("<!--[0-->");
                $$renderer2.push(`<div class="text-sm">${escape_html(`${JSON.stringify(result)}`)}</div>`);
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--> `);
              {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--></div>`);
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]--></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      id,
      edit,
      onSave,
      onUpdate,
      onPreview,
      save,
      run,
      preview,
      collapsed,
      token,
      lang,
      code,
      attributes: attributes2,
      className,
      editorClassName,
      stickyButtonsClassName
    });
  });
}
function KatexRenderer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    getContext("i18n");
    let content = $$props["content"];
    let displayMode = fallback($$props["displayMode"], false);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { content, displayMode });
  });
}
function Source($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let id = $$props["id"];
    let title = fallback($$props["title"], "N/A");
    let onClick = fallback($$props["onClick"], () => {
    });
    function getDomain(url) {
      const domain = url.replace("http://", "").replace("https://", "").split(/[/?#]/)[0];
      if (domain.startsWith("www.")) {
        return domain.slice(4);
      }
      return domain;
    }
    const getDisplayTitle = (title2) => {
      if (!title2) return "N/A";
      if (title2.length > 30) {
        return title2.slice(0, 15) + "..." + title2.slice(-10);
      }
      return title2;
    };
    function formattedTitle(title2) {
      if (title2.startsWith("http")) {
        return getDomain(title2);
      }
      return title2;
    }
    if (title !== "N/A") {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<button${attr("aria-label", store_get($$store_subs ??= {}, "$i18n", i18n).t("View source: {{title}}", { title: formattedTitle(decodeString(title)) }))} class="text-[10px] w-fit translate-y-[2px] px-2 py-0.5 dark:bg-white/5 dark:text-white/80 dark:hover:text-white bg-gray-50 text-black/80 hover:text-black transition rounded-xl"><span class="line-clamp-1">${escape_html(getDisplayTitle(formattedTitle(decodeString(title))))}</span></button>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { id, title, onClick });
  });
}
function HTMLToken($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let id = $$props["id"];
    let token = $$props["token"];
    let html2 = null;
    if (token.type === "html" && token?.text) {
      html2 = DOMPurify.sanitize(token.text);
    } else {
      html2 = null;
    }
    if (token.type === "html") {
      $$renderer2.push("<!--[0-->");
      if (html2 && html2.includes("<video")) {
        $$renderer2.push("<!--[0-->");
        const video = html2.match(/<video[^>]*>([\s\S]*?)<\/video>/);
        const videoSrc = video && video[1];
        if (videoSrc) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<video class="w-full my-2"${attr("src", videoSrc.replaceAll("&amp;", "&"))} title="Video player" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" controls="" allowfullscreen=""></video>`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`${escape_html(token.text)}`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (html2 && html2.includes("<audio")) {
        $$renderer2.push("<!--[1-->");
        const audio = html2.match(/<audio[^>]*>([\s\S]*?)<\/audio>/);
        const audioSrc = audio && audio[1];
        if (audioSrc) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<audio class="w-full my-2"${attr("src", audioSrc.replaceAll("&amp;", "&"))} title="Audio player" controls=""></audio>`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`${escape_html(token.text)}`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.text && token.text.match(/<iframe\s+[^>]*src="https:\/\/www\.youtube\.com\/embed\/([a-zA-Z0-9_-]{11})(?:\?[^"]*)?"[^>]*><\/iframe>/)) {
        $$renderer2.push("<!--[2-->");
        const match = token.text.match(/<iframe\s+[^>]*src="https:\/\/www\.youtube\.com\/embed\/([a-zA-Z0-9_-]{11})(?:\?[^"]*)?"[^>]*><\/iframe>/);
        const ytId = match && match[1];
        if (ytId) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<iframe class="w-full aspect-video my-2"${attr("src", `https://www.youtube.com/embed/${ytId}`)} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen=""></iframe>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.text && token.text.includes("<iframe")) {
        $$renderer2.push("<!--[3-->");
        const match = token.text.match(/<iframe\s+[^>]*src="([^"]+)"[^>]*><\/iframe>/);
        const iframeSrc = match && match[1];
        if (iframeSrc) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<iframe class="w-full my-2"${attr("src", iframeSrc)} title="Embedded content" frameborder="0" sandbox=""></iframe>`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`${escape_html(token.text)}`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.text && token.text.includes("<status")) {
        $$renderer2.push("<!--[4-->");
        const match = token.text.match(/<status title="([^"]+)" done="(true|false)" ?\/?>/);
        const statusTitle = match && match[1];
        const statusDone = match && match[2] === "true";
        if (statusTitle) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="flex flex-col justify-center -space-y-0.5"><div${attr_class(`${statusDone === false ? "shimmer" : ""} text-gray-500 dark:text-gray-500 line-clamp-1 text-wrap`)}>${escape_html(statusTitle)}</div></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`${escape_html(token.text)}`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.text.includes(`<file type="html"`)) {
        $$renderer2.push("<!--[5-->");
        const match = token.text.match(/<file type="html" id="([^"]+)"/);
        const fileId = match && match[1];
        if (fileId) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<iframe class="w-full my-2"${attr("src", `${WEBUI_BASE_URL}/api/v1/files/${fileId}/content/html`)} title="Content" frameborder="0"${attr("sandbox", `allow-scripts allow-downloads${store_get($$store_subs ??= {}, "$settings", settings)?.iframeSandboxAllowForms ?? false ? " allow-forms" : ""}${store_get($$store_subs ??= {}, "$settings", settings)?.iframeSandboxAllowSameOrigin ?? false ? " allow-same-origin" : ""}`)} referrerpolicy="strict-origin-when-cross-origin" allowfullscreen="" width="100%"></iframe>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.text.trim().match(/^<br\s*\/?>$/i)) {
        $$renderer2.push("<!--[6-->");
        $$renderer2.push(`<br/>`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`${escape_html(token.text)}`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { id, token });
  });
}
function TextToken($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let token = $$props["token"];
    let done = fallback($$props["done"], true);
    if (done) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`${escape_html(token?.raw)}`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like((token?.raw ?? "").split(" "));
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let text = each_array[$$index];
        $$renderer2.push(`<span class="fade-in-token">${escape_html(text)} </span>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { token, done });
  });
}
function CodespanToken($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    getContext("i18n");
    let token = $$props["token"];
    let done = fallback($$props["done"], true);
    $$renderer2.push(`<code${attr_class(`codespan cursor-pointer ${!done ? "fade-in-token" : ""}`)}>${escape_html(unescapeHtml(token.text))}</code>`);
    bind_props($$props, { token, done });
  });
}
const BitsConfigContext = new Context("BitsConfig");
function getBitsConfig() {
  const fallback2 = new BitsConfigState(null, {});
  return BitsConfigContext.getOr(fallback2).opts;
}
class BitsConfigState {
  opts;
  constructor(parent, opts) {
    const resolveConfigOption = createConfigResolver(parent, opts);
    this.opts = {
      defaultPortalTo: resolveConfigOption((config2) => config2.defaultPortalTo),
      defaultLocale: resolveConfigOption((config2) => config2.defaultLocale)
    };
  }
}
function createConfigResolver(parent, currentOpts) {
  return (getter) => {
    const configOption = boxWith(() => {
      const value = getter(currentOpts)?.current;
      if (value !== void 0)
        return value;
      if (parent === null)
        return void 0;
      return getter(parent.opts)?.current;
    });
    return configOption;
  };
}
function createPropResolver(configOption, fallback2) {
  return (getProp) => {
    const config2 = getBitsConfig();
    return boxWith(() => {
      const propValue = getProp();
      if (propValue !== void 0)
        return propValue;
      const option = configOption(config2).current;
      if (option !== void 0)
        return option;
      return fallback2;
    });
  };
}
const resolvePortalToProp = createPropResolver((config2) => config2.defaultPortalTo, "body");
function Portal($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { to: toProp, children, disabled } = $$props;
    const to = resolvePortalToProp(() => toProp);
    getAllContexts();
    let target = derived(getTarget);
    function getTarget() {
      if (!isBrowser || disabled) return null;
      let localTarget = null;
      if (typeof to.current === "string") {
        const target2 = document.querySelector(to.current);
        localTarget = target2;
      } else {
        localTarget = to.current;
      }
      return localTarget;
    }
    let instance;
    function unmountInstance() {
      if (instance) {
        unmount();
        instance = null;
      }
    }
    watch([() => target(), () => disabled], ([target2, disabled2]) => {
      if (!target2 || disabled2) {
        unmountInstance();
        return;
      }
      instance = mount();
      return () => {
        unmountInstance();
      };
    });
    if (disabled) {
      $$renderer2.push("<!--[0-->");
      children?.($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function debounce(fn, wait = 500) {
  let timeout = null;
  const debounced = (...args) => {
    if (timeout !== null) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      fn(...args);
    }, wait);
  };
  debounced.destroy = () => {
    if (timeout !== null) {
      clearTimeout(timeout);
      timeout = null;
    }
  };
  return debounced;
}
function isOrContainsTarget(node, target) {
  return node === target || node.contains(target);
}
function getOwnerDocument(el) {
  return el?.ownerDocument ?? document;
}
function isClickTrulyOutside(event, contentNode) {
  const { clientX, clientY } = event;
  const rect = contentNode.getBoundingClientRect();
  return clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom;
}
const CONTEXT_MENU_TRIGGER_ATTR = "data-context-menu-trigger";
const CONTEXT_MENU_CONTENT_ATTR = "data-context-menu-content";
createBitsAttrs({
  component: "menu",
  parts: [
    "trigger",
    "content",
    "sub-trigger",
    "item",
    "group",
    "group-heading",
    "checkbox-group",
    "checkbox-item",
    "radio-group",
    "radio-item",
    "separator",
    "sub-content",
    "arrow"
  ]
});
globalThis.bitsDismissableLayers ??= /* @__PURE__ */ new Map();
class DismissibleLayerState {
  static create(opts) {
    return new DismissibleLayerState(opts);
  }
  opts;
  #interactOutsideProp;
  #behaviorType;
  #interceptedEvents = { pointerdown: false };
  #isResponsibleLayer = false;
  #isFocusInsideDOMTree = false;
  #documentObj = void 0;
  #onFocusOutside;
  #unsubClickListener = noop;
  constructor(opts) {
    this.opts = opts;
    this.#behaviorType = opts.interactOutsideBehavior;
    this.#interactOutsideProp = opts.onInteractOutside;
    this.#onFocusOutside = opts.onFocusOutside;
    let unsubEvents = noop;
    const cleanup = () => {
      this.#resetState();
      globalThis.bitsDismissableLayers.delete(this);
      this.#handleInteractOutside.destroy();
      unsubEvents();
    };
    watch([() => this.opts.enabled.current, () => this.opts.ref.current], () => {
      if (!this.opts.enabled.current || !this.opts.ref.current) return;
      afterSleep(1, () => {
        if (!this.opts.ref.current) return;
        globalThis.bitsDismissableLayers.set(this, this.#behaviorType);
        unsubEvents();
        unsubEvents = this.#addEventListeners();
      });
      return cleanup;
    });
  }
  #handleFocus = (event) => {
    if (event.defaultPrevented) return;
    if (!this.opts.ref.current) return;
    afterTick(() => {
      if (!this.opts.ref.current || this.#isTargetWithinLayer(event.target)) return;
      if (event.target && !this.#isFocusInsideDOMTree) {
        this.#onFocusOutside.current?.(event);
      }
    });
  };
  #addEventListeners() {
    return executeCallbacks(
      /**
       * CAPTURE INTERACTION START
       * mark interaction-start event as intercepted.
       * mark responsible layer during interaction start
       * to avoid checking if is responsible layer during interaction end
       * when a new floating element may have been opened.
       */
      on(this.#documentObj, "pointerdown", executeCallbacks(this.#markInterceptedEvent, this.#markResponsibleLayer), { capture: true }),
      /**
       * BUBBLE INTERACTION START
       * Mark interaction-start event as non-intercepted. Debounce `onInteractOutsideStart`
       * to avoid prematurely checking if other events were intercepted.
       */
      on(this.#documentObj, "pointerdown", executeCallbacks(this.#markNonInterceptedEvent, this.#handleInteractOutside)),
      /**
       * HANDLE FOCUS OUTSIDE
       */
      on(this.#documentObj, "focusin", this.#handleFocus)
    );
  }
  #handleDismiss = (e) => {
    let event = e;
    if (event.defaultPrevented) {
      event = createWrappedEvent(e);
    }
    this.#interactOutsideProp.current(e);
  };
  #handleInteractOutside = debounce(
    (e) => {
      if (!this.opts.ref.current) {
        this.#unsubClickListener();
        return;
      }
      const isEventValid = this.opts.isValidEvent.current(e, this.opts.ref.current) || isValidEvent(e, this.opts.ref.current);
      if (!this.#isResponsibleLayer || this.#isAnyEventIntercepted() || !isEventValid) {
        this.#unsubClickListener();
        return;
      }
      let event = e;
      if (event.defaultPrevented) {
        event = createWrappedEvent(event);
      }
      if (this.#behaviorType.current !== "close" && this.#behaviorType.current !== "defer-otherwise-close") {
        this.#unsubClickListener();
        return;
      }
      if (e.pointerType === "touch") {
        this.#unsubClickListener();
        this.#unsubClickListener = on(this.#documentObj, "click", this.#handleDismiss, { once: true });
      } else {
        this.#interactOutsideProp.current(event);
      }
    },
    10
  );
  #markInterceptedEvent = (e) => {
    this.#interceptedEvents[e.type] = true;
  };
  #markNonInterceptedEvent = (e) => {
    this.#interceptedEvents[e.type] = false;
  };
  #markResponsibleLayer = () => {
    if (!this.opts.ref.current) return;
    this.#isResponsibleLayer = isResponsibleLayer(this.opts.ref.current);
  };
  #isTargetWithinLayer = (target) => {
    if (!this.opts.ref.current) return false;
    return isOrContainsTarget(this.opts.ref.current, target);
  };
  #resetState = debounce(
    () => {
      for (const eventType in this.#interceptedEvents) {
        this.#interceptedEvents[eventType] = false;
      }
      this.#isResponsibleLayer = false;
    },
    20
  );
  #isAnyEventIntercepted() {
    const i = Object.values(this.#interceptedEvents).some(Boolean);
    return i;
  }
  #onfocuscapture = () => {
    this.#isFocusInsideDOMTree = true;
  };
  #onblurcapture = () => {
    this.#isFocusInsideDOMTree = false;
  };
  props = {
    onfocuscapture: this.#onfocuscapture,
    onblurcapture: this.#onblurcapture
  };
}
function getTopMostDismissableLayer(layersArr = [...globalThis.bitsDismissableLayers]) {
  return layersArr.findLast(([_, { current: behaviorType }]) => behaviorType === "close" || behaviorType === "ignore");
}
function isResponsibleLayer(node) {
  const layersArr = [...globalThis.bitsDismissableLayers];
  const topMostLayer = getTopMostDismissableLayer(layersArr);
  if (topMostLayer) return topMostLayer[0].opts.ref.current === node;
  const [firstLayerNode] = layersArr[0];
  return firstLayerNode.opts.ref.current === node;
}
function isValidEvent(e, node) {
  const target = e.target;
  if (!isElementOrSVGElement(target)) return false;
  const targetIsContextMenuTrigger = Boolean(target.closest(`[${CONTEXT_MENU_TRIGGER_ATTR}]`));
  const nodeIsContextMenu = Boolean(node.closest(`[${CONTEXT_MENU_CONTENT_ATTR}]`));
  if ("button" in e && e.button > 0 && !targetIsContextMenuTrigger) return false;
  if ("button" in e && e.button === 0 && targetIsContextMenuTrigger && nodeIsContextMenu) {
    return true;
  }
  if (targetIsContextMenuTrigger && nodeIsContextMenu) return false;
  const ownerDocument = getOwnerDocument(target);
  const isValid = ownerDocument.documentElement.contains(target) && !isOrContainsTarget(node, target) && isClickTrulyOutside(e, node);
  return isValid;
}
function createWrappedEvent(e) {
  const capturedCurrentTarget = e.currentTarget;
  const capturedTarget = e.target;
  let newEvent;
  if (e instanceof PointerEvent) {
    newEvent = new PointerEvent(e.type, e);
  } else {
    newEvent = new PointerEvent("pointerdown", e);
  }
  let isPrevented = false;
  const wrappedEvent = new Proxy(newEvent, {
    get: (target, prop) => {
      if (prop === "currentTarget") {
        return capturedCurrentTarget;
      }
      if (prop === "target") {
        return capturedTarget;
      }
      if (prop === "preventDefault") {
        return () => {
          isPrevented = true;
          if (typeof target.preventDefault === "function") {
            target.preventDefault();
          }
        };
      }
      if (prop === "defaultPrevented") {
        return isPrevented;
      }
      if (prop in target) {
        return target[prop];
      }
      return e[prop];
    }
  });
  return wrappedEvent;
}
function Dismissible_layer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      interactOutsideBehavior = "close",
      onInteractOutside = noop,
      onFocusOutside = noop,
      id,
      children,
      enabled,
      isValidEvent: isValidEvent2 = () => false,
      ref
    } = $$props;
    const dismissibleLayerState = DismissibleLayerState.create({
      id: boxWith(() => id),
      interactOutsideBehavior: boxWith(() => interactOutsideBehavior),
      onInteractOutside: boxWith(() => onInteractOutside),
      enabled: boxWith(() => enabled),
      onFocusOutside: boxWith(() => onFocusOutside),
      isValidEvent: boxWith(() => isValidEvent2),
      ref
    });
    children?.($$renderer2, { props: dismissibleLayerState.props });
    $$renderer2.push(`<!---->`);
  });
}
globalThis.bitsEscapeLayers ??= /* @__PURE__ */ new Map();
class EscapeLayerState {
  static create(opts) {
    return new EscapeLayerState(opts);
  }
  opts;
  domContext;
  constructor(opts) {
    this.opts = opts;
    this.domContext = new DOMContext(this.opts.ref);
    let unsubEvents = noop;
    watch(() => opts.enabled.current, (enabled) => {
      if (enabled) {
        globalThis.bitsEscapeLayers.set(this, opts.escapeKeydownBehavior);
        unsubEvents = this.#addEventListener();
      }
      return () => {
        unsubEvents();
        globalThis.bitsEscapeLayers.delete(this);
      };
    });
  }
  #addEventListener = () => {
    return on(this.domContext.getDocument(), "keydown", this.#onkeydown, { passive: false });
  };
  #onkeydown = (e) => {
    if (e.key !== ESCAPE || !isResponsibleEscapeLayer(this)) return;
    const clonedEvent = new KeyboardEvent(e.type, e);
    e.preventDefault();
    const behaviorType = this.opts.escapeKeydownBehavior.current;
    if (behaviorType !== "close" && behaviorType !== "defer-otherwise-close") return;
    this.opts.onEscapeKeydown.current(clonedEvent);
  };
}
function isResponsibleEscapeLayer(instance) {
  const layersArr = [...globalThis.bitsEscapeLayers];
  const topMostLayer = layersArr.findLast(([_, { current: behaviorType }]) => behaviorType === "close" || behaviorType === "ignore");
  if (topMostLayer) return topMostLayer[0] === instance;
  const [firstLayerNode] = layersArr[0];
  return firstLayerNode === instance;
}
function Escape_layer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      escapeKeydownBehavior = "close",
      onEscapeKeydown = noop,
      children,
      enabled,
      ref
    } = $$props;
    EscapeLayerState.create({
      escapeKeydownBehavior: boxWith(() => escapeKeydownBehavior),
      onEscapeKeydown: boxWith(() => onEscapeKeydown),
      enabled: boxWith(() => enabled),
      ref
    });
    children?.($$renderer2);
    $$renderer2.push(`<!---->`);
  });
}
class FocusScopeManager {
  static instance;
  #scopeStack = simpleBox([]);
  #focusHistory = /* @__PURE__ */ new WeakMap();
  #preFocusHistory = /* @__PURE__ */ new WeakMap();
  static getInstance() {
    if (!this.instance) {
      this.instance = new FocusScopeManager();
    }
    return this.instance;
  }
  register(scope) {
    const current = this.getActive();
    if (current && current !== scope) {
      current.pause();
    }
    const activeElement = document.activeElement;
    if (activeElement && activeElement !== document.body) {
      this.#preFocusHistory.set(scope, activeElement);
    }
    this.#scopeStack.current = this.#scopeStack.current.filter((s) => s !== scope);
    this.#scopeStack.current.unshift(scope);
  }
  unregister(scope) {
    this.#scopeStack.current = this.#scopeStack.current.filter((s) => s !== scope);
    const next = this.getActive();
    if (next) {
      next.resume();
    }
  }
  getActive() {
    return this.#scopeStack.current[0];
  }
  setFocusMemory(scope, element2) {
    this.#focusHistory.set(scope, element2);
  }
  getFocusMemory(scope) {
    return this.#focusHistory.get(scope);
  }
  isActiveScope(scope) {
    return this.getActive() === scope;
  }
  setPreFocusMemory(scope, element2) {
    this.#preFocusHistory.set(scope, element2);
  }
  getPreFocusMemory(scope) {
    return this.#preFocusHistory.get(scope);
  }
  clearPreFocusMemory(scope) {
    this.#preFocusHistory.delete(scope);
  }
}
class FocusScope {
  #paused = false;
  #container = null;
  #manager = FocusScopeManager.getInstance();
  #cleanupFns = [];
  #opts;
  constructor(opts) {
    this.#opts = opts;
  }
  get paused() {
    return this.#paused;
  }
  pause() {
    this.#paused = true;
  }
  resume() {
    this.#paused = false;
  }
  #cleanup() {
    for (const fn of this.#cleanupFns) {
      fn();
    }
    this.#cleanupFns = [];
  }
  mount(container) {
    if (this.#container) {
      this.unmount();
    }
    this.#container = container;
    this.#manager.register(this);
    this.#setupEventListeners();
    this.#handleOpenAutoFocus();
  }
  unmount() {
    if (!this.#container) return;
    this.#cleanup();
    this.#handleCloseAutoFocus();
    this.#manager.unregister(this);
    this.#manager.clearPreFocusMemory(this);
    this.#container = null;
  }
  #handleOpenAutoFocus() {
    if (!this.#container) return;
    const event = new CustomEvent("focusScope.onOpenAutoFocus", { bubbles: false, cancelable: true });
    this.#opts.onOpenAutoFocus.current(event);
    if (!event.defaultPrevented) {
      requestAnimationFrame(() => {
        if (!this.#container) return;
        const firstTabbable = this.#getFirstTabbable();
        if (firstTabbable) {
          firstTabbable.focus();
          this.#manager.setFocusMemory(this, firstTabbable);
        } else {
          this.#container.focus();
        }
      });
    }
  }
  #handleCloseAutoFocus() {
    const event = new CustomEvent("focusScope.onCloseAutoFocus", { bubbles: false, cancelable: true });
    this.#opts.onCloseAutoFocus.current?.(event);
    if (!event.defaultPrevented) {
      const preFocusedElement = this.#manager.getPreFocusMemory(this);
      if (preFocusedElement && document.contains(preFocusedElement)) {
        try {
          preFocusedElement.focus();
        } catch {
          document.body.focus();
        }
      }
    }
  }
  #setupEventListeners() {
    if (!this.#container || !this.#opts.trap.current) return;
    const container = this.#container;
    const doc = container.ownerDocument;
    const handleFocus = (e) => {
      if (this.#paused || !this.#manager.isActiveScope(this)) return;
      const target = e.target;
      if (!target) return;
      const isInside = container.contains(target);
      if (isInside) {
        this.#manager.setFocusMemory(this, target);
      } else {
        const lastFocused = this.#manager.getFocusMemory(this);
        if (lastFocused && container.contains(lastFocused) && isFocusable(lastFocused)) {
          e.preventDefault();
          lastFocused.focus();
        } else {
          const firstTabbable = this.#getFirstTabbable();
          const firstFocusable = this.#getAllFocusables()[0];
          (firstTabbable || firstFocusable || container).focus();
        }
      }
    };
    const handleKeydown = (e) => {
      if (!this.#opts.loop || this.#paused || e.key !== "Tab") return;
      if (!this.#manager.isActiveScope(this)) return;
      const tabbables = this.#getTabbables();
      if (tabbables.length === 0) return;
      const first = tabbables[0];
      const last = tabbables[tabbables.length - 1];
      if (!e.shiftKey && doc.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && doc.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    };
    this.#cleanupFns.push(on(doc, "focusin", handleFocus, { capture: true }), on(container, "keydown", handleKeydown));
    const observer = new MutationObserver(() => {
      const lastFocused = this.#manager.getFocusMemory(this);
      if (lastFocused && !container.contains(lastFocused)) {
        const firstTabbable = this.#getFirstTabbable();
        const firstFocusable = this.#getAllFocusables()[0];
        const elementToFocus = firstTabbable || firstFocusable;
        if (elementToFocus) {
          elementToFocus.focus();
          this.#manager.setFocusMemory(this, elementToFocus);
        } else {
          container.focus();
        }
      }
    });
    observer.observe(container, { childList: true, subtree: true });
    this.#cleanupFns.push(() => observer.disconnect());
  }
  #getTabbables() {
    if (!this.#container) return [];
    return tabbable(this.#container, { includeContainer: false, getShadowRoot: true });
  }
  #getFirstTabbable() {
    const tabbables = this.#getTabbables();
    return tabbables[0] || null;
  }
  #getAllFocusables() {
    if (!this.#container) return [];
    return focusable(this.#container, { includeContainer: false, getShadowRoot: true });
  }
  static use(opts) {
    let scope = null;
    watch([() => opts.ref.current, () => opts.enabled.current], ([ref, enabled]) => {
      if (ref && enabled) {
        if (!scope) {
          scope = new FocusScope(opts);
        }
        scope.mount(ref);
      } else if (scope) {
        scope.unmount();
        scope = null;
      }
    });
    return {
      get props() {
        return { tabindex: -1 };
      }
    };
  }
}
function Focus_scope($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      enabled = false,
      trapFocus = false,
      loop = false,
      onCloseAutoFocus = noop,
      onOpenAutoFocus = noop,
      focusScope,
      ref
    } = $$props;
    const focusScopeState = FocusScope.use({
      enabled: boxWith(() => enabled),
      trap: boxWith(() => trapFocus),
      loop,
      onCloseAutoFocus: boxWith(() => onCloseAutoFocus),
      onOpenAutoFocus: boxWith(() => onOpenAutoFocus),
      ref
    });
    focusScope?.($$renderer2, { props: focusScopeState.props });
    $$renderer2.push(`<!---->`);
  });
}
const noopPointer = () => {
};
globalThis.bitsTextSelectionLayers ??= /* @__PURE__ */ new Map();
class TextSelectionLayerState {
  static create(opts) {
    return new TextSelectionLayerState(opts);
  }
  opts;
  domContext;
  #unsubSelectionLock = noop;
  #enabledSnapshot = false;
  #onPointerDownSnapshot = noopPointer;
  #onPointerUpSnapshot = noopPointer;
  constructor(opts) {
    this.opts = opts;
    this.domContext = new DOMContext(opts.ref);
    let unsubEvents = noop;
    watch(
      () => [
        this.opts.enabled.current,
        this.opts.onPointerDown.current,
        this.opts.onPointerUp.current
      ],
      ([enabled, onPointerDown, onPointerUp]) => {
        this.#enabledSnapshot = enabled;
        this.#onPointerDownSnapshot = onPointerDown;
        this.#onPointerUpSnapshot = onPointerUp;
        if (enabled) {
          globalThis.bitsTextSelectionLayers.set(this, this.opts.enabled);
          unsubEvents();
          unsubEvents = this.#addEventListeners();
        }
        return () => {
          this.#enabledSnapshot = false;
          unsubEvents();
          this.#resetSelectionLock();
          globalThis.bitsTextSelectionLayers.delete(this);
        };
      }
    );
  }
  #addEventListeners() {
    return executeCallbacks(on(this.domContext.getDocument(), "pointerdown", this.#pointerdown), on(this.domContext.getDocument(), "pointerup", composeHandlers(this.#resetSelectionLock, this.#pointerupUserHandler)));
  }
  #pointerupUserHandler = (e) => {
    this.#onPointerUpSnapshot(e);
  };
  #pointerdown = (e) => {
    const node = this.opts.ref.current;
    const target = e.target;
    if (!isHTMLElement(node) || !isHTMLElement(target) || !this.#enabledSnapshot) return;
    if (!isHighestLayer(this) || !contains(node, target)) return;
    this.#onPointerDownSnapshot(e);
    if (e.defaultPrevented) return;
    this.#unsubSelectionLock = preventTextSelectionOverflow(node, this.domContext.getDocument().body);
  };
  #resetSelectionLock = () => {
    this.#unsubSelectionLock();
    this.#unsubSelectionLock = noop;
  };
}
const getUserSelect = (node) => node.style.userSelect || node.style.webkitUserSelect;
function preventTextSelectionOverflow(node, body) {
  const originalBodyUserSelect = getUserSelect(body);
  const originalNodeUserSelect = getUserSelect(node);
  setUserSelect(body, "none");
  setUserSelect(node, "text");
  return () => {
    setUserSelect(body, originalBodyUserSelect);
    setUserSelect(node, originalNodeUserSelect);
  };
}
function setUserSelect(node, value) {
  node.style.userSelect = value;
  node.style.webkitUserSelect = value;
}
function isHighestLayer(instance) {
  const layersArr = [...globalThis.bitsTextSelectionLayers];
  if (!layersArr.length) return false;
  const highestLayer = layersArr.at(-1);
  if (!highestLayer) return false;
  return highestLayer[0] === instance;
}
function Text_selection_layer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      preventOverflowTextSelection = true,
      onPointerDown = noop,
      onPointerUp = noop,
      id,
      children,
      enabled,
      ref
    } = $$props;
    TextSelectionLayerState.create({
      id: boxWith(() => id),
      onPointerDown: boxWith(() => onPointerDown),
      onPointerUp: boxWith(() => onPointerUp),
      enabled: boxWith(() => enabled && preventOverflowTextSelection),
      ref
    });
    children?.($$renderer2);
    $$renderer2.push(`<!---->`);
  });
}
class SharedState {
  #factory;
  #subscribers = 0;
  #state;
  #scope;
  constructor(factory) {
    this.#factory = factory;
  }
  #dispose() {
    this.#subscribers -= 1;
    if (this.#scope && this.#subscribers <= 0) {
      this.#scope();
      this.#state = void 0;
      this.#scope = void 0;
    }
  }
  get(...args) {
    this.#subscribers += 1;
    if (this.#state === void 0) {
      this.#scope = () => {
      };
    }
    return this.#state;
  }
}
const lockMap = new SvelteMap();
let initialBodyStyle = null;
let cleanupTimeoutId = null;
let isInCleanupTransition = false;
const anyLocked = boxWith(() => {
  for (const value of lockMap.values()) {
    if (value) return true;
  }
  return false;
});
let cleanupScheduledAt = null;
const bodyLockStackCount = new SharedState(() => {
  function resetBodyStyle() {
    return;
  }
  function cancelPendingCleanup() {
    if (cleanupTimeoutId === null) return;
    window.clearTimeout(cleanupTimeoutId);
    cleanupTimeoutId = null;
  }
  function scheduleCleanupIfNoNewLocks(delay, callback) {
    cancelPendingCleanup();
    isInCleanupTransition = true;
    cleanupScheduledAt = Date.now();
    const currentCleanupId = cleanupScheduledAt;
    const cleanupFn = () => {
      cleanupTimeoutId = null;
      if (cleanupScheduledAt !== currentCleanupId) return;
      if (!isAnyLocked(lockMap)) {
        isInCleanupTransition = false;
        callback();
      } else {
        isInCleanupTransition = false;
      }
    };
    const actualDelay = delay === null ? 24 : delay;
    cleanupTimeoutId = window.setTimeout(cleanupFn, actualDelay);
  }
  function ensureInitialStyleCaptured() {
    if (initialBodyStyle === null && lockMap.size === 0 && !isInCleanupTransition) {
      initialBodyStyle = document.body.getAttribute("style");
    }
  }
  watch(() => anyLocked.current, () => {
    if (!anyLocked.current) return;
    ensureInitialStyleCaptured();
    isInCleanupTransition = false;
    const htmlStyle = getComputedStyle(document.documentElement);
    const bodyStyle = getComputedStyle(document.body);
    const hasStableGutter = htmlStyle.scrollbarGutter?.includes("stable") || bodyStyle.scrollbarGutter?.includes("stable");
    const verticalScrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const paddingRight = Number.parseInt(bodyStyle.paddingRight ?? "0", 10);
    const config2 = {
      padding: paddingRight + verticalScrollbarWidth,
      margin: Number.parseInt(bodyStyle.marginRight ?? "0", 10)
    };
    if (verticalScrollbarWidth > 0 && !hasStableGutter) {
      document.body.style.paddingRight = `${config2.padding}px`;
      document.body.style.marginRight = `${config2.margin}px`;
      document.body.style.setProperty("--scrollbar-width", `${verticalScrollbarWidth}px`);
    }
    document.body.style.overflow = "hidden";
    if (isIOS) {
      on(
        document,
        "touchmove",
        (e) => {
          if (e.target !== document.documentElement) return;
          if (e.touches.length > 1) return;
          e.preventDefault();
        },
        { passive: false }
      );
    }
    afterTick(() => {
      document.body.style.pointerEvents = "none";
      document.body.style.overflow = "hidden";
    });
  });
  return {
    get lockMap() {
      return lockMap;
    },
    resetBodyStyle,
    scheduleCleanupIfNoNewLocks,
    cancelPendingCleanup,
    ensureInitialStyleCaptured
  };
});
class BodyScrollLock {
  #id = useId();
  #initialState;
  #restoreScrollDelay = () => null;
  #countState;
  locked;
  constructor(initialState, restoreScrollDelay = () => null) {
    this.#initialState = initialState;
    this.#restoreScrollDelay = restoreScrollDelay;
    this.#countState = bodyLockStackCount.get();
    if (!this.#countState) return;
    this.#countState.cancelPendingCleanup();
    this.#countState.ensureInitialStyleCaptured();
    this.#countState.lockMap.set(this.#id, this.#initialState ?? false);
    this.locked = boxWith(() => this.#countState.lockMap.get(this.#id) ?? false, (v) => this.#countState.lockMap.set(this.#id, v));
  }
}
function isAnyLocked(map) {
  for (const [_, value] of map) {
    if (value) return true;
  }
  return false;
}
function Scroll_lock($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { preventScroll = true, restoreScrollDelay = null } = $$props;
    if (preventScroll) {
      new BodyScrollLock(preventScroll, () => restoreScrollDelay);
    }
  });
}
function Floating_layer_content($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      content,
      side = "bottom",
      sideOffset = 0,
      align = "center",
      alignOffset = 0,
      id,
      arrowPadding = 0,
      avoidCollisions = true,
      collisionBoundary = [],
      collisionPadding = 0,
      hideWhenDetached = false,
      onPlaced = () => {
      },
      sticky = "partial",
      updatePositionStrategy = "optimized",
      strategy = "fixed",
      dir = "ltr",
      style = {},
      wrapperId = useId(),
      customAnchor = null,
      enabled,
      tooltip = false
    } = $$props;
    const contentState = FloatingContentState.create(
      {
        side: boxWith(() => side),
        sideOffset: boxWith(() => sideOffset),
        align: boxWith(() => align),
        alignOffset: boxWith(() => alignOffset),
        id: boxWith(() => id),
        arrowPadding: boxWith(() => arrowPadding),
        avoidCollisions: boxWith(() => avoidCollisions),
        collisionBoundary: boxWith(() => collisionBoundary),
        collisionPadding: boxWith(() => collisionPadding),
        hideWhenDetached: boxWith(() => hideWhenDetached),
        onPlaced: boxWith(() => onPlaced),
        sticky: boxWith(() => sticky),
        updatePositionStrategy: boxWith(() => updatePositionStrategy),
        strategy: boxWith(() => strategy),
        dir: boxWith(() => dir),
        style: boxWith(() => style),
        enabled: boxWith(() => enabled),
        wrapperId: boxWith(() => wrapperId),
        customAnchor: boxWith(() => customAnchor)
      },
      tooltip
    );
    const mergedProps = derived(() => mergeProps(contentState.wrapperProps, { style: { pointerEvents: "auto" } }));
    content?.($$renderer2, { props: contentState.props, wrapperProps: mergedProps() });
    $$renderer2.push(`<!---->`);
  });
}
function Floating_layer_content_static($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { content } = $$props;
    content?.($$renderer2, { props: {}, wrapperProps: {} });
    $$renderer2.push(`<!---->`);
  });
}
function Popper_content($$renderer, $$props) {
  let {
    content,
    isStatic = false,
    onPlaced,
    $$slots,
    $$events,
    ...restProps
  } = $$props;
  if (isStatic) {
    $$renderer.push("<!--[0-->");
    Floating_layer_content_static($$renderer, { content });
  } else {
    $$renderer.push("<!--[-1-->");
    Floating_layer_content($$renderer, spread_props([{ content, onPlaced }, restProps]));
  }
  $$renderer.push(`<!--]-->`);
}
function Popper_layer_inner($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      popper,
      onEscapeKeydown,
      escapeKeydownBehavior,
      preventOverflowTextSelection,
      id,
      onPointerDown,
      onPointerUp,
      side,
      sideOffset,
      align,
      alignOffset,
      arrowPadding,
      avoidCollisions,
      collisionBoundary,
      collisionPadding,
      sticky,
      hideWhenDetached,
      updatePositionStrategy,
      strategy,
      dir,
      preventScroll,
      wrapperId,
      style,
      onPlaced,
      onInteractOutside,
      onCloseAutoFocus,
      onOpenAutoFocus,
      onFocusOutside,
      interactOutsideBehavior = "close",
      loop,
      trapFocus = true,
      isValidEvent: isValidEvent2 = () => false,
      customAnchor = null,
      isStatic = false,
      enabled,
      ref,
      tooltip = false,
      contentPointerEvents = "auto",
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const resolvedPreventScroll = derived(() => preventScroll ?? true);
    const effectiveStrategy = derived(() => strategy ?? (resolvedPreventScroll() ? "fixed" : "absolute"));
    {
      let content = function($$renderer3, { props: floatingProps, wrapperProps }) {
        if (restProps.forceMount && enabled) {
          $$renderer3.push("<!--[0-->");
          Scroll_lock($$renderer3, { preventScroll: resolvedPreventScroll() });
        } else if (!restProps.forceMount) {
          $$renderer3.push("<!--[1-->");
          Scroll_lock($$renderer3, { preventScroll: resolvedPreventScroll() });
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        {
          let focusScope = function($$renderer4, { props: focusScopeProps }) {
            Escape_layer($$renderer4, {
              onEscapeKeydown,
              escapeKeydownBehavior,
              enabled,
              ref,
              children: ($$renderer5) => {
                {
                  let children = function($$renderer6, { props: dismissibleProps }) {
                    Text_selection_layer($$renderer6, {
                      id,
                      preventOverflowTextSelection,
                      onPointerDown,
                      onPointerUp,
                      enabled,
                      ref,
                      children: ($$renderer7) => {
                        popper?.($$renderer7, {
                          props: mergeProps(restProps, floatingProps, dismissibleProps, focusScopeProps, { style: { pointerEvents: contentPointerEvents } }),
                          wrapperProps
                        });
                        $$renderer7.push(`<!---->`);
                      }
                    });
                  };
                  Dismissible_layer($$renderer5, {
                    id,
                    onInteractOutside,
                    onFocusOutside,
                    interactOutsideBehavior,
                    isValidEvent: isValidEvent2,
                    enabled,
                    ref,
                    children
                  });
                }
              }
            });
          };
          Focus_scope($$renderer3, {
            onOpenAutoFocus,
            onCloseAutoFocus,
            loop,
            enabled,
            trapFocus,
            forceMount: restProps.forceMount,
            ref,
            focusScope
          });
        }
        $$renderer3.push(`<!---->`);
      };
      Popper_content($$renderer2, {
        isStatic,
        id,
        side,
        sideOffset,
        align,
        alignOffset,
        arrowPadding,
        avoidCollisions,
        collisionBoundary,
        collisionPadding,
        sticky,
        hideWhenDetached,
        updatePositionStrategy,
        strategy: effectiveStrategy(),
        dir,
        wrapperId,
        style,
        onPlaced,
        customAnchor,
        enabled,
        tooltip,
        content,
        $$slots: { content: true }
      });
    }
  });
}
function Popper_layer($$renderer, $$props) {
  let {
    popper,
    open,
    onEscapeKeydown,
    escapeKeydownBehavior,
    preventOverflowTextSelection,
    id,
    onPointerDown,
    onPointerUp,
    side,
    sideOffset,
    align,
    alignOffset,
    arrowPadding,
    avoidCollisions,
    collisionBoundary,
    collisionPadding,
    sticky,
    hideWhenDetached,
    updatePositionStrategy,
    strategy,
    dir,
    preventScroll,
    wrapperId,
    style,
    onPlaced,
    onInteractOutside,
    onCloseAutoFocus,
    onOpenAutoFocus,
    onFocusOutside,
    interactOutsideBehavior = "close",
    loop,
    trapFocus = true,
    isValidEvent: isValidEvent2 = () => false,
    customAnchor = null,
    isStatic = false,
    ref,
    shouldRender,
    $$slots,
    $$events,
    ...restProps
  } = $$props;
  if (shouldRender) {
    $$renderer.push("<!--[0-->");
    Popper_layer_inner($$renderer, spread_props([
      {
        popper,
        onEscapeKeydown,
        escapeKeydownBehavior,
        preventOverflowTextSelection,
        id,
        onPointerDown,
        onPointerUp,
        side,
        sideOffset,
        align,
        alignOffset,
        arrowPadding,
        avoidCollisions,
        collisionBoundary,
        collisionPadding,
        sticky,
        hideWhenDetached,
        updatePositionStrategy,
        strategy,
        dir,
        preventScroll,
        wrapperId,
        style,
        onPlaced,
        customAnchor,
        isStatic,
        enabled: open,
        onInteractOutside,
        onCloseAutoFocus,
        onOpenAutoFocus,
        interactOutsideBehavior,
        loop,
        trapFocus,
        isValidEvent: isValidEvent2,
        onFocusOutside,
        forceMount: false,
        ref
      },
      restProps
    ]));
  } else {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]-->`);
}
function Popper_layer_force_mount($$renderer, $$props) {
  let {
    popper,
    onEscapeKeydown,
    escapeKeydownBehavior,
    preventOverflowTextSelection,
    id,
    onPointerDown,
    onPointerUp,
    side,
    sideOffset,
    align,
    alignOffset,
    arrowPadding,
    avoidCollisions,
    collisionBoundary,
    collisionPadding,
    sticky,
    hideWhenDetached,
    updatePositionStrategy,
    strategy,
    dir,
    preventScroll,
    wrapperId,
    style,
    onPlaced,
    onInteractOutside,
    onCloseAutoFocus,
    onOpenAutoFocus,
    onFocusOutside,
    interactOutsideBehavior = "close",
    loop,
    trapFocus = true,
    isValidEvent: isValidEvent2 = () => false,
    customAnchor = null,
    isStatic = false,
    enabled,
    $$slots,
    $$events,
    ...restProps
  } = $$props;
  Popper_layer_inner($$renderer, spread_props([
    {
      popper,
      onEscapeKeydown,
      escapeKeydownBehavior,
      preventOverflowTextSelection,
      id,
      onPointerDown,
      onPointerUp,
      side,
      sideOffset,
      align,
      alignOffset,
      arrowPadding,
      avoidCollisions,
      collisionBoundary,
      collisionPadding,
      sticky,
      hideWhenDetached,
      updatePositionStrategy,
      strategy,
      dir,
      preventScroll,
      wrapperId,
      style,
      onPlaced,
      customAnchor,
      isStatic,
      enabled,
      onInteractOutside,
      onCloseAutoFocus,
      onOpenAutoFocus,
      interactOutsideBehavior,
      loop,
      trapFocus,
      isValidEvent: isValidEvent2,
      onFocusOutside
    },
    restProps,
    { forceMount: true }
  ]));
}
function Mounted($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { mounted = false, onMountedChange = noop } = $$props;
    bind_props($$props, { mounted });
  });
}
function Link_preview_content($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      children,
      child,
      id = createId(uid),
      ref = null,
      side = "top",
      sideOffset = 0,
      align = "center",
      avoidCollisions = true,
      arrowPadding = 0,
      sticky = "partial",
      hideWhenDetached = false,
      collisionPadding = 0,
      onInteractOutside = noop,
      onEscapeKeydown = noop,
      forceMount = false,
      style,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const contentState = LinkPreviewContentState.create({
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v),
      onInteractOutside: boxWith(() => onInteractOutside),
      onEscapeKeydown: boxWith(() => onEscapeKeydown)
    });
    const floatingProps = derived(() => ({
      side,
      sideOffset,
      align,
      avoidCollisions,
      arrowPadding,
      sticky,
      hideWhenDetached,
      collisionPadding
    }));
    const mergedProps = derived(() => mergeProps(restProps, floatingProps(), contentState.props));
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (forceMount) {
        $$renderer3.push("<!--[0-->");
        {
          let popper = function($$renderer4, { props, wrapperProps }) {
            const finalProps = mergeProps(props, { style: getFloatingContentCSSVars("link-preview") }, { style });
            if (child) {
              $$renderer4.push("<!--[0-->");
              child($$renderer4, {
                props: finalProps,
                wrapperProps,
                ...contentState.snippetProps
              });
              $$renderer4.push(`<!---->`);
            } else {
              $$renderer4.push("<!--[-1-->");
              $$renderer4.push(`<div${attributes({ ...wrapperProps })}><div${attributes({ ...finalProps })}>`);
              children?.($$renderer4);
              $$renderer4.push(`<!----></div></div>`);
            }
            $$renderer4.push(`<!--]--> `);
            Mounted($$renderer4, {
              get mounted() {
                return contentState.root.contentMounted;
              },
              set mounted($$value) {
                contentState.root.contentMounted = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!---->`);
          };
          Popper_layer_force_mount($$renderer3, spread_props([
            mergedProps(),
            contentState.popperProps,
            {
              ref: contentState.opts.ref,
              enabled: contentState.root.opts.open.current,
              id,
              trapFocus: false,
              loop: false,
              preventScroll: false,
              forceMount: true,
              shouldRender: contentState.shouldRender,
              popper,
              $$slots: { popper: true }
            }
          ]));
        }
      } else if (!forceMount) {
        $$renderer3.push("<!--[1-->");
        {
          let popper = function($$renderer4, { props, wrapperProps }) {
            const finalProps = mergeProps(props, { style: getFloatingContentCSSVars("link-preview") }, { style });
            if (child) {
              $$renderer4.push("<!--[0-->");
              child($$renderer4, {
                props: finalProps,
                wrapperProps,
                ...contentState.snippetProps
              });
              $$renderer4.push(`<!---->`);
            } else {
              $$renderer4.push("<!--[-1-->");
              $$renderer4.push(`<div${attributes({ ...wrapperProps })}><div${attributes({ ...finalProps })}>`);
              children?.($$renderer4);
              $$renderer4.push(`<!----></div></div>`);
            }
            $$renderer4.push(`<!--]--> `);
            Mounted($$renderer4, {
              get mounted() {
                return contentState.root.contentMounted;
              },
              set mounted($$value) {
                contentState.root.contentMounted = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!---->`);
          };
          Popper_layer($$renderer3, spread_props([
            mergedProps(),
            contentState.popperProps,
            {
              ref: contentState.opts.ref,
              open: contentState.root.opts.open.current,
              id,
              trapFocus: false,
              loop: false,
              preventScroll: false,
              forceMount: false,
              shouldRender: contentState.shouldRender,
              popper,
              $$slots: { popper: true }
            }
          ]));
        }
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref });
  });
}
function MentionToken($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let token = $$props["token"];
    let triggerChar = "";
    let label = "";
    let idType = null;
    let id = "";
    const init = () => {
      const _id = token?.id;
      triggerChar = token?.triggerChar ?? "@";
      if (triggerChar === "$") {
        const pipeIdx = _id?.indexOf("|") ?? -1;
        if (pipeIdx > 0) {
          id = _id.substring(0, pipeIdx);
          label = _id.substring(pipeIdx + 1);
        } else {
          id = _id;
          label = _id;
        }
        idType = null;
        return;
      }
      const parts = _id?.split(":");
      if (parts) {
        idType = parts[0];
        id = parts.slice(1).join(":");
      } else {
        idType = null;
        id = _id;
      }
      label = token?.label ?? id;
      if (triggerChar === "#") {
        if (idType === "C") {
          const channel = store_get($$store_subs ??= {}, "$channels", channels).find((c) => c.id === id);
          if (channel) {
            label = channel.name;
          } else {
            label = store_get($$store_subs ??= {}, "$i18n", i18n).t("Unknown");
          }
        }
      } else if (triggerChar === "@") {
        if (idType === "U") ;
        else if (idType === "M") {
          const model = store_get($$store_subs ??= {}, "$models", models).find((m) => m.id === id);
          if (model) {
            label = model.name;
          } else {
            label = store_get($$store_subs ??= {}, "$i18n", i18n).t("Unknown");
          }
        }
      }
    };
    if (token) {
      init();
    }
    Link_preview($$renderer2, {
      openDelay: (
        // Skill mention: id format is "skillId|label"
        // split by : and take first part as idType and second part as id
        // in case id contains ':'
        // Channel
        // Thread
        // User
        // Model
        0
      ),
      closeDelay: 0,
      children: ($$renderer3) => {
        Link_preview_trigger($$renderer3, {
          class: " cursor-pointer no-underline! font-normal! ",
          children: ($$renderer4) => {
            $$renderer4.push(`<span class="mention">${escape_html(triggerChar)}${escape_html(label)}</span>`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> `);
        if (triggerChar === "@" && idType === "U") {
          $$renderer3.push("<!--[0-->");
          UserStatusLinkPreview($$renderer3, { id });
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]-->`);
      },
      $$slots: { default: true }
    });
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { token });
  });
}
function NoteLinkToken($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let noteId = $$props["noteId"];
    let href = $$props["href"];
    $$renderer2.push(`<button class="relative group py-2 px-3 w-60 flex flex-col bg-white dark:bg-gray-850 border border-gray-50/30 dark:border-gray-800/30 rounded-xl text-left cursor-pointer" type="button"><div class="flex flex-col justify-center w-full min-w-0"><div class="dark:text-gray-100 text-sm flex justify-between items-center gap-2"><div class="font-medium line-clamp-1 flex-1 min-w-0">`);
    {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="text-gray-400">...</span>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="text-gray-500 text-xs shrink-0">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Note"))}</div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></button>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { noteId, href });
  });
}
function SourceToken($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let id = $$props["id"];
    let token = $$props["token"];
    let sourceIds = fallback($$props["sourceIds"], () => [], true);
    let onClick = fallback($$props["onClick"], () => {
    });
    let openPreview = false;
    function getDomain(url) {
      const domain = url.replace("http://", "").replace("https://", "").split(/[/?#]/)[0];
      if (domain.startsWith("www.")) {
        return domain.slice(4);
      }
      return domain;
    }
    function formattedTitle(title) {
      if (title.startsWith("http")) {
        return getDomain(title);
      }
      return title;
    }
    const getDisplayTitle = (title) => {
      if (!title) return "N/A";
      if (title.length > 30) {
        return title.slice(0, 15) + "..." + title.slice(-10);
      }
      return title;
    };
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (sourceIds) {
        $$renderer3.push("<!--[0-->");
        if ((token?.ids ?? []).length == 1) {
          $$renderer3.push("<!--[0-->");
          const id2 = token.ids[0];
          const identifier = token.citationIdentifiers ? token.citationIdentifiers[0] : id2 - 1;
          Source($$renderer3, { id: identifier, title: sourceIds[id2 - 1], onClick });
        } else {
          $$renderer3.push("<!--[-1-->");
          Link_preview($$renderer3, {
            openDelay: 0,
            get open() {
              return openPreview;
            },
            set open($$value) {
              openPreview = $$value;
              $$settled = false;
            },
            children: ($$renderer4) => {
              Link_preview_trigger($$renderer4, {
                children: ($$renderer5) => {
                  $$renderer5.push(`<button${attr("aria-label", `${getDisplayTitle(formattedTitle(decodeString(sourceIds[token.ids[0] - 1])))} +${(token?.ids ?? []).length - 1} more sources`)} class="text-[10px] w-fit translate-y-[2px] px-2 py-0.5 dark:bg-white/5 dark:text-white/80 dark:hover:text-white bg-gray-50 text-black/80 hover:text-black transition rounded-xl"><span class="line-clamp-1">${escape_html(getDisplayTitle(formattedTitle(decodeString(sourceIds[token.ids[0] - 1]))))} <span class="dark:text-white/50 text-black/50">+${escape_html((token?.ids ?? []).length - 1)}</span></span></button>`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!----> `);
              Portal($$renderer4, {
                children: ($$renderer5) => {
                  Link_preview_content($$renderer5, {
                    class: "z-[999]",
                    align: "start",
                    strategy: "fixed",
                    sideOffset: 6,
                    children: ($$renderer6) => {
                      $$renderer6.push(`<div class="bg-gray-50 dark:bg-gray-850 rounded-xl p-1 cursor-pointer"><!--[-->`);
                      const each_array = ensure_array_like(token.citationIdentifiers ?? token.ids);
                      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                        let identifier = each_array[$$index];
                        const id2 = typeof identifier === "string" ? parseInt(identifier.split("#")[0]) : identifier;
                        $$renderer6.push(`<div>`);
                        Source($$renderer6, { id: identifier, title: sourceIds[id2 - 1], onClick });
                        $$renderer6.push(`<!----></div>`);
                      }
                      $$renderer6.push(`<!--]--></div>`);
                    },
                    $$slots: { default: true }
                  });
                }
              });
              $$renderer4.push(`<!---->`);
            },
            $$slots: { default: true }
          });
        }
        $$renderer3.push(`<!--]-->`);
      } else {
        $$renderer3.push("<!--[-1-->");
        $$renderer3.push(`<span>${escape_html(token.raw)}</span>`);
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { id, token, sourceIds, onClick });
  });
}
function MarkdownInlineTokens($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    getContext("i18n");
    let id = $$props["id"];
    let done = fallback($$props["done"], true);
    let tokens = $$props["tokens"];
    let sourceIds = fallback($$props["sourceIds"], () => [], true);
    let onSourceClick = fallback($$props["onSourceClick"], () => {
    });
    const getNoteIdFromHref = (href) => {
      try {
        const url = new URL(href, window.location.origin);
        if (url.origin === window.location.origin) {
          const match = url.pathname.match(/^\/notes\/([^/]+)$/);
          if (match) {
            return match[1];
          }
        }
      } catch {
      }
      return null;
    };
    $$renderer2.push(`<!--[-->`);
    const each_array = ensure_array_like(tokens);
    for (let tokenIdx = 0, $$length = each_array.length; tokenIdx < $$length; tokenIdx++) {
      let token = each_array[tokenIdx];
      if (token.type === "escape") {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`${escape_html(unescapeHtml(token.text))}`);
      } else if (token.type === "html") {
        $$renderer2.push("<!--[1-->");
        HTMLToken($$renderer2, { id, token, onSourceClick });
      } else if (token.type === "link") {
        $$renderer2.push("<!--[2-->");
        const noteId = getNoteIdFromHref(token.href);
        if (noteId) {
          $$renderer2.push("<!--[0-->");
          NoteLinkToken($$renderer2, { noteId, href: token.href });
        } else if (token.tokens) {
          $$renderer2.push("<!--[1-->");
          $$renderer2.push(`<a${attr("href", token.href)} target="_blank" rel="nofollow"${attr("title", token.title)}>`);
          MarkdownInlineTokens($$renderer2, { id: `${id}-a`, tokens: token.tokens, onSourceClick, done });
          $$renderer2.push(`<!----></a>`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<a${attr("href", token.href)} target="_blank" rel="nofollow"${attr("title", token.title)}>${escape_html(token.text)}</a>`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "image") {
        $$renderer2.push("<!--[3-->");
        Image($$renderer2, { src: token.href, alt: token.text });
      } else if (token.type === "strong") {
        $$renderer2.push("<!--[4-->");
        $$renderer2.push(`<strong>`);
        MarkdownInlineTokens($$renderer2, { id: `${id}-strong`, tokens: token.tokens, onSourceClick });
        $$renderer2.push(`<!----></strong>`);
      } else if (token.type === "em") {
        $$renderer2.push("<!--[5-->");
        $$renderer2.push(`<em>`);
        MarkdownInlineTokens($$renderer2, { id: `${id}-em`, tokens: token.tokens, onSourceClick });
        $$renderer2.push(`<!----></em>`);
      } else if (token.type === "codespan") {
        $$renderer2.push("<!--[6-->");
        CodespanToken($$renderer2, { token, done });
      } else if (token.type === "br") {
        $$renderer2.push("<!--[7-->");
        $$renderer2.push(`<br/>`);
      } else if (token.type === "del") {
        $$renderer2.push("<!--[8-->");
        $$renderer2.push(`<del>`);
        MarkdownInlineTokens($$renderer2, { id: `${id}-del`, tokens: token.tokens, onSourceClick });
        $$renderer2.push(`<!----></del>`);
      } else if (token.type === "inlineKatex") {
        $$renderer2.push("<!--[9-->");
        if (token.text) {
          $$renderer2.push("<!--[0-->");
          KatexRenderer($$renderer2, {
            content: token.text,
            displayMode: token?.displayMode ?? false
          });
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "iframe") {
        $$renderer2.push("<!--[10-->");
        $$renderer2.push(`<iframe${attr("src", `${stringify(WEBUI_BASE_URL)}/api/v1/files/${stringify(token.fileId)}/content`)}${attr("title", token.fileId)} width="100%" frameborder="0"></iframe>`);
      } else if (token.type === "mention") {
        $$renderer2.push("<!--[11-->");
        MentionToken($$renderer2, { token });
      } else if (token.type === "footnote") {
        $$renderer2.push("<!--[12-->");
        $$renderer2.push(`${html(DOMPurify.sanitize(`<sup class="footnote-ref footnote-ref-text">${token.escapedText}</sup>`) || "")}`);
      } else if (token.type === "citation") {
        $$renderer2.push("<!--[13-->");
        if ((sourceIds ?? []).length > 0) {
          $$renderer2.push("<!--[0-->");
          SourceToken($$renderer2, { id, token, sourceIds, onClick: onSourceClick });
        } else {
          $$renderer2.push("<!--[-1-->");
          TextToken($$renderer2, { token, done });
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "text") {
        $$renderer2.push("<!--[14-->");
        TextToken($$renderer2, { token, done });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { id, done, tokens, sourceIds, onSourceClick });
  });
}
function Star($$renderer, $$props) {
  let className = fallback($$props["className"], "w-4 h-4");
  let strokeWidth = fallback($$props["strokeWidth"], "1.5");
  $$renderer.push(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"${attr("stroke-width", strokeWidth)} stroke="currentColor"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
function LightBulb($$renderer, $$props) {
  let className = fallback($$props["className"], "w-4 h-4");
  let strokeWidth = fallback($$props["strokeWidth"], "1.5");
  $$renderer.push(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"${attr("stroke-width", strokeWidth)} stroke="currentColor"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
function Bolt($$renderer, $$props) {
  let className = fallback($$props["className"], "size-3");
  let strokeWidth = fallback($$props["strokeWidth"], "1.5");
  $$renderer.push(`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true"${attr("stroke-width", strokeWidth)} stroke="currentColor"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
function ArrowRightCircle($$renderer, $$props) {
  let className = fallback($$props["className"], "size-4");
  let strokeWidth = fallback($$props["strokeWidth"], "1.5");
  $$renderer.push(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"${attr("stroke-width", strokeWidth)} stroke="currentColor"${attr_class(clsx(className))}><path stroke-linecap="round" stroke-linejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"></path></svg>`);
  bind_props($$props, { className, strokeWidth });
}
const alertStyles = {
  NOTE: { border: "border-sky-500", text: "text-sky-500", icon: Info },
  TIP: {
    border: "border-emerald-500",
    text: "text-emerald-500",
    icon: LightBulb
  },
  IMPORTANT: {
    border: "border-purple-500",
    text: "text-purple-500",
    icon: Star
  },
  WARNING: {
    border: "border-yellow-500",
    text: "text-yellow-500",
    icon: ArrowRightCircle
  },
  CAUTION: { border: "border-rose-500", text: "text-rose-500", icon: Bolt }
};
function alertComponent(token) {
  const regExpStr = `^(?:\\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\\])\\s*?
*`;
  const regExp = new RegExp(regExpStr);
  const matches = token.text?.match(regExp);
  if (matches && matches.length) {
    const alertType = matches[1];
    const newText = token.text.replace(regExp, "");
    const newTokens = marked.lexer(newText);
    return { type: alertType, text: newText, tokens: newTokens };
  }
  return false;
}
function AlertRenderer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let token = $$props["token"];
    let alert = $$props["alert"];
    let id = fallback($$props["id"], "");
    let tokenIdx = fallback($$props["tokenIdx"], 0);
    let onTaskClick = fallback($$props["onTaskClick"], void 0);
    let onSourceClick = fallback($$props["onSourceClick"], void 0);
    $$renderer2.push(`<div${attr_class(`border-l-4 pl-2.5 ${alertStyles[alert.type].border} my-0.5`)}><div${attr_class(`${stringify(alertStyles[alert.type].text)} items-center flex gap-1 py-1.5`)}>`);
    if (alertStyles[alert.type].icon) {
      $$renderer2.push("<!--[-->");
      alertStyles[alert.type].icon($$renderer2, { className: "inline-block size-4" });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
    $$renderer2.push(` <span class="font-medium">${escape_html(alert.type)}</span></div> <div class="pb-2">`);
    MarkdownTokens($$renderer2, {
      id: `${id}-${tokenIdx}`,
      tokens: alert.tokens,
      onTaskClick,
      onSourceClick
    });
    $$renderer2.push(`<!----></div></div>`);
    bind_props($$props, { token, alert, id, tokenIdx, onTaskClick, onSourceClick });
  });
}
function WrenchSolid($$renderer, $$props) {
  let className = fallback($$props["className"], "size-4");
  $$renderer.push(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"${attr_class(clsx(className))}><path fill-rule="evenodd" d="M12 6.75a5.25 5.25 0 0 1 6.775-5.025.75.75 0 0 1 .313 1.248l-3.32 3.319c.063.475.276.934.641 1.299.365.365.824.578 1.3.64l3.318-3.319a.75.75 0 0 1 1.248.313 5.25 5.25 0 0 1-5.472 6.756c-1.018-.086-1.87.1-2.309.634L7.344 21.3A3.298 3.298 0 1 1 2.7 16.657l8.684-7.151c.533-.44.72-1.291.634-2.309A5.342 5.342 0 0 1 12 6.75ZM4.117 19.125a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Z" clip-rule="evenodd"></path></svg>`);
  bind_props($$props, { className });
}
function injectCsp(html2, csp) {
  if (!csp) return html2;
  const escaped = csp.replace(/"/g, "&quot;");
  const tag = `<meta http-equiv="Content-Security-Policy" content="${escaped}">`;
  const idx = html2.indexOf("<head>");
  return idx !== -1 ? html2.slice(0, idx + 6) + tag + html2.slice(idx + 6) : tag + html2;
}
function FullHeightIframe($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let sandbox, isUrl;
    let src = fallback($$props["src"], null);
    let title = fallback($$props["title"], "Embedded Content");
    let initialHeight = fallback($$props["initialHeight"], null);
    let iframeClassName = fallback($$props["iframeClassName"], "w-full rounded-2xl");
    let args = fallback($$props["args"], null);
    let allowScripts = fallback($$props["allowScripts"], true);
    let allowForms = fallback($$props["allowForms"], false);
    let allowSameOrigin = fallback($$props["allowSameOrigin"], false);
    let allowPopups = fallback($$props["allowPopups"], false);
    let allowDownloads = fallback($$props["allowDownloads"], true);
    let referrerPolicy = fallback($$props["referrerPolicy"], "strict-origin-when-cross-origin");
    let allowFullscreen = fallback($$props["allowFullscreen"], true);
    let payload = fallback($$props["payload"], null);
    let iframeSrc = null;
    let iframeDoc = null;
    const setIframeSrc = async () => {
      await tick();
      if (isUrl) {
        iframeSrc = src;
        iframeDoc = null;
      } else {
        iframeDoc = await processHtmlForDeps(src);
        iframeSrc = null;
      }
    };
    const alpineDirectives = [
      "x-data",
      "x-init",
      "x-show",
      "x-bind",
      "x-on",
      "x-text",
      "x-html",
      "x-model",
      "x-modelable",
      "x-ref",
      "x-for",
      "x-if",
      "x-effect",
      "x-transition",
      "x-cloak",
      "x-ignore",
      "x-teleport",
      "x-id"
    ];
    async function processHtmlForDeps(html2) {
      if (!allowSameOrigin) return html2;
      const scriptTags = [];
      const hasAlpineDirectives = alpineDirectives.some((dir) => html2.includes(dir));
      if (hasAlpineDirectives) {
        try {
          const { default: alpineCode } = await import("./cdn.min.js");
          const alpineBlob = new Blob([alpineCode], { type: "text/javascript" });
          const alpineUrl = URL.createObjectURL(alpineBlob);
          const alpineTag = `<script src="${alpineUrl}" defer><\/script>`;
          scriptTags.push(alpineTag);
        } catch (error) {
          /* @__PURE__ */ console.error("Error processing Alpine for iframe:", error);
        }
      }
      const chartJsDirectives = ["new Chart(", "Chart."];
      const hasChartJsDirectives = chartJsDirectives.some((dir) => html2.includes(dir));
      if (hasChartJsDirectives) {
        try {
          const { default: Chart } = await import("chart.js/auto");
          window.Chart = Chart;
          const chartTag = `<script>
window.Chart = parent.Chart; // Chart previously assigned on parent
<\/script>`;
          scriptTags.push(chartTag);
        } catch (error) {
          /* @__PURE__ */ console.error("Error processing Chart.js for iframe:", error);
        }
      }
      if (scriptTags.length === 0) return html2;
      const tags = scriptTags.join("\n");
      if (html2.includes("</head>")) {
        return html2.replace("</head>", `${tags}
</head>`);
      }
      if (html2.includes("</body>")) {
        return html2.replace("</body>", `${tags}
</body>`);
      }
      return `${tags}
${html2}`;
    }
    function onMessage(e) {
      return;
    }
    onDestroy(() => {
      window.removeEventListener("message", onMessage);
    });
    sandbox = [
      allowScripts && "allow-scripts",
      allowForms && "allow-forms",
      allowSameOrigin && "allow-same-origin",
      allowPopups && "allow-popups",
      allowDownloads && "allow-downloads"
    ].filter(Boolean).join(" ") || void 0;
    isUrl = typeof src === "string" && /^(https?:)?\/\//i.test(src);
    if (src) {
      setIframeSrc();
    }
    if (
      // Alpine directives detection
      // --- Alpine.js detection & injection ---
      // --- Chart.js detection & injection ---
      // import chartUrl from 'chart.js/auto?url';
      // If nothing to inject, return original HTML
      // Prefer injecting into <head>, then before </body>, otherwise prepend
      // Try to measure same-origin content safely
      // Cross-origin → rely on postMessage from inside the iframe
      // Pong message for testing connectivity
      // Optional: reply back
      // Send payload data if requested
      // When the iframe loads, try same-origin resize (cross-origin will noop)
      // if arguments are provided, inject them into the iframe window
      // Ensure event listener bound only while component lives
      iframeDoc
    ) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<iframe${attr("srcdoc", injectCsp(iframeDoc, store_get($$store_subs ??= {}, "$config", config)?.ui?.iframe_csp ?? ""))}${attr("title", title)}${attr_class(clsx(iframeClassName))}${attr_style(`${initialHeight ? `height:${initialHeight}px;` : ""}`)} width="100%" frameborder="0"${attr("sandbox", sandbox)}${attr("allowfullscreen", allowFullscreen, true)}></iframe>`);
    } else if (iframeSrc) {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<iframe${attr("src", iframeSrc)}${attr("title", title)}${attr_class(clsx(iframeClassName))}${attr_style(`${initialHeight ? `height:${initialHeight}px;` : ""}`)} width="100%" frameborder="0"${attr("sandbox", sandbox)}${attr("referrerpolicy", referrerPolicy)}${attr("allowfullscreen", allowFullscreen, true)}></iframe>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      src,
      title,
      initialHeight,
      iframeClassName,
      args,
      allowScripts,
      allowForms,
      allowSameOrigin,
      allowPopups,
      allowDownloads,
      referrerPolicy,
      allowFullscreen,
      payload
    });
  });
}
function ToolCallDisplay($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let args, result, files, embeds, isDone, isExecuting, parsedArgs, parsedResult;
    const i18n = getContext("i18n");
    let id = fallback($$props["id"], "");
    let attributes2 = fallback($$props["attributes"], () => ({}), true);
    let open = fallback($$props["open"], false);
    let grouped = fallback($$props["grouped"], false);
    let className = fallback($$props["className"], "");
    const RESULT_PREVIEW_LIMIT = 1e4;
    let expandedResult = false;
    let buttonClassName = fallback($$props["buttonClassName"], "w-fit text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition");
    const componentId = id || v4();
    function parseJSONString(str) {
      try {
        return parseJSONString(JSON.parse(str));
      } catch (e) {
        return str;
      }
    }
    function formatJSONString(str) {
      try {
        const parsed = parseJSONString(str);
        if (typeof parsed === "object") {
          return JSON.stringify(parsed, null, 2);
        } else {
          return String(parsed);
        }
      } catch (e) {
        return str;
      }
    }
    function parseArguments(str) {
      try {
        const parsed = parseJSONString(str);
        if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
          return parsed;
        }
        return null;
      } catch {
        return null;
      }
    }
    let resultContent = fallback($$props["resultContent"], "");
    if (!open) expandedResult = false;
    args = decode(attributes2?.arguments ?? "");
    result = resultContent || decode(attributes2?.result ?? "");
    files = parseJSONString(decode(attributes2?.files ?? ""));
    embeds = parseJSONString(decode(attributes2?.embeds ?? ""));
    isDone = attributes2?.done === "true";
    isExecuting = attributes2?.done && attributes2?.done !== "true";
    parsedArgs = parseArguments(args);
    parsedResult = parseJSONString(result);
    $$renderer2.push(`<div${attr("id", id)}${attr_class(clsx(className))}>`);
    if (!grouped && embeds && Array.isArray(embeds) && embeds.length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="py-1 w-full cursor-pointer"><div class="w-full text-xs text-gray-500">${escape_html(attributes2.name)}</div> <!--[-->`);
      const each_array = ensure_array_like(embeds);
      for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
        let embed = each_array[idx];
        $$renderer2.push(`<div class="my-2"${attr("id", `${componentId}-tool-call-embed-${idx}`)}>`);
        FullHeightIframe($$renderer2, {
          src: embed,
          args,
          allowScripts: true,
          allowForms: store_get($$store_subs ??= {}, "$settings", settings)?.iframeSandboxAllowForms ?? false,
          allowSameOrigin: store_get($$store_subs ??= {}, "$settings", settings)?.iframeSandboxAllowSameOrigin ?? false,
          allowPopups: true
        });
        $$renderer2.push(`<!----></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div${attr_class(`${stringify(buttonClassName)} cursor-pointer`)}><div${attr_class(`w-full max-w-full font-medium flex items-center gap-1.5 ${isExecuting ? "shimmer" : ""}`)}>`);
      if (isExecuting) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div>`);
        Spinner($$renderer2, { className: "size-4" });
        $$renderer2.push(`<!----></div>`);
      } else if (isDone) {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<div class="text-emerald-500 dark:text-emerald-400">`);
        CheckCircle($$renderer2, { className: "size-4", strokeWidth: "2" });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="text-gray-400 dark:text-gray-500">`);
        WrenchSolid($$renderer2, { className: "size-3.5" });
        $$renderer2.push(`<!----></div>`);
      }
      $$renderer2.push(`<!--]--> <div class="flex-1 line-clamp-1"><span class="@md:hidden text-black dark:text-white">${escape_html(attributes2.name)}</span> <span class="hidden @md:inline font-normal">`);
      if (isDone) {
        $$renderer2.push("<!--[0-->");
        Markdown($$renderer2, {
          id: `${componentId}-tool-call-title`,
          content: store_get($$store_subs ??= {}, "$i18n", i18n).t("View Result from **{{NAME}}**", { NAME: attributes2.name })
        });
      } else {
        $$renderer2.push("<!--[-1-->");
        Markdown($$renderer2, {
          id: `${componentId}-tool-call-executing`,
          content: store_get($$store_subs ??= {}, "$i18n", i18n).t("Executing **{{NAME}}**...", { NAME: attributes2.name })
        });
      }
      $$renderer2.push(`<!--]--></span></div> <div class="flex shrink-0 self-center translate-y-[1px]">`);
      if (open) {
        $$renderer2.push("<!--[0-->");
        ChevronUp($$renderer2, { strokeWidth: "3.5", className: "size-3.5" });
      } else {
        $$renderer2.push("<!--[-1-->");
        ChevronDown($$renderer2, { strokeWidth: "3.5", className: "size-3.5" });
      }
      $$renderer2.push(`<!--]--></div></div></div> `);
      if (open) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div><div class="border border-gray-50 dark:border-gray-850/30 rounded-2xl my-1.5 p-3 space-y-3">`);
        if (args) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div><div class="text-[10px] uppercase tracking-wider font-medium text-gray-400 dark:text-gray-500 mb-1.5 px-1">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Input"))}</div> `);
          if (parsedArgs) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="px-1 space-y-0.5"><!--[-->`);
            const each_array_1 = ensure_array_like(Object.entries(parsedArgs));
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let [key, value] = each_array_1[$$index_1];
              $$renderer2.push(`<div class="flex gap-2 text-xs py-0.5"><span class="font-medium text-gray-600 dark:text-gray-400 shrink-0">${escape_html(key)}</span> <span class="text-gray-800 dark:text-gray-200 break-all">${escape_html(typeof value === "object" ? JSON.stringify(value) : value)}</span></div>`);
            }
            $$renderer2.push(`<!--]--></div>`);
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`<div class="tool-call-body w-full max-w-none!"><pre class="text-xs text-gray-600 dark:text-gray-300 whitespace-pre font-mono bg-gray-50 dark:bg-gray-900 rounded-lg p-2.5 overflow-x-auto">${escape_html(formatJSONString(args))}</pre></div>`);
          }
          $$renderer2.push(`<!--]--></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (isDone && result) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div><div class="text-[10px] uppercase tracking-wider font-medium text-gray-400 dark:text-gray-500 mb-1.5 px-1">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Output"))}</div> <div class="w-full max-w-none!">`);
          if (typeof parsedResult === "object" && parsedResult !== null) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<pre class="text-xs text-gray-600 dark:text-gray-300 whitespace-pre font-mono bg-gray-50 dark:bg-gray-900 rounded-lg p-2.5 overflow-x-auto">${escape_html(JSON.stringify(parsedResult, null, 2))}</pre>`);
          } else {
            $$renderer2.push("<!--[-1-->");
            const resultStr = String(parsedResult);
            const isTruncated = resultStr.length > RESULT_PREVIEW_LIMIT && !expandedResult;
            $$renderer2.push(`<pre class="text-xs text-gray-600 dark:text-gray-300 whitespace-pre-wrap break-words font-mono">${escape_html(isTruncated ? resultStr.slice(0, RESULT_PREVIEW_LIMIT) : resultStr)}</pre> `);
            if (isTruncated) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<button class="mt-1 text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Show all ({{COUNT}} characters)", { COUNT: resultStr.length.toLocaleString() }))}</button>`);
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]--></div></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--> `);
    if (isDone) {
      $$renderer2.push("<!--[0-->");
      if (typeof files === "object") {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(files ?? []);
        for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
          let file = each_array_2[idx];
          if (typeof file === "string") {
            $$renderer2.push("<!--[0-->");
            if (file.startsWith("data:image/")) {
              $$renderer2.push("<!--[0-->");
              Image($$renderer2, {
                id: `${componentId}-tool-call-result-${idx}`,
                src: file,
                alt: "Image"
              });
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]-->`);
          } else if (typeof file === "object") {
            $$renderer2.push("<!--[1-->");
            if ((file.type === "image" || (file?.content_type ?? "").startsWith("image/")) && file.url) {
              $$renderer2.push("<!--[0-->");
              Image($$renderer2, {
                id: `${componentId}-tool-call-result-${idx}`,
                src: file.url,
                alt: "Image"
              });
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]-->`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      id,
      attributes: attributes2,
      open,
      grouped,
      className,
      buttonClassName,
      resultContent
    });
  });
}
function ConsecutiveDetailsGroup($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let toolCallCount, hasPending, codeInterpreterCount, allEmbeds, summaryText, prefixText;
    const i18n = getContext("i18n");
    let id = fallback($$props["id"], "");
    let tokens = fallback($$props["tokens"], () => [], true);
    let messageDone = fallback($$props["messageDone"], true);
    let allowEmbeds = fallback($$props["allowEmbeds"], true);
    let open = store_get($$store_subs ??= {}, "$settings", settings)?.expandDetails ?? false;
    function parseJSONString(str) {
      try {
        return parseJSONString(JSON.parse(str));
      } catch (e) {
        return str;
      }
    }
    toolCallCount = tokens.filter((t) => t?.attributes?.type === "tool_calls").length;
    tokens.filter((t) => t?.attributes?.type === "reasoning").length;
    hasPending = !messageDone && tokens.some((t) => t?.attributes?.done !== void 0 && t?.attributes?.done !== "true");
    codeInterpreterCount = tokens.filter((t) => t?.attributes?.type === "code_interpreter").length;
    allEmbeds = (() => {
      if (!allowEmbeds) return [];
      const result = [];
      for (const t of tokens) {
        if (t?.attributes?.type !== "tool_calls") continue;
        const raw = decode(t.attributes?.embeds ?? "");
        try {
          const parsed = parseJSONString(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            for (const embed of parsed) {
              result.push({
                name: t.attributes?.name ?? "",
                embed,
                args: decode(t.attributes?.arguments ?? "")
              });
            }
          }
        } catch {
        }
      }
      return result;
    })();
    summaryText = (() => {
      const parts = [];
      if (toolCallCount > 0) {
        const nameCounts = {};
        tokens.filter((t) => t?.attributes?.type === "tool_calls").forEach((t) => {
          const name = t?.attributes?.name ?? "tool";
          nameCounts[name] = (nameCounts[name] || 0) + 1;
        });
        const toolParts = Object.entries(nameCounts).map(([name, count]) => count > 1 ? `${count} ${name}` : name);
        parts.push(...toolParts);
      }
      if (codeInterpreterCount > 0) {
        if (codeInterpreterCount === 1) {
          parts.push(store_get($$store_subs ??= {}, "$i18n", i18n).t("Ran {{COUNT}} analysis", { COUNT: codeInterpreterCount }));
        } else {
          parts.push(store_get($$store_subs ??= {}, "$i18n", i18n).t("Ran {{COUNT}} analyses", { COUNT: codeInterpreterCount }));
        }
      }
      hasPending ? store_get($$store_subs ??= {}, "$i18n", i18n).t("Exploring") : store_get($$store_subs ??= {}, "$i18n", i18n).t("Explored");
      const detail = parts.join(", ");
      return detail;
    })();
    prefixText = hasPending ? store_get($$store_subs ??= {}, "$i18n", i18n).t("Exploring") : store_get($$store_subs ??= {}, "$i18n", i18n).t("Explored");
    $$renderer2.push(`<div${attr("id", id)} class="w-full"><button class="w-fit text-left text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition cursor-pointer"${attr("aria-label", store_get($$store_subs ??= {}, "$i18n", i18n).t("Toggle details"))}${attr("aria-expanded", open)}><div class="flex items-center gap-1.5">`);
    if (hasPending) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div>`);
      Spinner($$renderer2, { className: "size-4" });
      $$renderer2.push(`<!----></div>`);
    } else if (toolCallCount > 0) {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<div class="text-emerald-500 dark:text-emerald-400">`);
      CheckCircle($$renderer2, { className: "size-4", strokeWidth: "2" });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div class="text-gray-400 dark:text-gray-500">`);
      Sparkles($$renderer2, { className: "size-3.5" });
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]--> <div class="flex-1 line-clamp-1"><span${attr_class(`text-gray-600 dark:text-gray-300 ${hasPending ? "shimmer" : ""}`)}>${escape_html(prefixText)}</span> `);
    if (summaryText) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="text-gray-400 dark:text-gray-500">${escape_html(summaryText)}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="flex shrink-0 self-center text-gray-400 dark:text-gray-500">`);
    if (open) {
      $$renderer2.push("<!--[0-->");
      ChevronUp($$renderer2, { strokeWidth: "3.5", className: "size-3" });
    } else {
      $$renderer2.push("<!--[-1-->");
      ChevronDown($$renderer2, { strokeWidth: "3.5", className: "size-3" });
    }
    $$renderer2.push(`<!--]--></div></div></button> `);
    if (open) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div><div class="mb-0.5 space-y-0.5"><!--[-->`);
      slot($$renderer2, $$props, "content", {}, null);
      $$renderer2.push(`<!--]--></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (allEmbeds.length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(allEmbeds);
      for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
        let embedItem = each_array[idx];
        $$renderer2.push(`<div${attr("id", `${id}-embed-${idx}`)}>`);
        FullHeightIframe($$renderer2, {
          src: embedItem.embed,
          args: embedItem.args,
          allowScripts: true,
          allowForms: store_get($$store_subs ??= {}, "$settings", settings)?.iframeSandboxAllowForms ?? false,
          allowSameOrigin: store_get($$store_subs ??= {}, "$settings", settings)?.iframeSandboxAllowSameOrigin ?? false,
          allowPopups: true
        });
        $$renderer2.push(`<!----></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { id, tokens, messageDone, allowEmbeds });
  });
}
function ColonFenceBlock($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let id = fallback($$props["id"], "");
    let token = $$props["token"];
    let tokenIdx = fallback($$props["tokenIdx"], 0);
    let done = fallback($$props["done"], true);
    let editCodeBlock = fallback($$props["editCodeBlock"], true);
    let sourceIds = fallback($$props["sourceIds"], () => [], true);
    let onTaskClick = fallback($$props["onTaskClick"], () => {
    });
    let onSourceClick = fallback($$props["onSourceClick"], () => {
    });
    const fenceType = token.fenceType ?? "default";
    const label = fenceType.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    $$renderer2.push(`<div class="relative group my-2 rounded-2xl border border-gray-100 dark:border-gray-800 px-4 py-3"><div class="flex items-center justify-between mb-2"><span class="text-xs font-medium text-gray-500 dark:text-gray-400">${escape_html(label)}</span> <div class="invisible group-hover:visible flex gap-0.5">`);
    Tooltip($$renderer2, {
      content: store_get($$store_subs ??= {}, "$i18n", i18n).t("Copy"),
      children: ($$renderer3) => {
        $$renderer3.push(`<button class="p-1 rounded-lg bg-transparent hover:bg-black/5 dark:hover:bg-white/5 transition">`);
        {
          $$renderer3.push("<!--[-1-->");
          DocumentDuplicate($$renderer3, { className: "size-3.5", strokeWidth: "1.5" });
        }
        $$renderer3.push(`<!--]--></button>`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!----></div></div> <div class="prose-sm" dir="auto">`);
    MarkdownTokens($$renderer2, {
      id: `${id}-${tokenIdx}-cf`,
      tokens: token.tokens,
      done,
      editCodeBlock,
      sourceIds,
      onTaskClick,
      onSourceClick
    });
    $$renderer2.push(`<!----></div></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      id,
      token,
      tokenIdx,
      done,
      editCodeBlock,
      sourceIds,
      onTaskClick,
      onSourceClick
    });
  });
}
function MarkdownTokens($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let displayTokens;
    const i18n = getContext("i18n");
    const { saveAs } = fileSaver;
    let id = $$props["id"];
    let tokens = $$props["tokens"];
    let top = fallback($$props["top"], true);
    let attributes2 = fallback($$props["attributes"], () => ({}), true);
    let sourceIds = fallback($$props["sourceIds"], () => [], true);
    let done = fallback($$props["done"], true);
    let save = fallback($$props["save"], false);
    let preview = fallback($$props["preview"], false);
    let paragraphTag = fallback($$props["paragraphTag"], "p");
    let editCodeBlock = fallback($$props["editCodeBlock"], true);
    let topPadding = fallback($$props["topPadding"], false);
    let allowEmbeds = fallback($$props["allowEmbeds"], true);
    let onSave = fallback($$props["onSave"], () => {
    });
    let onUpdate = fallback($$props["onUpdate"], () => {
    });
    let onPreview = fallback($$props["onPreview"], () => {
    });
    let onTaskClick = fallback($$props["onTaskClick"], () => {
    });
    let onSourceClick = fallback($$props["onSourceClick"], () => {
    });
    const headerComponent = (depth) => {
      return "h" + depth;
    };
    const GROUPABLE_DETAIL_TYPES = /* @__PURE__ */ new Set(["tool_calls", "reasoning", "code_interpreter"]);
    const isGroupableDetailToken = (token) => {
      return token?.type === "details" && GROUPABLE_DETAIL_TYPES.has(token?.attributes?.type ?? "");
    };
    const getDisplayTokens = (tokenList = []) => {
      const displayTokens2 = [];
      let detailGroup = [];
      const flushDetailGroup = () => {
        if (detailGroup.length > 1) {
          displayTokens2.push({ type: "detail_group", items: [...detailGroup] });
        } else if (detailGroup.length === 1) {
          displayTokens2.push(detailGroup[0]);
        }
        detailGroup = [];
      };
      for (const token of tokenList) {
        if (isGroupableDetailToken(token)) {
          detailGroup.push(token);
        } else {
          flushDetailGroup();
          displayTokens2.push(token);
        }
      }
      flushDetailGroup();
      return displayTokens2;
    };
    const getDetailTextContent = (token) => {
      return decode(token?.text || "").replace(/<summary>.*?<\/summary>/gi, "").trim();
    };
    displayTokens = getDisplayTokens(tokens);
    $$renderer2.push(`<!--[-->`);
    const each_array = ensure_array_like(displayTokens);
    for (let tokenIdx = 0, $$length = each_array.length; tokenIdx < $$length; tokenIdx++) {
      let token = each_array[tokenIdx];
      if (token.type === "hr") {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<hr class="border-gray-100/30 dark:border-gray-850/30"/>`);
      } else if (token.type === "heading") {
        $$renderer2.push("<!--[1-->");
        element(
          $$renderer2,
          headerComponent(token.depth),
          () => {
            $$renderer2.push(` dir="auto"`);
          },
          () => {
            MarkdownInlineTokens($$renderer2, {
              id: `${id}-${tokenIdx}-h`,
              tokens: token.tokens,
              done,
              sourceIds,
              onSourceClick
            });
          }
        );
      } else if (token.type === "code") {
        $$renderer2.push("<!--[2-->");
        if (token.raw.includes("```")) {
          $$renderer2.push("<!--[0-->");
          CodeBlock($$renderer2, {
            id: `${id}-${tokenIdx}`,
            collapsed: store_get($$store_subs ??= {}, "$settings", settings)?.collapseCodeBlocks ?? false,
            token,
            lang: token?.lang ?? "",
            code: token?.text ?? "",
            attributes: attributes2,
            save,
            preview,
            edit: editCodeBlock,
            stickyButtonsClassName: topPadding ? "top-10" : "top-0",
            onSave: (value) => {
              onSave({ raw: token.raw, oldContent: token.text, newContent: value });
            },
            onUpdate,
            onPreview
          });
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`${escape_html(token.text)}`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "table") {
        $$renderer2.push("<!--[3-->");
        $$renderer2.push(`<div class="relative w-full group mb-2"><div class="scrollbar-hidden relative overflow-x-auto max-w-full"><table class="w-full text-sm text-start text-gray-500 dark:text-gray-400 max-w-full rounded-xl" dir="auto"><thead class="text-xs text-gray-700 uppercase bg-white dark:bg-gray-900 dark:text-gray-400 border-none"><tr><!--[-->`);
        const each_array_1 = ensure_array_like(token.header);
        for (let headerIdx = 0, $$length2 = each_array_1.length; headerIdx < $$length2; headerIdx++) {
          let header = each_array_1[headerIdx];
          $$renderer2.push(`<th scope="col" class="px-2.5! py-2! cursor-pointer border-b border-gray-100! dark:border-gray-800!"${attr_style(token.align[headerIdx] ? `text-align: ${token.align[headerIdx]}` : "")}><div class="gap-1.5 text-start"><div class="shrink-0 break-normal">`);
          MarkdownInlineTokens($$renderer2, {
            id: `${id}-${tokenIdx}-header-${headerIdx}`,
            tokens: header.tokens,
            done,
            sourceIds,
            onSourceClick
          });
          $$renderer2.push(`<!----></div></div></th>`);
        }
        $$renderer2.push(`<!--]--></tr></thead><tbody><!--[-->`);
        const each_array_2 = ensure_array_like(token.rows);
        for (let rowIdx = 0, $$length2 = each_array_2.length; rowIdx < $$length2; rowIdx++) {
          let row = each_array_2[rowIdx];
          $$renderer2.push(`<tr class="bg-white dark:bg-gray-900 text-xs"><!--[-->`);
          const each_array_3 = ensure_array_like(row ?? []);
          for (let cellIdx = 0, $$length3 = each_array_3.length; cellIdx < $$length3; cellIdx++) {
            let cell = each_array_3[cellIdx];
            $$renderer2.push(`<td${attr_class(`px-3! py-2! text-gray-900 dark:text-white w-max ${token.rows.length - 1 === rowIdx ? "" : "border-b border-gray-50! dark:border-gray-850!"}`)}${attr_style(token.align[cellIdx] ? `text-align: ${token.align[cellIdx]}` : "")}><div class="break-normal">`);
            MarkdownInlineTokens($$renderer2, {
              id: `${id}-${tokenIdx}-row-${rowIdx}-${cellIdx}`,
              tokens: cell.tokens,
              done,
              sourceIds,
              onSourceClick
            });
            $$renderer2.push(`<!----></div></td>`);
          }
          $$renderer2.push(`<!--]--></tr>`);
        }
        $$renderer2.push(`<!--]--></tbody></table></div> <div class="absolute top-1 right-1.5 z-20 invisible group-hover:visible flex gap-0.5">`);
        Tooltip($$renderer2, {
          content: store_get($$store_subs ??= {}, "$i18n", i18n).t("Copy"),
          children: ($$renderer3) => {
            $$renderer3.push(`<button class="p-1 rounded-lg bg-transparent transition">`);
            Clipboard($$renderer3, { className: " size-3.5", strokeWidth: "1.5" });
            $$renderer3.push(`<!----></button>`);
          },
          $$slots: { default: true }
        });
        $$renderer2.push(`<!----> `);
        Tooltip($$renderer2, {
          content: store_get($$store_subs ??= {}, "$i18n", i18n).t("Export to CSV"),
          children: ($$renderer3) => {
            $$renderer3.push(`<button class="p-1 rounded-lg bg-transparent transition">`);
            Download($$renderer3, { className: " size-3.5", strokeWidth: "1.5" });
            $$renderer3.push(`<!----></button>`);
          },
          $$slots: { default: true }
        });
        $$renderer2.push(`<!----></div></div>`);
      } else if (token.type === "blockquote") {
        $$renderer2.push("<!--[4-->");
        const alert = alertComponent(token);
        if (alert) {
          $$renderer2.push("<!--[0-->");
          AlertRenderer($$renderer2, { token, alert });
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<blockquote dir="auto">`);
          MarkdownTokens($$renderer2, {
            id: `${id}-${tokenIdx}`,
            tokens: token.tokens,
            done,
            editCodeBlock,
            onTaskClick,
            sourceIds,
            onSourceClick
          });
          $$renderer2.push(`<!----></blockquote>`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "list") {
        $$renderer2.push("<!--[5-->");
        if (token.ordered) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<ol${attr("start", token.start || 1)} dir="auto"><!--[-->`);
          const each_array_4 = ensure_array_like(token.items);
          for (let itemIdx = 0, $$length2 = each_array_4.length; itemIdx < $$length2; itemIdx++) {
            let item = each_array_4[itemIdx];
            $$renderer2.push(`<li class="text-start">`);
            if (item?.task) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<input class="translate-y-[1px] -translate-x-1 flex-shrink-0" type="checkbox"${attr("checked", item.checked, true)}/>`);
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            MarkdownTokens($$renderer2, {
              id: `${id}-${tokenIdx}-${itemIdx}`,
              tokens: item.tokens,
              top: token.loose,
              done,
              editCodeBlock,
              onTaskClick,
              sourceIds,
              onSourceClick
            });
            $$renderer2.push(`<!----></li>`);
          }
          $$renderer2.push(`<!--]--></ol>`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<ul dir="auto"><!--[-->`);
          const each_array_5 = ensure_array_like(token.items);
          for (let itemIdx = 0, $$length2 = each_array_5.length; itemIdx < $$length2; itemIdx++) {
            let item = each_array_5[itemIdx];
            $$renderer2.push(`<li${attr_class(`text-start ${item?.task ? "flex -translate-x-6.5 gap-3 " : ""}`)}>`);
            if (item?.task) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<input class="flex-shrink-0" type="checkbox"${attr("checked", item.checked, true)}/> <div>`);
              MarkdownTokens($$renderer2, {
                id: `${id}-${tokenIdx}-${itemIdx}`,
                tokens: item.tokens,
                top: token.loose,
                done,
                editCodeBlock,
                onTaskClick,
                sourceIds,
                onSourceClick
              });
              $$renderer2.push(`<!----></div>`);
            } else {
              $$renderer2.push("<!--[-1-->");
              MarkdownTokens($$renderer2, {
                id: `${id}-${tokenIdx}-${itemIdx}`,
                tokens: item.tokens,
                top: token.loose,
                done,
                editCodeBlock,
                onTaskClick,
                sourceIds,
                onSourceClick
              });
              $$renderer2.push(`<!---->`);
            }
            $$renderer2.push(`<!--]--></li>`);
          }
          $$renderer2.push(`<!--]--></ul>`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "detail_group") {
        $$renderer2.push("<!--[6-->");
        ConsecutiveDetailsGroup($$renderer2, {
          id: `${id}-${tokenIdx}-detail-group`,
          tokens: token.items,
          messageDone: done,
          allowEmbeds,
          $$slots: {
            content: ($$renderer3) => {
              $$renderer3.push(`<div slot="content" class="space-y-1"><!--[-->`);
              const each_array_6 = ensure_array_like(token.items);
              for (let detailIdx = 0, $$length2 = each_array_6.length; detailIdx < $$length2; detailIdx++) {
                let detailToken = each_array_6[detailIdx];
                const textContent = getDetailTextContent(detailToken);
                if (detailToken?.attributes?.type === "tool_calls") {
                  $$renderer3.push("<!--[0-->");
                  ToolCallDisplay($$renderer3, {
                    id: `${id}-${tokenIdx}-${detailIdx}-tc`,
                    attributes: detailToken.attributes,
                    resultContent: getDetailTextContent(detailToken),
                    grouped: true,
                    open: store_get($$store_subs ??= {}, "$settings", settings)?.expandDetails ?? false,
                    className: "w-full space-y-1"
                  });
                } else if (textContent.length > 0) {
                  $$renderer3.push("<!--[1-->");
                  Collapsible($$renderer3, {
                    title: detailToken.summary,
                    open: store_get($$store_subs ??= {}, "$settings", settings)?.expandDetails ?? false,
                    attributes: detailToken?.attributes,
                    messageDone: done,
                    className: "w-full space-y-1",
                    dir: "auto",
                    $$slots: {
                      content: ($$renderer4) => {
                        $$renderer4.push(`<div class="mb-1.5" slot="content">`);
                        MarkdownTokens($$renderer4, {
                          id: `${id}-${tokenIdx}-${detailIdx}-d`,
                          tokens: marked.lexer(decode(detailToken.text)),
                          attributes: detailToken?.attributes,
                          done,
                          editCodeBlock,
                          onTaskClick,
                          sourceIds,
                          onSourceClick
                        });
                        $$renderer4.push(`<!----></div>`);
                      }
                    }
                  });
                } else {
                  $$renderer3.push("<!--[-1-->");
                  Collapsible($$renderer3, {
                    title: detailToken.summary,
                    open: false,
                    disabled: true,
                    attributes: detailToken?.attributes,
                    messageDone: done,
                    className: "w-full space-y-1",
                    dir: "auto"
                  });
                }
                $$renderer3.push(`<!--]-->`);
              }
              $$renderer3.push(`<!--]--></div>`);
            }
          }
        });
      } else if (token.type === "details") {
        $$renderer2.push("<!--[7-->");
        const textContent = getDetailTextContent(token);
        if (token?.attributes?.type === "tool_calls") {
          $$renderer2.push("<!--[0-->");
          ToolCallDisplay($$renderer2, {
            id: `${id}-${tokenIdx}-tc`,
            attributes: token.attributes,
            resultContent: getDetailTextContent(token),
            open: store_get($$store_subs ??= {}, "$settings", settings)?.expandDetails ?? false,
            className: "w-full space-y-1"
          });
        } else if (textContent.length > 0) {
          $$renderer2.push("<!--[1-->");
          Collapsible($$renderer2, {
            title: token.summary,
            open: store_get($$store_subs ??= {}, "$settings", settings)?.expandDetails ?? false,
            attributes: token?.attributes,
            messageDone: done,
            className: "w-full space-y-1",
            dir: "auto",
            $$slots: {
              content: ($$renderer3) => {
                $$renderer3.push(`<div class="mb-1.5" slot="content">`);
                MarkdownTokens($$renderer3, {
                  id: `${id}-${tokenIdx}-d`,
                  tokens: marked.lexer(decode(token.text)),
                  attributes: token?.attributes,
                  done,
                  editCodeBlock,
                  onTaskClick,
                  sourceIds,
                  onSourceClick
                });
                $$renderer3.push(`<!----></div>`);
              }
            }
          });
        } else {
          $$renderer2.push("<!--[-1-->");
          Collapsible($$renderer2, {
            title: token.summary,
            open: false,
            disabled: true,
            attributes: token?.attributes,
            messageDone: done,
            className: "w-full space-y-1",
            dir: "auto"
          });
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "html") {
        $$renderer2.push("<!--[8-->");
        HTMLToken($$renderer2, { id, token, onSourceClick });
      } else if (token.type === "iframe") {
        $$renderer2.push("<!--[9-->");
        $$renderer2.push(`<iframe${attr("src", `${stringify(WEBUI_BASE_URL)}/api/v1/files/${stringify(token.fileId)}/content`)}${attr("title", token.fileId)} width="100%" frameborder="0"></iframe>`);
      } else if (token.type === "paragraph") {
        $$renderer2.push("<!--[10-->");
        if (paragraphTag == "span") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span dir="auto">`);
          MarkdownInlineTokens($$renderer2, {
            id: `${id}-${tokenIdx}-p`,
            tokens: token.tokens ?? [],
            done,
            sourceIds,
            onSourceClick
          });
          $$renderer2.push(`<!----></span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<p dir="auto">`);
          MarkdownInlineTokens($$renderer2, {
            id: `${id}-${tokenIdx}-p`,
            tokens: token.tokens ?? [],
            done,
            sourceIds,
            onSourceClick
          });
          $$renderer2.push(`<!----></p>`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "text") {
        $$renderer2.push("<!--[11-->");
        if (top) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p>`);
          if (token.tokens) {
            $$renderer2.push("<!--[0-->");
            MarkdownInlineTokens($$renderer2, {
              id: `${id}-${tokenIdx}-t`,
              tokens: token.tokens,
              done,
              sourceIds,
              onSourceClick
            });
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`${escape_html(unescapeHtml(token.text))}`);
          }
          $$renderer2.push(`<!--]--></p>`);
        } else if (token.tokens) {
          $$renderer2.push("<!--[1-->");
          MarkdownInlineTokens($$renderer2, {
            id: `${id}-${tokenIdx}-p`,
            tokens: token.tokens ?? [],
            done,
            sourceIds,
            onSourceClick
          });
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`${escape_html(unescapeHtml(token.text))}`);
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "inlineKatex") {
        $$renderer2.push("<!--[12-->");
        if (token.text) {
          $$renderer2.push("<!--[0-->");
          KatexRenderer($$renderer2, {
            content: token.text,
            displayMode: token?.displayMode ?? false
          });
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "blockKatex") {
        $$renderer2.push("<!--[13-->");
        if (token.text) {
          $$renderer2.push("<!--[0-->");
          KatexRenderer($$renderer2, {
            content: token.text,
            displayMode: token?.displayMode ?? false
          });
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else if (token.type === "colonFence") {
        $$renderer2.push("<!--[14-->");
        ColonFenceBlock($$renderer2, {
          id: `${id}-${tokenIdx}`,
          token,
          tokenIdx,
          done,
          editCodeBlock,
          sourceIds,
          onTaskClick,
          onSourceClick
        });
      } else if (token.type === "space") {
        $$renderer2.push("<!--[15-->");
        $$renderer2.push(`<div class="my-2"></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`${escape_html(/* @__PURE__ */ console.log("Unknown token", token))}`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      id,
      tokens,
      top,
      attributes: attributes2,
      sourceIds,
      done,
      save,
      preview,
      paragraphTag,
      editCodeBlock,
      topPadding,
      allowEmbeds,
      onSave,
      onUpdate,
      onPreview,
      onTaskClick,
      onSourceClick
    });
  });
}
function escapeHtml(s) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}
function footnoteExtension() {
  return {
    name: "footnote",
    level: "inline",
    start(src) {
      return src.search(/\[\^\s*[a-zA-Z0-9_-]+\s*\]/);
    },
    tokenizer(src) {
      const rule = /^\[\^\s*([a-zA-Z0-9_-]+)\s*\]/;
      const match = rule.exec(src);
      if (match) {
        const escapedText = escapeHtml(match[1]);
        return {
          type: "footnote",
          raw: match[0],
          text: match[1],
          escapedText
        };
      }
    }
  };
}
function footnoteExtension$1() {
  return {
    extensions: [footnoteExtension()]
  };
}
function citationExtension() {
  return {
    name: "citation",
    level: "inline",
    start(src) {
      return src.search(/\[\d/);
    },
    tokenizer(src) {
      if (/^\[\^/.test(src)) return;
      const rule = /^(\[(?:\d+(?:#[^,\]\s]+)?(?:,\s*\d+(?:#[^,\]\s]+)?)*)\])+/;
      const match = rule.exec(src);
      if (!match) return;
      const raw = match[0];
      const groupRegex = /\[([^\]]+)\]/g;
      const ids = [];
      const citationIdentifiers = [];
      let m;
      while (m = groupRegex.exec(raw)) {
        const parts = m[1].split(",").map((p) => p.trim());
        parts.forEach((part) => {
          const match2 = /^(\d+)(?:#(.+))?$/.exec(part);
          if (match2) {
            const index = parseInt(match2[1], 10);
            if (!isNaN(index)) {
              ids.push(index);
              citationIdentifiers.push(part);
            }
          }
        });
      }
      if (ids.length === 0) return;
      return {
        type: "citation",
        raw,
        ids,
        // merged list of integers for legacy title lookup
        citationIdentifiers
        // merged list of full identifiers for granular targeting
      };
    },
    renderer(token) {
      return token.raw;
    }
  };
}
function citationExtension$1() {
  return {
    extensions: [citationExtension()]
  };
}
function Markdown($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let id = fallback($$props["id"], "");
    let content = $$props["content"];
    let done = fallback($$props["done"], true);
    let model = fallback($$props["model"], null);
    let save = fallback($$props["save"], false);
    let preview = fallback($$props["preview"], false);
    let paragraphTag = fallback($$props["paragraphTag"], "p");
    let editCodeBlock = fallback($$props["editCodeBlock"], true);
    let topPadding = fallback($$props["topPadding"], false);
    let allowEmbeds = fallback($$props["allowEmbeds"], true);
    let sourceIds = fallback($$props["sourceIds"], () => [], true);
    let onSave = fallback($$props["onSave"], () => {
    });
    let onUpdate = fallback($$props["onUpdate"], () => {
    });
    let onPreview = fallback($$props["onPreview"], () => {
    });
    let onSourceClick = fallback($$props["onSourceClick"], () => {
    });
    let onTaskClick = fallback($$props["onTaskClick"], () => {
    });
    let tokens = [];
    let pendingUpdate = null;
    let lastContent = "";
    let lastParsedContent = "";
    const options = {};
    marked.use(markedKatexExtension(options));
    marked.use(markedExtension(options));
    marked.use(citationExtension$1());
    marked.use(footnoteExtension$1());
    marked.use(colonFenceExtension$1(options));
    marked.use(disableSingleTilde);
    marked.use({
      extensions: [
        mentionExtension({ triggerChar: "@" }),
        mentionExtension({ triggerChar: "#" }),
        mentionExtension({ triggerChar: "$" })
      ]
    });
    const parseTokens = () => {
      if (content === lastContent) return;
      lastContent = content;
      const processed = replaceTokens(processResponseContent(content), model?.name, store_get($$store_subs ??= {}, "$user", user)?.name);
      if (processed === lastParsedContent) return;
      lastParsedContent = processed;
      tokens = marked.lexer(processed);
    };
    const updateHandler = (content2) => {
      if (content2) {
        if (done) {
          cancelAnimationFrame(pendingUpdate);
          pendingUpdate = null;
          parseTokens();
        } else if (!pendingUpdate) {
          pendingUpdate = requestAnimationFrame(() => {
            pendingUpdate = null;
            parseTokens();
          });
        }
      }
    };
    onDestroy(() => {
      cancelAnimationFrame(pendingUpdate);
    });
    updateHandler(content);
    $$renderer2.push(`<!---->`);
    {
      MarkdownTokens($$renderer2, {
        tokens,
        id,
        done,
        save,
        preview,
        paragraphTag,
        editCodeBlock,
        sourceIds,
        topPadding,
        allowEmbeds,
        onTaskClick,
        onSourceClick,
        onSave,
        onUpdate,
        onPreview
      });
    }
    $$renderer2.push(`<!---->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      id,
      content,
      done,
      model,
      save,
      preview,
      paragraphTag,
      editCodeBlock,
      topPadding,
      allowEmbeds,
      sourceIds,
      onSave,
      onUpdate,
      onPreview,
      onSourceClick,
      onTaskClick
    });
  });
}
export {
  Bolt as B,
  CodeBlock as C,
  FullHeightIframe as F,
  Image as I,
  LightBulb as L,
  Markdown as M,
  PanzoomContainer as P,
  Reset as R,
  Sparkles as S,
  SVGPanZoom as a,
  Info as b,
  injectCsp as i
};
//# sourceMappingURL=Markdown.js.map
