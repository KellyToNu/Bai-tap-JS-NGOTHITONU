// define functions in this file

/* Bước 1: hàm tự xuất HTML
function outputBox() {
   document.write("<div class='movingDiv' id='div1'>");
   document.write("This is div 1");
   document.write("</div>");
}
*/

/* Bước 4: hàm trả về chuỗi thay vì tự xuất
function outputBox() {
   var box = "<div class='movingDiv' id='div1'>";
   box += "This is div 1";
   box += "</div>";
   return box;
}
*/

// Bước 8: biến này có phạm vi toàn cục (global scope)
var boxClass = 'movingDiv';

// Bước 6 + 8 + 10: hàm có tham số
function outputBox(num) {
   // Bước 9: khi khai báo "var box" -> box chỉ tồn tại trong hàm,
   //         console.log(box) bên ngoài báo lỗi "box is not defined".
   // Bước 10: bỏ từ khóa var -> box trở thành biến toàn cục (dễ gây bug!)
   box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}
