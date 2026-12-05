// Exercise 10.10 – jqXHR Handling

$(function() {
    $('.animLoading').hide();

    function loadCities(url) {
        $('.animLoading').show();
        $("div#results ul").empty();

        $.get(url)
            // done will happen first
            .done(function(data) {
                $.each(data, function(index,value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
                console.log("done(): nhận " + data.length + " thành phố");
            })
            // if error occurs will execute, but before always()
            .fail(function(xhr,status,error) {
                alert("failed loading data - status=" + status +
                      " error=" + error);
            })
            // always should be last
            .always(function(data) {
                console.log("always(): luôn chạy sau cùng");
                $('.animLoading').fadeOut("slow");
            });
    }

    $("#consume").click(function() {
        // Dịch vụ gốc: "http://www.randyconnolly.com/funwebdev/services/travel/cities.php"
        loadCities("../data/cities.json");
    });

    // Phần mở rộng của sinh viên: gọi một URL không tồn tại để kiểm tra nhánh .fail()
    $("#consumeBad").click(function(e) {
        e.preventDefault();
        loadCities("../data/khong-ton-tai.json");
    });
});
