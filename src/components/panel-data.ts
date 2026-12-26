export type Board = "left" | "screen" | "choice" | "rear" | "keys";
export const SPEECH_DICTIONARY: Record<string, string> = {
  "MK-906": "Ем Ка дев'ятсот шість", VOL: "Гучність", VOLUME: "Гучність",
  TEMPO: "Темп", CHORD: "Акорди", LFO: "Модулятор низької частоти",
  POWER: "Живлення", DEMO: "Демонстрація", REC: "Запис", PLAY: "Відтворення",
  STOP: "Стоп", TONE: "Тембр", RHYTHM: "Ритм", "START/STOP": "Старт і стоп",
  SYNCH: "Синхронізація", SYNC: "Синхронізація", "FILL IN": "Брейк, заповнення",
  "FILL-IN": "Брейк, заповнення", VIBRATO: "Вібрато", SUSTAIN: "Сустейн, подовження звуку",
  "MASTER VOL": "Загальна гучність", "ACCOM VOL": "Гучність акомпанементу",
  TRANSPOSE: "Транспонування", TUNE: "Точне налаштування висоти звуку",
  SINGLE: "Акорди одним пальцем", FINGERED: "Акорди кількома пальцями",
  BASS: "Бас", "CHORD CLOSE": "Вимкнення акордів", METRONOME: "Метроном",
  "ONE KEY": "Навчання однією клавішею", FOLLOW: "Повторюй за інструментом",
  ENSEMBLE: "Ансамбль", "DEMO ONE": "Одна демонстраційна пісня",
  "DEMO ALL": "Усі демонстраційні пісні", PROG: "Програмування ритму",
  TOUCH: "Чутливість до натискання", SPLIT: "Поділ клавіатури",
  "KEYBOARD PERCUSSION": "Ударні на клавішах", TIMBRE: "Тембр", SONG: "Пісня",
  USB: "Ю ес бі", "AUDIO INPUT": "Аудіовхід", MIC: "Мікрофон",
  "PHONES/OUTPUT": "Навушники або аудіовихід", "12V": "Дванадцять вольт",
};

export function getSpeechText(label: string, explicitSpeechText?: string): string {
  return explicitSpeechText || (SPEECH_DICTIONARY[label.trim().toUpperCase()] ?? label);
}


export interface PanelControl {
  speechText: string;
  id: string;
  label: string;
  board: Board;
  group: string;
  left: string;
  top: string;
  width: string;
  height: string;
  description: string;
  demo: string;
};

export const boards: Record<Board, { src: string; label: string }> = {
  left: { src: "/panel-left.webp", label: "Ліва панель" },
  screen: { src: "/panel-screen.webp", label: "Екран" },
  choice: { src: "/panel-choice.jpg", label: "Вибір" },
  rear: { src: "/panel-rear.webp", label: "Ззаду" },
  keys: { src: "/mk.jpg", label: "Клавіші" },
};

