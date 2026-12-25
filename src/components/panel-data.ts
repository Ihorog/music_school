export type Board = "left" | "screen" | "choice" | "rear" | "keys";

export type Control = {
  id: string;
  name: string;
  board: Board;
  group: string;
  left: string;
  top: string;
  width: string;
  height: string;
  text: string;
  demo: string;
};

export const boards: Record<Board, { src: string; label: string }> = {
  left: { src: "/panel-left.jpg", label: "Ліва панель" },
  screen: { src: "/panel-screen.jpg", label: "Екран" },
  choice: { src: "/panel-choice.jpg", label: "Вибір" },
  rear: { src: "/panel-rear.jpg", label: "Ззаду" },
  keys: { src: "/mk.jpg", label: "Клавіші" },
};

export const controls: Control[] = [
  { id: "power", name: "POWER", board: "left", group: "вмикання", left: "4%", top: "68%", width: "12%", height: "14%", demo: "power", text: "Вмикає і вимикає. Один натиск, і екран світиться." },
  { id: "master", name: "MASTER VOL", board: "left", group: "гучність", left: "16%", top: "26%", width: "22%", height: "16%", demo: "master", text: "Верх хрестика. Спільна гучність: і ритм, і руки. Плюс голосніше все, мінус тихіше все." },
  { id: "accom", name: "ACCOM VOL", board: "left", group: "гучність", left: "16%", top: "44%", width: "22%", height: "16%", demo: "accomp", text: "Низ того самого хрестика. Гучність лише ритму. Руки від неї не тихшають." },
  { id: "tempo", name: "TEMPO", board: "left", group: "хід", left: "44%", top: "28%", width: "10%", height: "34%", demo: "tempo", text: "Швидкість ритму. Плюс швидше, мінус повільніше." },
  { id: "transpose", name: "TRANSPOSE", board: "left", group: "хід", left: "55%", top: "28%", width: "11%", height: "34%", demo: "transpose", text: "Уся клавіатура одразу нижче або вище." },
  { id: "tune", name: "TUNE", board: "left", group: "хід", left: "63%", top: "28%", width: "10%", height: "34%", demo: "tune", text: "Тонко підлаштовує стрій." },
  { id: "sync", name: "SYNC", board: "left", group: "хід", left: "30%", top: "66%", width: "12%", height: "14%", demo: "sync", text: "Ритм чекає першої клавіші і стартує разом із нею." },
  { id: "start", name: "START/STOP", board: "left", group: "хід", left: "51%", top: "66%", width: "14%", height: "20%", demo: "start", text: "Пускає барабани й тарілки. Ще раз зупиняє." },
  { id: "fill", name: "FILL-IN", board: "left", group: "хід", left: "74%", top: "66%", width: "11%", height: "14%", demo: "fill", text: "Коротка барабанна вставка. Потім ритм іде далі." },
  { id: "single", name: "SINGLE", board: "left", group: "акорди", left: "80%", top: "24%", width: "18%", height: "10%", demo: "chord", text: "Акорд одним пальцем." },
  { id: "fingered", name: "FINGERED", board: "left", group: "акорди", left: "80%", top: "35%", width: "18%", height: "10%", demo: "chord", text: "Акорд кількома пальцями, як на піаніно." },
  { id: "bass", name: "BASS", board: "left", group: "акорди", left: "80%", top: "46%", width: "18%", height: "10%", demo: "chord", text: "У супроводі чути бас." },
  { id: "chord", name: "CHORD CLOSE", board: "left", group: "акорди", left: "80%", top: "54%", width: "18%", height: "11%", demo: "chord", text: "Замикає режим акордів. На кнопці підпис саме такий." },
  { id: "metro", name: "METRONOME", board: "screen", group: "біля екрана", left: "21%", top: "53%", width: "10%", height: "12%", demo: "metro", text: "Рівний клац, щоб тримати крок." },
  { id: "onekey", name: "ONE KEY", board: "screen", group: "біля екрана", left: "32%", top: "53%", width: "9%", height: "12%", demo: "onekey", text: "Мелодія зрушується від однієї клавіші." },
  { id: "follow", name: "FOLLOW", board: "screen", group: "біля екрана", left: "42%", top: "53%", width: "10%", height: "12%", demo: "follow", text: "Супровід іде за тим, що граєш." },
  { id: "ensemble", name: "ENSEMBLE", board: "screen", group: "біля екрана", left: "53%", top: "53%", width: "10%", height: "12%", demo: "ensemble", text: "Кілька голосів звучать разом." },
  { id: "demoone", name: "DEMO ONE", board: "screen", group: "біля екрана", left: "64%", top: "53%", width: "10%", height: "12%", demo: "demo", text: "Одна готова пісня." },
  { id: "demoall", name: "DEMO ALL", board: "screen", group: "біля екрана", left: "75%", top: "53%", width: "10%", height: "12%", demo: "demo", text: "Готові пісні одна за одною." },
  { id: "rec", name: "REC", board: "screen", group: "біля екрана", left: "17%", top: "75%", width: "10%", height: "10%", demo: "rec", text: "Починає запис того, що зіграєш." },
  { id: "prog", name: "PROG", board: "screen", group: "біля екрана", left: "28%", top: "75%", width: "9%", height: "10%", demo: "play", text: "Те, що збережено в програмі." },
  { id: "play", name: "PLAY", board: "screen", group: "біля екрана", left: "38%", top: "75%", width: "9%", height: "10%", demo: "play", text: "Відтворює записане." },
  { id: "touch", name: "TOUCH", board: "screen", group: "біля екрана", left: "47%", top: "75%", width: "10%", height: "10%", demo: "touch", text: "Сила натискання змінює гучність. На екрані є позначка TOUCH." },
  { id: "sustain", name: "SUSTAIN", board: "screen", group: "біля екрана", left: "57%", top: "75%", width: "10%", height: "10%", demo: "sustain", text: "Звук тягнеться, коли палець уже знято." },
  { id: "vibrato", name: "VIBRATO", board: "screen", group: "біля екрана", left: "67%", top: "75%", width: "9%", height: "10%", demo: "vibrato", text: "Звук трохи коливається." },
  { id: "split", name: "SPLIT", board: "screen", group: "біля екрана", left: "76%", top: "75%", width: "9%", height: "10%", demo: "split", text: "Клавіатура ділиться надвоє: ліворуч один інструмент, праворуч інший." },
  { id: "perc", name: "KEYBOARD PERCUSSION", board: "screen", group: "біля екрана", left: "85%", top: "75%", width: "10%", height: "10%", demo: "drums", text: "На клавішах ударні, не мелодія." },
  { id: "timbre", name: "TIMBRE", board: "choice", group: "вибір", left: "20%", top: "46%", width: "28%", height: "22%", demo: "timbre", text: "Важіль уліво і жовта кнопка. Далі цифри справа обирають інструмент." },
  { id: "rhythm", name: "RHYTHM", board: "choice", group: "вибір", left: "52%", top: "44%", width: "26%", height: "22%", demo: "rhythm", text: "Важіль управо і синя кнопка. Далі цифри справа обирають ритм." },
  { id: "song", name: "SONG", board: "choice", group: "вибір", left: "38%", top: "30%", width: "24%", height: "16%", demo: "song", text: "Важіль угору. Готова пісня, не окремий ритм і не окремий інструмент." },
  { id: "usb", name: "USB", board: "rear", group: "ззаду", left: "6%", top: "36%", width: "16%", height: "14%", demo: "jack", text: "З’єднання з планшетом або комп’ютером. Кабель уже вставлений." },
  { id: "audio", name: "AUDIO INPUT", board: "rear", group: "ззаду", left: "26%", top: "38%", width: "12%", height: "12%", demo: "jack", text: "Сюди можна подати чужий звук у колонку синтезатора." },
  { id: "mic", name: "MIC", board: "rear", group: "ззаду", left: "40%", top: "38%", width: "12%", height: "12%", demo: "jack", text: "Гніздо мікрофона." },
  { id: "phones", name: "PHONES/OUTPUT", board: "rear", group: "ззаду", left: "56%", top: "37%", width: "12%", height: "14%", demo: "jack", text: "Навушники або вихід на зовнішню колонку." },
  { id: "powerin", name: "12V", board: "rear", group: "ззаду", left: "66%", top: "34%", width: "18%", height: "16%", demo: "jack", text: "Живлення. Штекер уже вставлений." },
  { id: "low", name: "ліва зона клавіш", board: "keys", group: "клавіші", left: "5%", top: "52%", width: "44%", height: "40%", demo: "low", text: "Звук низький. Ліва рука тримає." },
  { id: "high", name: "права зона клавіш", board: "keys", group: "клавіші", left: "50%", top: "52%", width: "45%", height: "40%", demo: "high", text: "Звук високий. Права рука веде пісню." },
];

export function controlById(id: string): Control {
  return controls.find((item) => item.id === id) ?? controls[0];
}
