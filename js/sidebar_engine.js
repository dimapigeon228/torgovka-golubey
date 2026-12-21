function initSidebar() {
  var pCount = 0;
  if (typeof AUTO_PHOTOS !== "undefined") { for (var k in AUTO_PHOTOS) pCount += AUTO_PHOTOS[k].length; }
  var rCount = (typeof AUTO_ROMS !== "undefined") ? AUTO_ROMS.length : 0;
  var el = document.getElementById("sideStats");
  if (el) el.innerHTML = "Модулей JS: <b>5 шт.</b><br>Устройств: <b>" + CATALOG.length + "</b><br>Фотографий: <b>" + pCount + "</b><br>Прошивок: <b>" + rCount + "</b><br>Порт: <b>8090</b>";
}
window.onload = function() { initSidebar(); renderCatalog(); };
