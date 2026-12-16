import { c as create_ssr_component, a as subscribe } from "../../chunks/ssr.js";
import { p as page } from "../../chunks/stores.js";
import { r as readable } from "../../chunks/index.js";
import { c as config } from "../../chunks/index2.js";
var DEFAULT_REST_URL = "https://api.lanyard.rest/v1";
var DEFAULT_WS_URL = "wss://api.lanyard.rest/socket";
function useLanyard(config2) {
  if (config2.method === "rest") {
    return readable(void 0, (set) => lanyardRest(config2, set));
  }
  if (config2.method === "ws") {
    if ("id" in config2) {
      return readable(void 0, (set) => lanyardWS(config2, set));
    }
    return readable(void 0, (set) => lanyardWS(config2, set));
  }
}
function lanyardRest(config2, set) {
  if (typeof window === "undefined") {
    return;
  }
  const restUrl = config2.restUrl ?? DEFAULT_REST_URL;
  const lanyardFetch = async () => await fetch(`${restUrl}/users/${config2.id}`).then(
    (res) => res.json()
  );
  const updateStore = async () => {
    const res = await lanyardFetch();
    if (res.success) {
      set(res.data);
    } else {
      throw new Error(res.error.message);
    }
  };
  updateStore();
  const timer = setInterval(updateStore, config2.pollInterval ?? 5e3);
  return () => clearInterval(timer);
}
function lanyardWS(config2, set) {
  if (typeof window === "undefined") {
    return;
  }
  const wsUrl = config2.wsUrl ?? DEFAULT_WS_URL;
  const ws = new WebSocket(wsUrl);
  const send = (message) => ws.send(JSON.stringify(message));
  const recv = (callback) => {
    ws.addEventListener("message", callback);
  };
  const once = () => new Promise((res) => {
    const fn = (event) => {
      ws.removeEventListener("message", fn);
      res(JSON.parse(event.data));
    };
    ws.addEventListener("message", fn);
  });
  const waitInit = () => new Promise((res, rej) => {
    const open = () => {
      ws.removeEventListener("open", open);
      res();
    };
    ws.addEventListener("open", open);
    const err = () => {
      ws.removeEventListener("error", err);
      rej();
    };
    ws.addEventListener("error", err);
  });
  waitInit().then(async () => {
    if ("all" in config2) {
      send({
        op: 2,
        d: {
          subscribe_to_all: true
        }
      });
    }
    if ("ids" in config2) {
      send({
        op: 2,
        d: {
          subscribe_to_ids: config2.ids
        }
      });
    }
    if ("id" in config2) {
      send({
        op: 2,
        d: {
          subscribe_to_id: config2.id
        }
      });
    }
    const hello = await once();
    const heartbeatInterval = hello.d.heartbeat_interval;
    const heartbeat = () => {
      send({
        op: 3,
        d: void 0
      });
    };
    setInterval(heartbeat, heartbeatInterval);
    const init = await once();
    const state = init.d;
    set(state);
    recv((event) => {
      const update = JSON.parse(event.data);
      if ("user_id" in update.d) {
        const { user_id, ...data } = update.d;
        state[update.d.user_id] = data;
        set(state);
      } else {
        set({ ...update.d });
      }
    });
  });
  return () => ws.close();
}
const css = {
  code: '.season-greeting.svelte-bxsa3j{font-family:"Syne", sans-serif;font-weight:800;font-size:clamp(1rem, 4.1vw, 4rem);line-height:1;letter-spacing:-0.03em;white-space:nowrap;text-align:center}',
  map: null
};
const Layout = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $page, $$unsubscribe_page;
  let $$unsubscribe_lanyard;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  const lanyard = useLanyard({ method: "ws", id: config.discordUid });
  $$unsubscribe_lanyard = subscribe(lanyard, (value) => value);
  $$result.css.add(css);
  $page.url.pathname;
  $$unsubscribe_page();
  $$unsubscribe_lanyard();
  return `${``}`;
});
export {
  Layout as default
};
