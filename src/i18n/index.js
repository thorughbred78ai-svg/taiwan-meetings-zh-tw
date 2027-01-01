// 非官方台灣繁體中文 i18n：預設 zh-TW，?lang=en 切回英文。
// 以批次 MutationObserver 翻譯介面文字節點與 aria-label/title/placeholder；
// 使用者聊天內容、參與者名稱、行事曆活動標題與連結/代碼一律跳過，不翻譯使用者內容。
import { zhTW } from "./zh-TW.js";
import { en } from "./en.js";

const catalogs = { "zh-TW": zhTW, en };
let locale = "zh-TW";

export function setLocale(next) {
  locale = catalogs[next] ? next : "zh-TW";
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale === "en" ? "en" : "zh-Hant-TW";
    document.title = locale === "en" ? "Puter Meetings" : "Puter Meetings（非官方台灣繁體中文版）";
  }
}
export function getLocale() { return locale; }

// 動態字串（數量、名稱插入）的語意翻譯規則；名稱本身不翻譯。
const noun = (s) => ({ microphone: "麥克風", camera: "鏡頭", Microphone: "麥克風", Camera: "鏡頭" }[s] || s);
const patterns = [
  [/^Returning to home screen in (\d+)s$/, (m) => `${m[1]} 秒後返回首頁`],
  [/^Joining meeting (.+)$/, (m) => `正在加入會議 ${m[1]}`],
  [/^Turn (on|off) (microphone|camera)( \(⌘\/Ctrl\+[DE]\))?$/, (m) => `${m[1] === "on" ? "開啟" : "關閉"}${noun(m[2])}${m[3] ? m[3].replace("(", "（").replace(")", "）") : ""}`],
  [/^No (microphone|camera) found$/, (m) => `找不到${noun(m[1])}`],
  [/^(Microphone|Camera) (\d+)$/, (m) => `${noun(m[1])} ${m[2]}`],
  [/^Device (\d+)$/, (m) => `裝置 ${m[1]}`],
  [/^People, (\d+) in call$/, (m) => `參與者，通話中有 ${m[1]} 人`],
  [/^In-call messages, (\d+) unread$/, (m) => `通話中訊息，${m[1]} 則未讀`],
  [/^In call \((\d+)\)$/, (m) => `通話中（${m[1]}）`],
  [/^Raised hands \((\d+)\)$/, (m) => `已舉手（${m[1]}）`],
  [/^Showing (\d+) of (\d+)$/, (m) => `顯示 ${m[1]} / ${m[2]}`],
  [/^\+(\d+)$/, (m) => `+${m[1]}`],
  [/^React with (.+)$/, (m) => `用 ${m[1]} 回應`],
  [/^(.+) joined$/, (m) => `${m[1]} 已加入`],
  [/^(.+) left the meeting$/, (m) => `${m[1]} 已離開會議`],
  [/^(.+) is hosting this meeting now\.$/, (m) => `${m[1]} 現在是這場會議的主持人。`],
  [/^(.+) is presenting$/, (m) => `${m[1]} 正在分享畫面`],
  [/^(.+) raised their hand$/, (m) => `${m[1]} 舉手了`],
  [/^(.+) \(You\)$/, (m) => `${m[1]}（你）`],
  [/^Connection to (.+) lost — reconnecting…$/, (m) => `與 ${m[1]} 的連線中斷——重新連線中…`],
  [/^Reconnected to (.+)$/, (m) => `已重新連線到 ${m[1]}`],
  [/^Signed in as (.+)$/, (m) => `已以 ${m[1]} 登入`],
  [/^Join (.+)$/, (m) => `加入 ${m[1]}`],
  [/^Open the link for (.+) in a new tab$/, (m) => `在新分頁開啟「${m[1]}」的連結`],
  [/^No meetings today$/, () => "今天沒有會議"],
  [/^No meetings on (.+)$/, (m) => `${m[1]}沒有會議`],
  [/^Week of (.+)$/, (m) => `${m[1]}那一週`],
  [/^(\d+) meetings$/, (m) => `${m[1]} 場會議`],
  [/^(\d+) guests$/, (m) => `${m[1]} 位訪客`],
  [/^(.+), (\d+) meetings?$/, (m) => `${m[1]}，${m[2]} 場會議`],
  [/^(\d+) guests? · Repeats$/, (m) => `${m[1]} 位訪客 · 重複`],
];

export function t(text) {
  if (typeof text !== "string" || locale === "en") return text;
  const hit = catalogs[locale][text];
  if (hit) return hit;
  for (const [re, fn] of patterns) {
    const m = text.match(re);
    if (m) return fn(m);
  }
  return text;
}

// 使用者內容不翻譯：聊天本文與作者名、參與者/浮動名稱、行事曆活動標題、
// 會議連結與代碼、加入前名稱標籤、程式碼區塊。
const SKIP_SELECTOR =
  ".chat-msg-body, .chat-msg-head b, .tile-name, .float-name, " +
  ".agenda-item-title, .agenda-next-title, .info-link-box, .prejoin-name-tag, " +
  "pre, code, [data-no-i18n]";
const ATTRS = ["aria-label", "title", "placeholder"];

function isSkipped(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  return !!el?.closest?.(SKIP_SELECTOR);
}

export function observeTranslations(rootNode = document.body) {
  if (locale === "en" || typeof MutationObserver === "undefined" || !rootNode) return null;
  const translateText = (node) => {
    if (isSkipped(node)) return;
    const raw = node.nodeValue;
    if (!raw) return;
    const trimmed = raw.trim();
    if (!trimmed) return;
    const v = t(trimmed);
    if (v !== trimmed) node.nodeValue = raw.replace(trimmed, v);
  };
  const translateAttrs = (node) => {
    if (node.nodeType !== 1 || isSkipped(node)) return;
    for (const a of ATTRS) {
      const v = node.getAttribute?.(a);
      if (v) {
        const nv = t(v.trim());
        if (nv !== v.trim()) node.setAttribute(a, nv);
      }
    }
  };
  const walk = (node) => {
    if (node.nodeType === 3) { translateText(node); return; }
    if (node.nodeType !== 1 || isSkipped(node)) return;
    translateAttrs(node);
    node.childNodes?.forEach(walk);
  };
  // 批次處理 mutation 並在斷開 observer 時套用翻譯：翻譯節點本身
  // 不會再次觸發 observer，大容器屬性變更也不會逐次重走整棵子樹
  // （那會讓首次渲染變成二次方複雜度、頁面看似空白）。
  const pendingAdded = new Set();
  const pendingSelf = new Set();
  let scheduled = false;
  const obs = new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === "childList") m.addedNodes.forEach((n) => pendingAdded.add(n));
      else pendingSelf.add(m.target);
    }
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const added = [...pendingAdded]; pendingAdded.clear();
      const self = [...pendingSelf]; pendingSelf.clear();
      obs.disconnect();
      try {
        for (const n of added) if (n.isConnected) walk(n);
        for (const n of self) {
          if (!n.isConnected) continue;
          if (n.nodeType === 3) translateText(n);
          else if (n.nodeType === 1) translateAttrs(n);
        }
      } finally {
        obs.observe(rootNode, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
      }
    });
  });
  walk(rootNode);
  obs.observe(rootNode, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  return obs;
}
