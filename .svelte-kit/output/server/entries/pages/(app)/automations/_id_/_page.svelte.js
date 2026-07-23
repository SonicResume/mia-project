import { g as getContext, s as store_get, b as attr_class, u as unsubscribe_stores } from "../../../../../chunks/root.js";
import "../../../../../chunks/Toaster.svelte_svelte_type_style_lang.js";
import "@sveltejs/kit/internal";
import "../../../../../chunks/exports.js";
import "../../../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../../../chunks/state.svelte.js";
import { p as page } from "../../../../../chunks/stores.js";
import { h as showSidebar } from "../../../../../chunks/index3.js";
import "dayjs";
import "dayjs/plugin/relativeTime.js";
import "dayjs/plugin/localizedFormat.js";
import { S as Spinner } from "../../../../../chunks/Spinner.js";
import "dompurify";
import "marked";
/* empty css                                                                */
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    getContext("i18n");
    store_get($$store_subs ??= {}, "$page", page).params.id;
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div${attr_class(`w-full h-screen max-h-[100dvh] flex justify-center items-center transition-width duration-200 ease-in-out ${store_get($$store_subs ??= {}, "$showSidebar", showSidebar) ? "md:max-w-[calc(100%-var(--sidebar-width))]" : ""}`)}>`);
      Spinner($$renderer2, { className: "size-5" });
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _page as default
};
//# sourceMappingURL=_page.svelte.js.map
