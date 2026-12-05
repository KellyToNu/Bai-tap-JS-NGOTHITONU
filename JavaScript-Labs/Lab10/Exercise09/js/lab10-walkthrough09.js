// Exercise 10.9 – GET Requests

// Dịch vụ gốc: "http://www.randyconnolly.com/funwebdev/services/travel/cities.php"
var url = "../data/cities.json";

/* Bước 3–4: duyệt bằng vòng for và kiểm tra status
$(function() {
    $("#consume").click(function() {
        $.get(url, function (data, status) {
            if (status == "success") {
                var list = "";
                // loop through JSON data and add each city to list
                for (var i=0; i < data.length; i++) {
                    list += data[i].name + "<br>";
                }
                $("#results").html(list);
            }
        });
    });
});
*/

// Bước 5: dùng $.each() để tạo danh sách <li>
$(function() {
    $("#consume").click(function() {
        $("#results").html("<ul></ul>");
        $.get(url, function (data, status) {
            if (status == "success") {
                $.each(data, function(index,value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            }
        });
    });
});
