import { m as head, a as attr, e as escape_html } from "../../../../chunks/root.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/state.svelte.js";
import "../../../../chunks/Toaster.svelte_svelte_type_style_lang.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let email = "";
    let loading = false;
    head("654myr", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Reset Password</title>`);
      });
    });
    $$renderer2.push(`<div class="w-full h-screen flex items-center justify-center bg-white dark:bg-black"><div class="w-full max-w-md px-8 text-center text-black dark:text-white"><img src="/favicon.png" class="size-20 rounded-full mx-auto mb-6" alt="Logo"/> <h1 class="text-2xl font-medium mb-6">Reset Password</h1> `);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<input${attr("value", email)} type="email" placeholder="Enter your email" class="w-full rounded-full border px-4 py-3 mb-4 bg-transparent"/> <button class="w-full rounded-full py-3 bg-gray-700/10 hover:bg-gray-700/20"${attr("disabled", loading, true)}>${escape_html("Send Reset Link")}</button> <div class="mt-5 text-sm"><button class="underline">Back to login</button></div>`);
    }
    $$renderer2.push(`<!--]--></div></div>`);
  });
}
export {
  _page as default
};
//# sourceMappingURL=_page.svelte.js.map
