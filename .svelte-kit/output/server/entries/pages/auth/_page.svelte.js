import { g as getContext, m as head, a as attr, e as escape_html, s as store_get, u as unsubscribe_stores, i as stringify } from "../../../chunks/root.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/state.svelte.js";
import "../../../chunks/Toaster.svelte_svelte_type_style_lang.js";
import { a as WEBUI_BASE_URL } from "../../../chunks/constants.js";
import "../../../chunks/index2.js";
import { W as WEBUI_NAME } from "../../../chunks/index3.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let email = "";
    let password = "";
    head("1s728sz", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(store_get($$store_subs ??= {}, "$WEBUI_NAME", WEBUI_NAME))}</title>`);
      });
    });
    $$renderer2.push(`<div class="w-full h-screen flex items-center justify-center bg-white dark:bg-black"><div class="w-full max-w-md px-8"><div class="flex justify-center mb-8"><img${attr("src", `${stringify(WEBUI_BASE_URL)}/favicon.png`)} class="w-24 h-24 rounded-full" alt="logo"/></div> <h1 class="text-2xl text-center text-black dark:text-white mb-6">${escape_html(
      store_get($$store_subs ??= {}, "$i18n", i18n).t("Sign in to {{WEBUI_NAME}}", {
        WEBUI_NAME: store_get($$store_subs ??= {}, "$WEBUI_NAME", WEBUI_NAME)
      })
    )}</h1> <form class="space-y-4">`);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <input class="w-full p-3 rounded bg-gray-100 dark:bg-gray-900" type="email" placeholder="Email"${attr("value", email)} required=""/> <input class="w-full p-3 rounded bg-gray-100 dark:bg-gray-900" type="password" placeholder="Password"${attr("value", password)} required=""/> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <button class="w-full py-3 rounded-full bg-gray-700/10 hover:bg-gray-700/20 text-black dark:text-white" type="submit">${escape_html("Sign in")}</button></form> `);
    {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="text-center mt-4"><button class="underline text-sm">Forgot password?</button></div>`);
    }
    $$renderer2.push(`<!--]--> <div class="text-center mt-6 text-sm text-gray-500">${escape_html("Don't have an account?")} <button class="underline ml-1">${escape_html("Sign up")}</button></div></div></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _page as default
};
//# sourceMappingURL=_page.svelte.js.map
