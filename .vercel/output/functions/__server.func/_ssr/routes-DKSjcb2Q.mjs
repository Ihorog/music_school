import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Play, c as Keyboard, i as Power, l as Disc3, o as Music, r as RotateCcw, s as ListMusic, t as Volume2, u as ChevronRight } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DKSjcb2Q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var rooms = [
	{
		id: "power",
		fold: "01",
		name: "Увімкнути",
		button: "POWER",
		where: "Зліва. Маленька червона кнопка.",
		lines: ["Натисни її один раз.", "Екран засвітиться. Це і є початок."],
		say: "Знайди зліва маленьку червону кнопку. На ній написано павер. Натисни один раз.",
		zones: ["power"],
		icon: "power"
	},
	{
		id: "start",
		fold: "02",
		name: "Ритм пішов",
		button: "START / STOP",
		where: "Помаранчева кнопка запуску.",
		lines: ["Натисни її — підуть барабани й тарілки.", "Ще раз — зупиняться."],
		say: "Тепер помаранчева кнопка старт. Натисни — і піде ритм. Барабани й тарілки.",
		zones: ["start"],
		icon: "play"
	},
	{
		id: "loud",
		fold: "03",
		name: "Гучності",
		button: "MASTER · ACCOMP",
		where: "Їх дві. Це не одна й та сама.",
		lines: [
			"MASTER — спільна. Усе разом: і ти, і ритм.",
			"ACCOMP — тільки ритм, який грає сам.",
			"Те, що граєш руками, чутно в спільній."
		],
		say: "Гучність не одна. Майстер — спільна, усе разом. Акомпанемент — тільки ритм.",
		zones: ["master", "accomp"],
		icon: "volume"
	},
	{
		id: "rhythm",
		fold: "04",
		name: "Який ритм",
		button: "RHYTHM",
		where: "Спочатку ритм. Клавіші потім.",
		lines: [
			"Натисни RHYTHM, потім цифру — номер ритму.",
			"Слухай барабани й тарілки.",
			"TEMPO плюс — швидше. Мінус — повільніше."
		],
		say: "Натисни ритм, потім цифру. Обери барабани й тарілки. Темпо змінює швидкість.",
		zones: ["rhythm"],
		icon: "rhythm"
	},
	{
		id: "voice",
		fold: "05",
		name: "Чим грати",
		button: "TIMBRE",
		where: "Інструмент твоїх рук.",
		lines: ["Натисни TIMBRE, потім цифру.", "Так обираєш, чим звучать клавіші."],
		say: "Натисни тімбр, потім цифру. Так обираєш, чим грати.",
		zones: ["timbre"],
		icon: "music"
	},
	{
		id: "keys",
		fold: "06",
		name: "Клавіші",
		button: "Два пальці",
		where: "Ліворуч низько. Праворуч високо.",
		lines: [
			"Ліва рука тримає низькі.",
			"Права веде пісню — там звук вищий.",
			"Не треба вгадувати. Просто два пальці."
		],
		say: "Ліворуч звук низький. Праворуч високий. Лівою тримай, правою веди пісню.",
		zones: ["keys"],
		icon: "keys"
	},
	{
		id: "demo",
		fold: "07",
		name: "Готові пісні",
		button: "DEMO",
		where: "Список уже всередині.",
		lines: ["Натисни DEMO, потім цифру.", "Пісня грає сама. Можна грати поверх."],
		say: "Демо — готові пісні. Натисни демо і цифру. Можна грати разом із піснею.",
		zones: ["demo"],
		icon: "list"
	},
	{
		id: "own",
		fold: "08",
		name: "Своя",
		button: "RECORD",
		where: "Запис, своє, і спів разом.",
		lines: ["RECORD — записати те, що граєш. Потім відтворити.", "Караоке — готова пісня грає, а ти співаєш."],
		say: "Рекорд записує твою гру. Караоке — коли пісня грає, а ти співаєш.",
		zones: ["record"],
		icon: "disc"
	}
];
var zoneMeta = [
	{
		id: "power",
		label: "POWER"
	},
	{
		id: "start",
		label: "START"
	},
	{
		id: "master",
		label: "MASTER"
	},
	{
		id: "accomp",
		label: "ACCOMP"
	},
	{
		id: "rhythm",
		label: "RHYTHM"
	},
	{
		id: "timbre",
		label: "TIMBRE"
	},
	{
		id: "demo",
		label: "DEMO"
	},
	{
		id: "record",
		label: "REC"
	},
	{
		id: "keys",
		label: "клавіші · ліворуч низько → праворуч високо",
		wide: true
	}
];
var STORE = "mk-space-v1";
function speak(text) {
	if (typeof window === "undefined" || !window.speechSynthesis) return;
	const utterance = new SpeechSynthesisUtterance(text);
	utterance.lang = "uk-UA";
	utterance.rate = .9;
	window.speechSynthesis.cancel();
	window.speechSynthesis.speak(utterance);
}
function Icon({ name }) {
	const common = {
		className: "size-5",
		strokeWidth: 1.75,
		"aria-hidden": true
	};
	if (name === "power") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { ...common });
	if (name === "play") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { ...common });
	if (name === "volume") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { ...common });
	if (name === "rhythm") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMark, {});
	if (name === "music") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { ...common });
	if (name === "keys") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { ...common });
	if (name === "list") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListMusic, { ...common });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disc3, { ...common });
}
function AudioMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-end gap-0.5",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-0.5 bg-current" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3.5 w-0.5 bg-current" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-0.5 bg-current" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-4 w-0.5 bg-current" })
		]
	});
}
function Space() {
	const [open, setOpen] = (0, import_react.useState)(rooms[0].id);
	const [done, setDone] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORE);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) setDone(parsed);
			}
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(STORE, JSON.stringify(done));
	}, [done, ready]);
	const index = Math.max(0, rooms.findIndex((room) => room.id === open));
	const room = rooms[index];
	const isLast = index === rooms.length - 1;
	function go(id, aloud = false) {
		setOpen(id);
		if (aloud) {
			const next = rooms.find((item) => item.id === id);
			if (next) speak(next.say);
		}
	}
	function next() {
		setDone((current) => current.includes(room.id) ? current : [...current, room.id]);
		if (isLast) {
			go(rooms[0].id, true);
			return;
		}
		go(rooms[index + 1].id, true);
	}
	function resetPath() {
		setDone([]);
		go(rooms[0].id);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex h-dvh flex-col bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-baseline justify-between gap-4 px-4 py-3 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-serif text-lg tracking-tight text-fg",
				children: "Простір МК"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "торкнись складки — простір розгорнеться"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "shrink-0 text-sm text-amber",
				children: [room.fold, " / 08"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-0 flex-1 flex-col gap-2 px-3 pb-3 sm:flex-row sm:px-4 sm:pb-4",
			children: rooms.map((item) => {
				const isOpen = item.id === room.id;
				const isDone = done.includes(item.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: isOpen ? "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl bg-paper text-ink" : "flex h-12 shrink-0 sm:h-auto sm:w-14 sm:flex-col",
					children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sheet-in flex min-h-0 flex-1 flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 border-b border-ink/10 px-5 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-10 items-center justify-center rounded-full bg-ink text-paper",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: item.icon })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs tracking-widest text-ink/60",
										children: item.button
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-serif text-2xl leading-tight sm:text-3xl",
										children: item.name
									})] })]
								}), isDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs tracking-wide text-ink/50",
									children: "вже була"
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-h-0 flex-1 overflow-auto px-5 py-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base text-ink/70",
										children: item.where
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-3 space-y-2",
										children: item.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "font-serif text-lg leading-snug sm:text-xl",
											children: line
										}, line))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-5 grid grid-cols-4 gap-1.5",
										"aria-label": "Де це на панелі",
										children: zoneMeta.map((zone) => {
											const lit = item.zones.includes(zone.id);
											const zoneRoom = rooms.find((entry) => entry.zones.includes(zone.id));
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => zoneRoom && go(zoneRoom.id),
												className: (zone.wide ? "col-span-4 h-11 " : "h-11 ") + "rounded-md px-2 text-xs tracking-wide " + (lit ? zone.id === "power" ? "bg-power text-paper" : "bg-ink text-paper" : "bg-ink/10 text-ink/70"),
												children: zone.label
											}, zone.id);
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 border-t border-ink/10 px-5 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => speak(item.say),
										className: "h-11 rounded-full border border-ink/20 px-4 text-sm",
										children: "Сказати"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: next,
										className: "inline-flex h-11 items-center gap-1 rounded-full bg-ink px-5 text-sm text-paper",
										children: [isLast ? "З початку" : "Далі", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											className: "size-4",
											"aria-hidden": "true"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: resetPath,
										className: "ml-auto inline-flex h-11 items-center gap-1 px-2 text-sm text-ink/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
											className: "size-3.5",
											"aria-hidden": "true"
										}), "скинути"]
									})
								]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => go(item.id),
						"aria-expanded": false,
						className: "flex h-full w-full items-center gap-3 rounded-2xl border border-line bg-panel px-3 text-left sm:flex-col sm:justify-between sm:px-0 sm:py-3 " + (item.id === "power" ? "text-power" : "text-fg"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-amber",
								children: item.fold
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-sm sm:hidden",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "fold-name hidden text-sm tracking-wide sm:inline",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "size-1.5 rounded-full " + (isDone ? "bg-amber" : "bg-line"),
								"aria-hidden": "true"
							})
						]
					})
				}, item.id);
			})
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Space, {});
}
export { Home as component };
