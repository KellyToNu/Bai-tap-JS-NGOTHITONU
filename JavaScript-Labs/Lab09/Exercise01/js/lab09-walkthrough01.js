/* code goes here */

// Bước 2: chọn <textarea> theo id và gán giá trị
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// Bước 3–4: đổi nội dung tiêu đề
// var title = document.getElementById("pageTitle");
// title.innerHTML = "New Title";
document.getElementById("pageTitle").innerHTML = "Even newer title";

// Bước 5–6: innerHTML (giữ thẻ) và innerText (chỉ lấy chữ)
// msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

// Bước 7: đọc thuộc tính bằng getAttribute
msg.value = "My class is " + msg.getAttribute("class");
console.log("Bước 7 ->", msg.value);

// Bước 8: getElementsByTagName trả về một tập hợp phần tử
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

// Bước 9: lấy nội dung tất cả thẻ <span>
elem = document.getElementsByTagName("span");
for (i=0; i<elem.length; i++) {
    document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}
console.log("Bước 9 ->", document.getElementById("msgArea").value);

// Bước 10: getElementsByClassName
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (i=0; i<counts.length; i++) {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}
console.log("Bước 10 ->", document.getElementById("msgArea").value);

// Bước 11: querySelector – phần tử khớp đầu tiên
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;
console.log("Bước 11 ->", document.getElementById("msgArea").value);

// Bước 12: querySelectorAll – tất cả phần tử khớp
ps = document.querySelectorAll("#first p");
for (i=0; i<ps.length; i++) {
    document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}
console.log("Bước 12 ->", document.getElementById("msgArea").value);

// Bước 13: ẩn textarea bằng class "hidden" của Bootstrap
document.getElementById("msgArea").setAttribute("class", "hidden");

// Bước 14: đổi màu nền khối #features
document.getElementById("features").style.backgroundColor = "green";
