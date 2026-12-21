var burgers = 0, squishes = 0;
function renderGame() {
  activePhone = null;
  document.getElementById("planBox").style.display = "none";
  var size = 90 + burgers * 12;
  document.getElementById("list").innerHTML = "<div class='card' style='text-align:center'>" +
    "<button class='sbtn' onclick='setCat(1)' style='float:left'>⬅ Назад</button>" +
    "<h3 style='color:#cc5200'>🍔 Мини-игра: «А где Америку кормят бургерами?»</h3>" +
    "<p><b>Голубь-программист:</b> «Курлык! Накорми Америку бургерами до размера БелАЗа, а потом жмякай его животик!»</p>" +
    "<div style='margin:15px auto;width:" + size + "px;height:" + size + "px;border-radius:50%;background:#4a90e2;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;border:4px solid #1a497d;cursor:pointer;user-select:none' onclick='squishes++;renderGame()'>😎 АМЕРИКА<br>(" + (20 + burgers) + " кг)</div>" +
    "<p>Съедено бургеров: <b>" + burgers + "</b> | Пожмякали животик: <b>" + squishes + " раз</b></p>" +
    "<button class='dlbtn' style='padding:8px 14px;font-size:13px' onclick='burgers++;renderGame()'>🍔 Дать бургер из Мак.by (+1 кг)</button> " +
    "<button class='sbtn' style='padding:8px 14px;font-size:13px' onclick='squishes++;renderGame()'>👉 Жмякнуть животик!</button>" +
    "</div>";
}
