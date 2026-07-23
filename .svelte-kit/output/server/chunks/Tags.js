import { g as getContext, f as fallback, e as escape_html, d as bind_props, h as ensure_array_like, a as attr, b as attr_class, s as store_get, u as unsubscribe_stores } from "./root.js";
import { c as createEventDispatcher } from "./index-server.js";
import { X as XMark } from "./XMark.js";
function TagItem($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    getContext("i18n");
    let tag = $$props["tag"];
    let disabled = fallback($$props["disabled"], false);
    let onDelete = fallback($$props["onDelete"], () => {
    });
    if (tag) {
      $$renderer2.push("<!--[0-->");
      if (disabled) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="flex items-center gap-1 px-1.5 py-[1px] rounded-full bg-gray-100/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium"><span class="line-clamp-1">${escape_html(tag.name)}</span></span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<button type="button" class="flex items-center gap-1 px-1.5 py-[1px] rounded-full bg-gray-100/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"><span class="line-clamp-1">${escape_html(tag.name)}</span> `);
        XMark($$renderer2, { className: "size-3", strokeWidth: "2.5" });
        $$renderer2.push(`<!----></button>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { tag, disabled, onDelete });
  });
}
function TagList($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    getContext("i18n");
    const dispatch = createEventDispatcher();
    let tags = fallback($$props["tags"], () => [], true);
    let disabled = fallback($$props["disabled"], false);
    $$renderer2.push(`<!--[-->`);
    const each_array = ensure_array_like(tags);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let tag = each_array[$$index];
      TagItem($$renderer2, {
        tag,
        disabled,
        onDelete: () => {
          dispatch("delete", tag.name);
        }
      });
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { tags, disabled });
  });
}
function Tags($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let tags = fallback($$props["tags"], () => [], true);
    let suggestionTags = fallback($$props["suggestionTags"], () => [], true);
    let disabled = fallback($$props["disabled"], false);
    let inputValue = "";
    $$renderer2.push(`<div class="flex flex-wrap items-center gap-1 w-full">`);
    TagList($$renderer2, { tags, disabled });
    $$renderer2.push(`<!----> `);
    if (!disabled) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<input${attr("value", inputValue)}${attr_class(`flex-1 min-w-24 ${tags.length > 0 ? "px-0.5" : ""} text-xs bg-transparent outline-hidden placeholder:text-gray-400 dark:placeholder:text-gray-500`)}${attr("placeholder", store_get($$store_subs ??= {}, "$i18n", i18n).t("Add a tag..."))}/>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { tags, suggestionTags, disabled });
  });
}
export {
  Tags as T
};
//# sourceMappingURL=Tags.js.map
