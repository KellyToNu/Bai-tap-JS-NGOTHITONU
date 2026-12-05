/* add code here */

// Bước 2–4: tạo mảng, thêm Sat vào cuối (push) và Sun vào đầu (unshift)
var daysOfWeek = new Array("Mon","Tues","Wed","Thur", "Fri");
//document.write(daysOfWeek+"<br>");
daysOfWeek.push("Sat");
//document.write(daysOfWeek+"<br/>");
daysOfWeek.unshift("Sun");
//document.write(daysOfWeek + "<br/>");   // Bước 5: đã comment lại

// Bước 6–7: duyệt mảng để tạo dòng tiêu đề của bảng
var i, day;
document.write("<table border=1>");
document.write("<tr>");
for (i = 0; i < daysOfWeek.length; i++) {
    if (daysOfWeek[i].length < 4)
        day = daysOfWeek[i];
    else
        day = "<em>" + daysOfWeek[i] + "</em>";
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// Bước 8: thêm các vòng lặp xuất ngày 1 -> 30 (tháng bắt đầu từ Chủ nhật)
var daysInMonth = 30;
var dayNumber = 1;
while (dayNumber <= daysInMonth) {
    document.write("<tr>");
    for (i = 0; i < daysOfWeek.length; i++) {
        if (dayNumber <= daysInMonth) {
            document.write("<td>" + dayNumber + "</td>");
        } else {
            document.write("<td></td>");   // ô trống ở cuối tháng
        }
        dayNumber++;
    }
    document.write("</tr>");
}
document.write("</table>");
