// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* your code goes here */

// Bước 2: truy xuất DOM ngay khi script chạy (trong <head>) -> LỖI vì div1 chưa tồn tại
var divToGet = document.getElementById("div1");
alert(divToGet.innerHTML);
