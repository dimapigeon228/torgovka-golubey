function renderDownloads() {
  activePhone = null;
  document.getElementById("planBox").style.display = "none";
  var files = (typeof AUTO_ROMS !== "undefined") ? AUTO_ROMS : [];
  var rows = "";
  for (var i = 0; i < files.length; i++) {
    rows += "<tr><td><b>" + files[i] + "</b></td><td>Загрузки</td><td><a href='roms/" + encodeURIComponent(files[i]) + "' class='dlbtn'>Скачать</a></td></tr>";
  }
  document.getElementById("list").innerHTML = "<div class='card'><button class='sbtn' onclick='setCat(1)'>&lt; Назад</button><h3 style='color:#1a497d'>Архив прошивок и IPA (" + files.length + " шт.)</h3><table class='rt'><tr><th>Файл</th><th>Папка</th><th>Действие</th></tr>" + (rows || "<tr><td colspan='3'>Файлы не найдены</td></tr>") + "</table></div>";
}
