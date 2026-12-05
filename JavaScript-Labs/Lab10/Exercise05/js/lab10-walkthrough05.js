/* put your DOM code here */

$(function () {
    // create a new DOM element
    var img = $('<img src="../images/art/thumbs/13030.jpg" >');
    // and now add the new element after the panel
    var panel = $('.panel');

    // Các cách chèn đã thử lần lượt (mỗi lần chỉ dùng 1 dòng):
    // panel.after(img);      // Bước 2: chèn SAU .panel (ngoài panel)
    // panel.before(img);     // Bước 3: chèn TRƯỚC .panel (ngoài panel)
    // panel.append(img);     // Bước 4: chèn vào CUỐI bên trong panel
    // panel.prepend(img);    // Bước 5: chèn vào ĐẦU bên trong panel
    // img.appendTo(panel);   // Bước 6: tương đương append
    // img.prependTo(panel);  // Bước 7: tương đương prepend
    img.insertBefore(panel);  // Bước 8: tương đương before
});
