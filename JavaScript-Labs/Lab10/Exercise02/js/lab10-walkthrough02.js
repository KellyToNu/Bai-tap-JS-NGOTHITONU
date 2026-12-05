/* try the different selection calls here */

// Bước 2: chọn textarea theo id và đặt giá trị bằng val()
var msg = $('#msgArea');
msg.val("here is some new text");

// Bước 3: html() đặt lại nội dung HTML của #first
$('#first').html("new Title");
/* Lưu ý: #first chứa cả <textarea>, nên sau lệnh html() textarea bị thay thế.
   Vì vậy ở bước 4 phần tử #msgArea không còn trên trang (đúng như tài liệu mô tả). */

// Bước 4: attr() đọc thuộc tính
$('#msgArea').val("My class is " + $('#msgArea').attr("class") );
console.log("Số phần tử #msgArea còn lại sau bước 3: " + $('#msgArea').length);

// Bước 5: chọn tất cả <button> và đổi màu nền – không cần vòng lặp
var buttons = $('button');
buttons.css('background-color', 'red');
console.log("Đã đổi màu " + buttons.length + " nút <button>");

// Bước 6: jQuery luôn trả về một tập hợp, kể cả khi chỉ có 1 phần tử
var temp = $('body');
temp.css("background-color", "ivory");

// Bước 7: chaining – thêm class "selected" cho các .center-icons
$('.center-icons').addClass('selected');
