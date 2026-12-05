/* put your event code here */

/* Bước 2: phương thức rút gọn click()
$(".panel").click(function() {
    $("#message").html("You clicked in the panel");
});
*/

/* Bước 3: phương thức on() tổng quát
$(".panel").on("click", function() {
    $("#message").html("You clicked in the panel");
});
*/

/* Bước 4: đặt trong document ready $(function(){ ... })
$(function () {
    $(".panel").on("click", function() {
        $("#message").html("You clicked in the panel");
    });
});
*/

// Bước 5: nối chuỗi (chaining) nhiều handler; click sẽ tắt mousemove bằng off()
$(function () {
    // chaining handlers
    $(".panel")
        .on("mousemove",function (e) {
            $("#message").html("x=" + e.pageX + " y=" + e.pageY);
        })
        .on("mouseleave",function (e) {
            $("#message").html("goodbye!");
        })
        .on("click",function () {
            $("#message").html("stopped move reporting");
            $(".panel").off("mousemove");
        });
});
