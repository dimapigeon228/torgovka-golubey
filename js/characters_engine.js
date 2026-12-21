function renderCharacters() {
  activePhone = null;
  document.getElementById("planBox").style.display = "none";
  document.getElementById("list").innerHTML = "<div class='card'><button class='sbtn' onclick='setCat(1)'>⬅ Назад</button><h3 style='color:#1a497d'>🕊️ Состав группы и админов</h3><table class='rt'><tr><th>Персонаж</th><th>Рост</th><th>Вес</th><th>Особенность</th></tr>" +
    "<tr style='background:#e6f2ff'><td><b>Голубь-программист (PIGEONDIMA228)</b></td><td>146 см</td><td>27,0 кг</td><td>Главный админ в круглых очках и наушниках</td></tr>" +
    "<tr style='background:#f9f9ff'><td><b>Белая Голубка (подруга Голубя)</b></td><td>138 см</td><td>23,5 кг</td><td>Модератор чата в белом пушистом свитере</td></tr>" +
    "<tr><td><b>Россия</b> (6,5 лет)</td><td>117 см</td><td>20,5 кг</td><td>В большой папиной ушанке, самый высокий в группе</td></tr>" +
    "<tr><td><b>Америка</b> (6 лет)</td><td>115 см</td><td>26,0 кг</td><td>В солнечных очках, режим «БелАЗ» после бургеров</td></tr>" +
    "<tr><td><b>Германия</b> (6 лет)</td><td>113 см</td><td>19,8 кг</td><td>С блокнотиком и строгим расписанием</td></tr>" +
    "<tr><td><b>Беларусь</b> (5,5 лет)</td><td>109 см</td><td>18,0 кг</td><td>С картошечкой и булочкой с маком (+1 см выше Польши)</td></tr>" +
    "<tr><td><b>Польша</b> (6 лет)</td><td>108 см</td><td>17,8 кг</td><td>С крылышками, напарник Беларуси</td></tr>" +
    "<tr><td><b>Тайвань</b> (6 лет)</td><td>108 см</td><td>24,5 кг</td><td>Инженер по микросхемам (второй «БелАЗ» после бургера)</td></tr>" +
    "</table></div>";
}
