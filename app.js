const STORAGE_KEY = 'count';

// 保存値の文字列を検証する。0以上の整数を表す文字列だけを採用し、それ以外は 0。
function parseCount(raw) {
  if (raw === null) return 0;
  const n = Number(raw);
  // String(n) === raw で '1e5' や ' 5' のような別表記を弾く
  return Number.isInteger(n) && n >= 0 && String(n) === raw ? n : 0;
}

// localStorage が使えない環境では fallback を返す
function loadCount(fallback) {
  try {
    return parseCount(localStorage.getItem(STORAGE_KEY));
  } catch (e) {
    return fallback;
  }
}

function saveCount(value) {
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
  } catch (e) {
    // localStorage が使えない環境では保存せずに続行する
  }
}

let count = loadCount(0);
const el = document.getElementById('count');
el.textContent = count;

function render(value) {
  count = value;
  el.textContent = count;
}

function update(value) {
  render(value);
  saveCount(count);
}

// 他タブの更新を上書きしないよう、クリックのたびに最新値を読み直す
document.getElementById('plus').addEventListener('click', () => update(loadCount(count) + 1));
document.getElementById('reset').addEventListener('click', () => update(0));

// 他タブで値が変わったら表示だけ同期する（保存はしない）。key が null は clear() のとき。
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY || e.key === null) {
    render(parseCount(e.newValue));
  }
});
