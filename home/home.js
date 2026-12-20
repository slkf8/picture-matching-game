// 首頁只讀 games.json（建置時由各遊戲的 game.json 產生），不知道遊戲內部怎樣運作。
const list = document.getElementById("games");

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function gameCard(game, index) {
  const card = element("a", "game");
  card.href = game.url;
  card.style.setProperty("--color", game.color ?? "#6f97dd");
  const strip = element("span", "strip");
  strip.append(element("span", "", "遊戲"), element("span", "", String(index + 1).padStart(2, "0")));
  const cover = element("img", "cover");
  cover.src = game.cover;
  cover.alt = "";
  cover.draggable = false;
  const words = element("span", "words");
  words.append(element("h2", "", game.name), element("p", "", game.description), element("span", "enter", "進入遊戲"));
  const badge = element("span", "badge");
  badge.append(element("span", "strap"), element("span", "clip"), strip, cover, words);
  card.append(badge);
  return card;
}

try {
  const response = await fetch("games.json");
  if (!response.ok) throw new Error(response.status);
  const games = await response.json();
  list.classList.toggle("single", games.length === 1);
  list.replaceChildren(...games.map(gameCard));
} catch {
  list.append(element("p", "error", "載入不到遊戲，請檢查網絡後重新整理。"));
}
