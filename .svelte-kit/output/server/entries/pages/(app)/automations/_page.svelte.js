import { g as getContext, f as fallback, s as store_get, u as unsubscribe_stores, d as bind_props, e as escape_html, h as ensure_array_like, a as attr, b as attr_class, m as head } from "../../../../chunks/root.js";
import { o as onDestroy } from "../../../../chunks/index-server.js";
import "../../../../chunks/Toaster.svelte_svelte_type_style_lang.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/state.svelte.js";
import { m as models, W as WEBUI_NAME, h as showSidebar } from "../../../../chunks/index3.js";
import { M as Modal, X as XMark } from "../../../../chunks/XMark.js";
import { D as Dropdown } from "../../../../chunks/Dropdown.js";
import { W as WEBUI_API_BASE_URL } from "../../../../chunks/constants.js";
import { S as Search } from "../../../../chunks/Search.js";
import "dompurify";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
import { S as Spinner } from "../../../../chunks/Spinner.js";
function ScheduleDropdown($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let FREQUENCIES, DAYS, scheduleLabel;
    const i18n = getContext("i18n");
    let frequency = fallback($$props["frequency"], "DAILY");
    let interval = fallback($$props["interval"], 1);
    let hour = fallback($$props["hour"], 9);
    let minute = fallback($$props["minute"], 0);
    let selectedDays = fallback($$props["selectedDays"], () => [], true);
    let monthDay = fallback($$props["monthDay"], 1);
    let onceDate = fallback($$props["onceDate"], "");
    let onceTime = fallback($$props["onceTime"], "09:00");
    let customRrule = fallback($$props["customRrule"], "");
    let side = fallback($$props["side"], "top");
    let align = fallback($$props["align"], "start");
    let onChange = fallback($$props["onChange"], () => {
    });
    let showDropdown = false;
    let lastVisualFrequency = "DAILY";
    let prevFrequency = "DAILY";
    const buildVisualRrule = () => {
      if (lastVisualFrequency === "ONCE") {
        const dt = onceDate.replace(/-/g, "") + "T" + onceTime.replace(/:/g, "") + "00";
        return `DTSTART:${dt}
RRULE:FREQ=DAILY;COUNT=1`;
      }
      let parts = [`FREQ=${lastVisualFrequency}`];
      if (interval > 1) parts.push(`INTERVAL=${interval}`);
      if (lastVisualFrequency === "WEEKLY" && selectedDays.length) {
        parts.push(`BYDAY=${selectedDays.join(",")}`);
      }
      if (lastVisualFrequency === "MONTHLY") {
        parts.push(`BYMONTHDAY=${monthDay}`);
      }
      if (["DAILY", "WEEKLY", "MONTHLY"].includes(lastVisualFrequency)) {
        parts.push(`BYHOUR=${hour}`);
      }
      parts.push(`BYMINUTE=${minute}`);
      return `RRULE:${parts.join(";")}`;
    };
    const buildRrule = () => {
      if (frequency === "CUSTOM") return customRrule;
      if (frequency === "ONCE") {
        const dt = onceDate.replace(/-/g, "") + "T" + onceTime.replace(/:/g, "") + "00";
        return `DTSTART:${dt}
RRULE:FREQ=DAILY;COUNT=1`;
      }
      let parts = [`FREQ=${frequency}`];
      if (interval > 1) parts.push(`INTERVAL=${interval}`);
      if (frequency === "WEEKLY" && selectedDays.length) {
        parts.push(`BYDAY=${selectedDays.join(",")}`);
      }
      if (frequency === "MONTHLY") {
        parts.push(`BYMONTHDAY=${monthDay}`);
      }
      if (["DAILY", "WEEKLY", "MONTHLY"].includes(frequency)) {
        parts.push(`BYHOUR=${hour}`);
      }
      parts.push(`BYMINUTE=${minute}`);
      return `RRULE:${parts.join(";")}`;
    };
    const parseRrule = (s) => {
      if (s.includes("COUNT=1")) {
        frequency = "ONCE";
        const match = s.match(/DTSTART:(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/);
        if (match) {
          onceDate = `${match[1]}-${match[2]}-${match[3]}`;
          onceTime = `${match[4]}:${match[5]}`;
        }
        return;
      }
      const parts = {};
      s.replace("RRULE:", "").split(";").forEach((p) => {
        const [k, v] = p.split("=");
        if (k && v) parts[k] = v;
      });
      const freq = parts.FREQ || "DAILY";
      if (!["HOURLY", "DAILY", "WEEKLY", "MONTHLY"].includes(freq)) {
        frequency = "CUSTOM";
        customRrule = s;
        return;
      }
      frequency = freq;
      interval = parseInt(parts.INTERVAL || "1");
      hour = parseInt(parts.BYHOUR || "9");
      minute = parseInt(parts.BYMINUTE || "0");
      selectedDays = parts.BYDAY ? parts.BYDAY.split(",") : [];
      monthDay = parseInt(parts.BYMONTHDAY || "1");
    };
    const getScheduleLabel = () => {
      if (frequency === "ONCE") return "Once";
      if (frequency === "HOURLY") return "Hourly";
      if (frequency === "DAILY") return "Daily";
      if (frequency === "WEEKLY") return "Weekly";
      if (frequency === "MONTHLY") return "Monthly";
      if (frequency === "CUSTOM") return "Custom";
      return "Schedule";
    };
    FREQUENCIES = [
      {
        key: "ONCE",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Once")
      },
      {
        key: "HOURLY",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Hourly")
      },
      {
        key: "DAILY",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Daily")
      },
      {
        key: "WEEKLY",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Weekly")
      },
      {
        key: "MONTHLY",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Monthly")
      },
      {
        key: "CUSTOM",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Custom")
      }
    ];
    DAYS = [
      {
        key: "MO",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Mo", { context: "day_of_week" })
      },
      {
        key: "TU",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Tu", { context: "day_of_week" })
      },
      {
        key: "WE",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("We", { context: "day_of_week" })
      },
      {
        key: "TH",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Th", { context: "day_of_week" })
      },
      {
        key: "FR",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Fr", { context: "day_of_week" })
      },
      {
        key: "SA",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Sa", { context: "day_of_week" })
      },
      {
        key: "SU",
        label: store_get($$store_subs ??= {}, "$i18n", i18n).t("Su", { context: "day_of_week" })
      }
    ];
    if (frequency !== "CUSTOM") {
      lastVisualFrequency = frequency;
    }
    if (frequency === "ONCE" && !onceDate) {
      const soon = new Date(Date.now() + 5 * 6e4);
      onceDate = soon.toISOString().split("T")[0];
      onceTime = `${String(soon.getHours()).padStart(2, "0")}:${String(soon.getMinutes()).padStart(2, "0")}`;
    }
    {
      if (frequency === "CUSTOM" && prevFrequency !== "CUSTOM") {
        customRrule = buildVisualRrule();
      }
      prevFrequency = frequency;
    }
    scheduleLabel = (() => {
      if (frequency === "ONCE") return "Once";
      if (frequency === "HOURLY") return "Hourly";
      if (frequency === "DAILY") return "Daily";
      if (frequency === "WEEKLY") return "Weekly";
      if (frequency === "MONTHLY") return "Monthly";
      if (frequency === "CUSTOM") return "Custom";
      return "Schedule";
    })();
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Dropdown($$renderer3, {
        side,
        align,
        get show() {
          return showDropdown;
        },
        set show($$value) {
          showDropdown = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<button type="button" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl text-xs transition text-gray-600 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-3.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"></path></svg> <span class="whitespace-nowrap">${escape_html(scheduleLabel)}</span> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-2.5"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path></svg></button>`);
        },
        $$slots: {
          default: true,
          content: ($$renderer4) => {
            $$renderer4.push(`<div slot="content" class="rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 flex flex-col bg-white dark:bg-gray-850 w-48 p-1"><div class="px-2 text-xs text-gray-500 pt-1">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Schedule"))}</div> <div class="px-1.5 py-0.5">`);
            $$renderer4.select(
              {
                class: "w-full bg-transparent rounded-xl text-xs py-1.5 px-1.5 outline-hidden",
                value: frequency
              },
              ($$renderer5) => {
                $$renderer5.push(`<!--[-->`);
                const each_array = ensure_array_like(FREQUENCIES);
                for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                  let f = each_array[$$index];
                  $$renderer5.option({ value: f.key }, ($$renderer6) => {
                    $$renderer6.push(`${escape_html(f.label)}`);
                  });
                }
                $$renderer5.push(`<!--]-->`);
              }
            );
            $$renderer4.push(`</div> `);
            if (frequency === "CUSTOM") {
              $$renderer4.push("<!--[0-->");
              $$renderer4.push(`<div class="px-2 pb-2"><input type="text"${attr("value", customRrule)} placeholder="RRULE:FREQ=DAILY;BYHOUR=9;BYMINUTE=0" class="w-full bg-transparent outline-hidden text-xs placeholder:text-gray-400 dark:placeholder:text-gray-600"/></div>`);
            } else if (frequency !== "HOURLY") {
              $$renderer4.push("<!--[1-->");
              $$renderer4.push(`<div class="flex gap-2 flex-wrap items-center px-3 pb-2 text-xs">`);
              if (frequency === "ONCE") {
                $$renderer4.push("<!--[0-->");
                $$renderer4.push(`<div class="flex items-center gap-1.5"><input type="date"${attr("value", onceDate)}${attr("min", (/* @__PURE__ */ new Date()).toISOString().split("T")[0])} class="bg-transparent outline-hidden text-xs dark:color-scheme-dark"/></div> <div class="flex items-center gap-1.5"><input type="time"${attr("value", onceTime)} class="bg-transparent outline-hidden text-xs dark:color-scheme-dark"/></div>`);
              } else {
                $$renderer4.push("<!--[-1-->");
                $$renderer4.push(`<div class="flex items-center gap-1.5"><span class="text-xs text-gray-500 mr-0.5">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Time"))}</span> <input type="time"${attr("value", `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`)} class="bg-transparent text-center outline-hidden text-xs dark:color-scheme-dark"/></div>`);
              }
              $$renderer4.push(`<!--]--> `);
              if (frequency === "MONTHLY") {
                $$renderer4.push("<!--[0-->");
                $$renderer4.push(`<div class="flex items-center gap-1.5"><span class="text-xs text-gray-500">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Day"))}</span> <input type="number"${attr("value", monthDay)}${attr("min", 1)}${attr("max", 31)} class="w-8 bg-transparent text-center outline-hidden text-xs"/></div>`);
              } else {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]--></div> `);
              if (frequency === "WEEKLY") {
                $$renderer4.push("<!--[0-->");
                $$renderer4.push(`<div class="flex gap-1 px-2 pb-2"><!--[-->`);
                const each_array_1 = ensure_array_like(DAYS);
                for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                  let d = each_array_1[$$index_1];
                  $$renderer4.push(`<button type="button"${attr_class(`flex-1 py-1 text-xs rounded-xl transition ${selectedDays.includes(d.key) ? "bg-gray-50 dark:bg-gray-800 text-black dark:text-gray-100" : "text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-200"}`)}>${escape_html(d.label)}</button>`);
                }
                $$renderer4.push(`<!--]--></div>`);
              } else {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]-->`);
            } else {
              $$renderer4.push("<!--[-1-->");
            }
            $$renderer4.push(`<!--]--></div>`);
          }
        }
      });
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, {
      frequency,
      interval,
      hour,
      minute,
      selectedDays,
      monthDay,
      onceDate,
      onceTime,
      customRrule,
      side,
      align,
      onChange,
      buildRrule,
      parseRrule,
      getScheduleLabel
    });
  });
}
function ModelDropdown($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let modelLabel, filteredModels;
    const i18n = getContext("i18n");
    let model_id = fallback($$props["model_id"], "");
    let side = fallback($$props["side"], "top");
    let align = fallback($$props["align"], "start");
    let onChange = fallback($$props["onChange"], () => {
    });
    let showDropdown = false;
    let modelSearch = "";
    modelLabel = model_id ? store_get($$store_subs ??= {}, "$models", models).find((m) => m.id === model_id)?.name || model_id : store_get($$store_subs ??= {}, "$i18n", i18n).t("Select model");
    filteredModels = store_get($$store_subs ??= {}, "$models", models).filter((m) => !(m?.info?.meta?.hidden ?? false));
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Dropdown($$renderer3, {
        side,
        align,
        get show() {
          return showDropdown;
        },
        set show($$value) {
          showDropdown = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<button type="button" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl text-xs transition text-gray-600 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-3.5 shrink-0"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"></path></svg> <span class="whitespace-nowrap max-w-32 truncate">${escape_html(modelLabel)}</span> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-2.5"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path></svg></button>`);
        },
        $$slots: {
          default: true,
          content: ($$renderer4) => {
            $$renderer4.push(`<div slot="content" class="rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 flex flex-col bg-white dark:bg-gray-850 w-72 p-1"><div class="flex items-center gap-2 px-2.5 py-1.5">`);
            Search($$renderer4, { className: "size-3.5", strokeWidth: "2.5" });
            $$renderer4.push(`<!----> <input${attr("value", modelSearch)} class="w-full text-sm bg-transparent outline-hidden"${attr("placeholder", store_get($$store_subs ??= {}, "$i18n", i18n).t("Search a model"))} autocomplete="off"/></div> <div class="overflow-y-auto scrollbar-thin max-h-60"><div class="px-2 text-xs text-gray-500 py-1">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Models"))}</div> `);
            const each_array = ensure_array_like(filteredModels);
            if (each_array.length !== 0) {
              $$renderer4.push("<!--[-->");
              for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                let model = each_array[$$index];
                $$renderer4.push(`<button${attr_class(`px-2.5 py-1.5 rounded-xl w-full text-left text-sm ${model_id === model.id ? "bg-gray-50 dark:bg-gray-800" : ""}`)} type="button"><div class="flex text-black dark:text-gray-100 line-clamp-1"><img${attr("src", `${WEBUI_API_BASE_URL}/models/model/profile/image?id=${encodeURIComponent(model.id)}`)}${attr("alt", model?.name ?? model.id)} class="rounded-full size-5 items-center mr-2" loading="lazy"/> <div class="truncate">${escape_html(model.name)}</div></div></button>`);
              }
            } else {
              $$renderer4.push("<!--[!-->");
              $$renderer4.push(`<div class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-100">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("No results found"))}</div>`);
            }
            $$renderer4.push(`<!--]--></div></div>`);
          }
        }
      });
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { model_id, side, align, onChange });
  });
}
function AutomationModal($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let show = fallback($$props["show"], false);
    let automation = fallback($$props["automation"], null);
    let name = "";
    let prompt = "";
    let model_id = "";
    let loading = false;
    const init = async () => {
      if (automation) {
        name = automation.name;
        prompt = automation.data.prompt;
        model_id = automation.data.model_id;
        automation.is_active;
      } else {
        name = "";
        prompt = "";
        model_id = "";
      }
    };
    if (show) {
      init();
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Modal($$renderer3, {
        size: "md",
        get show() {
          return show;
        },
        set show($$value) {
          show = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<div><div class="flex justify-between dark:text-gray-100 px-5 pt-4 pb-2"><input class="w-full text-lg font-medium bg-transparent outline-hidden font-primary placeholder:text-gray-300 dark:placeholder:text-gray-700" type="text"${attr("value", name)}${attr("placeholder", store_get($$store_subs ??= {}, "$i18n", i18n).t("Automation title"))}/> <button class="self-center shrink-0 ml-2"${attr("aria-label", store_get($$store_subs ??= {}, "$i18n", i18n).t("Close"))}>`);
          XMark($$renderer4, { className: "size-5" });
          $$renderer4.push(`<!----></button></div> <div class="px-5 pb-2"><div class="mb-1 text-xs text-gray-500">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Instructions"))}</div> <textarea class="w-full text-sm bg-transparent outline-hidden placeholder:text-gray-300 dark:placeholder:text-gray-700 resize-none min-h-[12rem]"${attr("rows", 8)}${attr("placeholder", store_get($$store_subs ??= {}, "$i18n", i18n).t("Enter prompt here."))}>`);
          const $$body = escape_html(prompt);
          if ($$body) {
            $$renderer4.push(`${$$body}`);
          }
          $$renderer4.push(`</textarea></div> <div class="flex items-center justify-between px-4 pb-3.5 pt-1 gap-2"><div class="flex items-center gap-0.5 flex-wrap flex-1 min-w-0">`);
          ScheduleDropdown($$renderer4, { side: "top", align: "start" });
          $$renderer4.push(`<!----> `);
          ModelDropdown($$renderer4, {
            side: "top",
            align: "start",
            get model_id() {
              return model_id;
            },
            set model_id($$value) {
              model_id = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----></div> <div class="flex items-center gap-2 shrink-0"><button class="px-3 py-1 text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition" type="button">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Cancel"))}</button> <button${attr_class(`px-3.5 py-1.5 text-sm font-medium bg-black hover:bg-gray-900 text-white dark:bg-white dark:text-black dark:hover:bg-gray-100 transition rounded-full flex items-center gap-2 ${""}`)} type="button"${attr("disabled", loading, true)}>${escape_html(automation ? store_get($$store_subs ??= {}, "$i18n", i18n).t("Save") : store_get($$store_subs ??= {}, "$i18n", i18n).t("Create"))} `);
          {
            $$renderer4.push("<!--[-1-->");
          }
          $$renderer4.push(`<!--]--></button></div></div></div>`);
        },
        $$slots: { default: true }
      });
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    if ($$store_subs) unsubscribe_stores($$store_subs);
    bind_props($$props, { show, automation });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const i18n = getContext("i18n");
    let showCreateModal = false;
    let showDeleteConfirm = false;
    let deleteTarget = null;
    let searchDebounceTimer;
    onDestroy(() => {
      clearTimeout(searchDebounceTimer);
    });
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("19omgnu", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("Automations"))} • ${escape_html(store_get($$store_subs ??= {}, "$WEBUI_NAME", WEBUI_NAME))}</title>`);
        });
      });
      ConfirmDialog($$renderer3, {
        title: store_get($$store_subs ??= {}, "$i18n", i18n).t("Delete automation?"),
        get show() {
          return showDeleteConfirm;
        },
        set show($$value) {
          showDeleteConfirm = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<div class="text-sm text-gray-500 truncate">${escape_html(store_get($$store_subs ??= {}, "$i18n", i18n).t("This will delete"))} <span class="font-medium">${escape_html(deleteTarget?.name)}</span>.</div>`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!----> `);
      AutomationModal($$renderer3, {
        automation: null,
        get show() {
          return showCreateModal;
        },
        set show($$value) {
          showCreateModal = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> <div${attr_class(`flex flex-col w-full h-screen max-h-[100dvh] transition-width duration-200 ease-in-out ${store_get($$store_subs ??= {}, "$showSidebar", showSidebar) ? "md:max-w-[calc(100%-var(--sidebar-width))]" : ""} max-w-full`)}><div class="flex-1 max-h-full overflow-y-auto">`);
      {
        $$renderer3.push("<!--[-1-->");
        $$renderer3.push(`<div class="w-full h-full flex justify-center items-center">`);
        Spinner($$renderer3, { className: "size-5" });
        $$renderer3.push(`<!----></div>`);
      }
      $$renderer3.push(`<!--]--></div></div>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _page as default
};
//# sourceMappingURL=_page.svelte.js.map
