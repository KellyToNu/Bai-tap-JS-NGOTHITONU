/* put your animation code here */

$(function() {
    /* Bước 2: animate 1 thuộc tính
    $("button").click(function(){
        $("#box").animate({left: '495px'});
    });
    */

    /* Bước 3: animate 3 thuộc tính cùng lúc
    $("button").click(function(){
        $("#box").animate({
            left: '495px',
            opacity: '1',
            height: '50px'
        });
    });
    */

    // Bước 4: chuỗi 3 animation – mỗi animation chạy sau khi animation trước kết thúc
    $("button").click(function(){
        $("#box")
            .animate({
                left: '495px',
                opacity: '1',
                height: '50px'
            })
            .animate({top: '400px', opacity: '0.2'})
            .animate({height: '200px'}, 2000);
    });
});