export const controls: PanelControl[] = ([
  { id: "power", label: "POWER", board: "left", group: "вмикання", left: "4%", top: "68%", width: "12%", height: "14%", demo: "power", description: "Вмикає і вимикає. Один натиск, і екран світиться." },
  { id: "master", label: "MASTER VOL", board: "left", group: "гучність", left: "16%", top: "26%", width: "22%", height: "16%", demo: "master", description: "Верх хрестика. Спільна гучність: і ритм, і руки. Плюс голосніше все, мінус тихіше все." },
  { id: "accom", label: "ACCOM VOL", board: "left", group: "гучність", left: "16%", top: "44%", width: "22%", height: "16%", demo: "accomp", description: "Низ того самого хрестика. Гучність лише ритму. Руки від неї не тихшають." },
  { id: "tempo", label: "TEMPO", board: "left", group: "хід", left: "44%", top: "28%", width: "10%", height: "34%", demo: "tempo", description: "Швидкість ритму. Плюс швидше, мінус повільніше." },
  { id: "transpose", label: "TRANSPOSE", board: "left", group: "хід", left: "55%", top: "28%", width: "11%", height: "34%", demo: "transpose", description: "Уся клавіатура одразу нижче або вище." },
  { id: "tune", label: "TUNE", board: "left", group: "хід", left: "63%", top: "28%", width: "10%", height: "34%", demo: "tune", description: "Тонко підлаштовує стрій." },
  { id: "sync", label: "SYNC", board: "left", group: "хід", left: "30%", top: "66%", width: "12%", height: "14%", demo: "sync", description: "Ритм чекає першої клавіші і стартує разом із нею." },
  { id: "start", label: "START/STOP", board: "left", group: "хід", left: "51%", top: "66%", width: "14%", height: "20%", demo: "start", description: "Пускає барабани й тарілки. Ще раз зупиняє." },
  { id: "fill", label: "FILL-IN", board: "left", group: "хід", left: "74%", top: "66%", width: "11%", height: "14%", demo: "fill", description: "Коротка барабанна вставка. Потім ритм іде далі." },
  { id: "single", label: "SINGLE", board: "left", group: "акорди", left: "80%", top: "24%", width: "18%", height: "10%", demo: "chord", description: "Акорд одним пальцем." },
  { id: "fingered", label: "FINGERED", board: "left", group: "акорди", left: "80%", top: "35%", width: "18%", height: "10%", demo: "chord", description: "Акорд кількома пальцями, як на піаніно." },
  { id: "bass", label: "BASS", board: "left", group: "акорди", left: "80%", top: "46%", width: "18%", height: "10%", demo: "chord", description: "У супроводі чути бас." },
  { id: "chord", label: "CHORD CLOSE", board: "left", group: "акорди", left: "80%", top: "54%", width: "18%", height: "11%", demo: "chord", description: "Замикає режим акордів. На кнопці підпис саме такий." },
  { id: "metro", label: "METRONOME", board: "screen", group: "біля екрана", left: "21%", top: "53%", width: "10%", height: "12%", demo: "metro", description: "Рівний клац, щоб тримати крок." },
  { id: "onekey", label: "ONE KEY", board: "screen", group: "біля екрана", left: "32%", top: "53%", width: "9%", height: "12%", demo: "onekey", description: "Мелодія зрушується від однієї клавіші." },
  { id: "follow", label: "FOLLOW", board: "screen", group: "біля екрана", left: "42%", top: "53%", width: "10%", height: "12%", demo: "follow", description: "Супровід іде за тим, що граєш." },
  { id: "ensemble", label: "ENSEMBLE", board: "screen", group: "біля екрана", left: "53%", top: "53%", width: "10%", height: "12%", demo: "ensemble", description: "Кілька голосів звучать разом." },
  { id: "demoone", label: "DEMO ONE", board: "screen", group: "біля екрана", left: "64%", top: "53%", width: "10%", height: "12%", demo: "demo", description: "Одна готова пісня." },
  { id: "demoall", label: "DEMO ALL", board: "screen", group: "біля екрана", left: "75%", top: "53%", width: "10%", height: "12%", demo: "demo", description: "Готові пісні одна за одною." },
  { id: "rec", label: "REC", board: "screen", group: "біля екрана", left: "17%", top: "75%", width: "10%", height: "10%", demo: "rec", description: "Починає запис того, що зіграєш." },
  { id: "prog", label: "PROG", board: "screen", group: "біля екрана", left: "28%", top: "75%", width: "9%", height: "10%", demo: "play", description: "Те, що збережено в програмі." },
  { id: "play", label: "PLAY", board: "screen", group: "біля екрана", left: "38%", top: "75%", width: "9%", height: "10%", demo: "play", description: "Відтворює записане." },
  { id: "touch", label: "TOUCH", board: "screen", group: "біля екрана", left: "47%", top: "75%", width: "10%", height: "10%", demo: "touch", description: "Сила натискання змінює гучність. На екрані є позначка TOUCH." },
  { id: "sustain", label: "SUSTAIN", board: "screen", group: "біля екрана", left: "57%", top: "75%", width: "10%", height: "10%", demo: "sustain", description: "Звук тягнеться, коли палець уже знято." },
  { id: "vibrato", label: "VIBRATO", board: "screen", group: "біля екрана", left: "67%", top: "75%", width: "9%", height: "10%", demo: "vibrato", description: "Звук трохи коливається." },
  { id: "split", label: "SPLIT", board: "screen", group: "біля екрана", left: "76%", top: "75%", width: "9%", height: "10%", demo: "split", description: "Клавіатура ділиться надвоє: ліворуч один інструмент, праворуч інший." },
  { id: "perc", label: "KEYBOARD PERCUSSION", board: "screen", group: "біля екрана", left: "85%", top: "75%", width: "10%", height: "10%", demo: "drums", description: "На клавішах ударні, не мелодія." },
  { id: "timbre", label: "TIMBRE", board: "choice", group: "вибір", left: "20%", top: "46%", width: "28%", height: "22%", demo: "timbre", description: "Важіль уліво і жовта кнопка. Далі цифри справа обирають інструмент." },
  { id: "rhythm", label: "RHYTHM", board: "choice", group: "вибір", left: "52%", top: "44%", width: "26%", height: "22%", demo: "rhythm", description: "Важіль управо і синя кнопка. Далі цифри справа обирають ритм." },
  { id: "song", label: "SONG", board: "choice", group: "вибір", left: "38%", top: "30%", width: "24%", height: "16%", demo: "song", description: "Важіль угору. Готова пісня, не окремий ритм і не окремий інструмент." },
  { id: "usb", label: "USB", board: "rear", group: "ззаду", left: "6%", top: "36%", width: "16%", height: "14%", demo: "jack", description: "З’єднання з планшетом або комп’ютером. Кабель уже вставлений." },
  { id: "audio", label: "AUDIO INPUT", board: "rear", group: "ззаду", left: "26%", top: "38%", width: "12%", height: "12%", demo: "jack", description: "Сюди можна подати чужий звук у колонку синтезатора." },
  { id: "mic", label: "MIC", board: "rear", group: "ззаду", left: "40%", top: "38%", width: "12%", height: "12%", demo: "jack", description: "Гніздо мікрофона." },
  { id: "phones", label: "PHONES/OUTPUT", board: "rear", group: "ззаду", left: "56%", top: "37%", width: "12%", height: "14%", demo: "jack", description: "Навушники або вихід на зовнішню колонку." },
  { id: "powerin", label: "12V", board: "rear", group: "ззаду", left: "66%", top: "34%", width: "18%", height: "16%", demo: "jack", description: "Живлення. Штекер уже вставлений." },
  { id: "low", label: "ліва зона клавіш", board: "keys", group: "клавіші", left: "5%", top: "52%", width: "44%", height: "40%", demo: "low", description: "Звук низький. Ліва рука тримає." },
  { id: "high", label: "права зона клавіш", board: "keys", group: "клавіші", left: "50%", top: "52%", width: "45%", height: "40%", demo: "high", description: "Звук високий. Права рука веде пісню." },
] satisfies Omit<PanelControl, "speechText">[]).map(item => ({ ...item, speechText: getSpeechText(item.label) }));

export function controlById(id: string): PanelControl {
  return controls.find((item) => item.id === id) ?? controls[0];
}
