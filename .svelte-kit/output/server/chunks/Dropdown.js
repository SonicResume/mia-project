import { f as fallback, a as attr, j as slot, b as attr_class, c as clsx, d as bind_props } from "./root.js";
import { o as onDestroy, t as tick } from "./index-server.js";
function Dropdown($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let show = fallback($$props["show"], false);
    let side = fallback($$props["side"], "bottom");
    let align = fallback($$props["align"], "start");
    let closeOnOutsideClick = fallback($$props["closeOnOutsideClick"], true);
    let onOpenChange = fallback($$props["onOpenChange"], () => {
    });
    let contentClass = fallback($$props["contentClass"], "");
    let sideOffset = fallback($$props["sideOffset"], 4);
    function positionContent() {
      return;
    }
    function close() {
      show = false;
      onOpenChange(false);
    }
    onDestroy(() => {
    });
    if (show) {
      tick().then(() => {
        setTimeout(positionContent, 50);
      });
    }
    $$renderer2.push(`<span style="display: contents; cursor: pointer;" role="button" aria-haspopup="true"${attr(
      "aria-expanded",
      /** Close the dropdown programmatically */
      show
    )}><!--[-->`);
    slot($$renderer2, $$props, "default", {}, null);
    $$renderer2.push(`<!--]--></span> `);
    if (show) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div${attr_class(clsx(contentClass))} role="menu"><!--[-->`);
      slot($$renderer2, $$props, "content", {}, null);
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, {
      show,
      side,
      align,
      closeOnOutsideClick,
      onOpenChange,
      contentClass,
      sideOffset,
      close
    });
  });
}
export {
  Dropdown as D
};
//# sourceMappingURL=Dropdown.js.map
