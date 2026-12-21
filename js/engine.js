var curCat = 1, activePhone = null, slideIdx = {};
function getImgs(d) {
  if (typeof AUTO_PHOTOS === "undefined") return [];
  var a = AUTO_PHOTOS[d.folder] || [];
  return d.sl ? a.slice(d.sl[0], d.sl[1]) : a;
}
function setCat(c) {
  curCat = c; activePhone = null;
  for (var x = 1; x <= 6; x++) {
    var b = document.getElementById("b" + x);
    if (b) b.className = (x == c) ? "nbtn active" : "nbtn";
  }
  render();
}
function openPhone(id) { activePhone = id; render(); }
function closePhone() { activePhone = null; render(); }
function moveSlide(id, st) {
  var d = null; for (var i = 0; i < CATALOG.length; i++) if (CATALOG[i].id == id) d = CATALOG[i];
  var im = getImgs(d); if (!im.length) return;
  slideIdx[id] = ((slideIdx[id] || 0) + st + im.length) % im.length;
  render();
}
function render() {
  var pb = document.getElementById("planBox");
  pb.style.display = (curCat == 1 || curCat == 4) && !activePhone ? "block" : "none";
  var box = document.getElementById("list");
  if (curCat == 4) { box.innerHTML = ""; return; }
  if (activePhone) {
    var d = null; for (var i = 0; i < CATALOG.length; i++) if (CATALOG[i].id == activePhone) d = CATALOG[i];
    var im = getImgs(d), c = slideIdx[d.id] || 0;
    var gal = im.length ? "<div style='text-align:center;background:#f0f4f8;padding:12px;border:1px solid #b8c7d9'><a href='" + im[c] + "' target='_blank'><img src='" + im[c] + "' style='max-width:100%;max-height:360px;border:1px solid #999;background:#fff'></a><br><button class='sbtn' onclick='moveSlide(" + d.id + ",-1)'>◀ Предыдущее фото</button> <b>Фото " + (c + 1) + " из " + im.length + "</b> <button class='sbtn' onclick='moveSlide(" + d.id + ",1)'>Следующее фото ▶</button><br><div style='margin-top:8px'>" + im.map(function(src, idx){ return "<img src='" + src + "' onclick='slideIdx[" + d.id + "]=" + idx + ";render()' style='height:55px;margin:3px;cursor:pointer;border:" + (idx==c?"2px solid #ff7b00":"1px solid #ccc") + "'>"; }).join("") + "</div></div>" : "<p>Фотографий пока нет</p>";
    var rr = ""; for (var j = 0; j < d.roms.length; j++) rr += "<tr><td><b>" + d.roms[j][0] + "</b></td><td>" + d.roms[j][1] + "</td><td><a href='" + d.roms[j][2] + "' target='_blank' class='dlbtn'>Скачать</a></td></tr>";
    box.innerHTML = "<div class='card'><button class='sbtn' onclick='closePhone()' style='margin-bottom:10px'>⬅ Назад к таблице</button><h3 style='margin:5px 0;color:#0055aa'>" + d.name + " (" + d.year + ")</h3><p>Установленные ОС: <b>" + d.os + "</b></p>" + gal + "<table class='rt' style='margin-top:10px'><tr><th>Прошивка / Порт</th><th>ОС</th><th>Ссылка</th></tr>" + rr + "</table></div>";
    return;
  }
  var rows = "";
  for (var i = 0; i < CATALOG.length; i++) {
    var d = CATALOG[i];
    var ok = (curCat == 1)  (curCat == 2 && d.cat == "LOVE")  (curCat == 3 && d.cat == "HATE")  (curCat == 5 && d.brand == "HTC")  (curCat == 6 && d.brand == "Samsung");
    if (ok) {
      var im = getImgs(d);
      var thumb = im.length ? "<img src='" + im[0] + "' style='height:48px;border:1px solid #ccc'>" : "Нет фото";
      rows += "<tr style='" + (d.cat=="HATE"?"background:#fff5f5":"") + "'><td>" + thumb + "</td><td><a href='javascript:openPhone(" + d.id + ")' style='font-weight:bold;font-size:14px'>" + d.name + " (" + d.year + ")</a></td><td>" + d.os + "</td><td><b>" + im.length + " шт.</b></td><td><button class='dlbtn' onclick='openPhone(" + d.id + ")'>Открыть фото и прошивки</button></td></tr>";
    }
  }
  var title = (curCat == 3) ? "👎 Нелюбимые аппараты" : "🔥 Все мои любимые легендарные телефоны (нажми, чтобы открыть фотки)";
  box.innerHTML = "<div class='card'><div style='font-size:15px;font-weight:bold;color:#1a497d;margin-bottom:8px'>" + title + "</div><table class='rt'><tr><th>Вид</th><th>Модель телефона</th><th>Прошивки</th><th>Фото</th><th>Действие</th></tr>" + (rows || "<tr><td colspan='5'>Список пуст</td></tr>") + "</table></div>";
}
window.onload = render;
