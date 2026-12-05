/* try the different advanced selection calls here */

// Bước 2: bộ chọn :password – chọn tất cả ô mật khẩu
// $(':password').css('background-color', 'yellow');   // Bước 3: đã comment lại

// Bước 4: :nth-child(4n) – chọn mọi phần tử con thứ 4, 8, ... trong form
$('form :nth-child(4n)').css('background-color', 'yellow');

// Bước 5: :contains() – chọn các <label> có chứa chữ "word"
$('label:contains("word")').css("color", "black");
