import { f as fallback, a as attr, b as attr_class, c as clsx, e as escape_html, d as bind_props } from "./root.js";
function Textarea($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let value = fallback($$props["value"], "");
    let placeholder = fallback($$props["placeholder"], "");
    let rows = fallback($$props["rows"], 1);
    let minSize = fallback($$props["minSize"], null);
    let maxSize = fallback($$props["maxSize"], null);
    let required = fallback($$props["required"], false);
    let readonly = fallback($$props["readonly"], false);
    let className = fallback($$props["className"], "w-full rounded-lg px-3.5 py-2 text-sm bg-gray-50 dark:text-gray-300 dark:bg-gray-850 outline-hidden  h-full");
    let ariaLabel = fallback($$props["ariaLabel"], null);
    let onInput = fallback($$props["onInput"], () => {
    });
    let onBlur = fallback($$props["onBlur"], () => {
    });
    $$renderer2.push(`<textarea${attr("placeholder", placeholder)}${attr("aria-label", ariaLabel || placeholder)}${attr_class(clsx(className))} style="field-sizing: content;"${attr("rows", rows)}${attr("required", required, true)}${attr("readonly", readonly, true)}>`);
    const $$body = escape_html(value);
    if ($$body) {
      $$renderer2.push(`${$$body}`);
    }
    $$renderer2.push(`</textarea>`);
    bind_props($$props, {
      value,
      placeholder,
      rows,
      minSize,
      maxSize,
      required,
      readonly,
      className,
      ariaLabel,
      onInput,
      onBlur
    });
  });
}
export {
  Textarea as T
};
//# sourceMappingURL=Textarea.js.map
