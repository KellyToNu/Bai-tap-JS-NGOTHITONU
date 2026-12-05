/* Exercise 10.1 – kiểm tra jQuery đã được nạp thành công */
if (window.jQuery) {
    // Nếu CDN lỗi, thẻ <script> dự phòng sẽ chèn thêm file ../js/jquery-3.1.1.min.js vào trang
    var usedLocal = document.querySelector('script[src$="js/jquery-3.1.1.min.js"]') !== null;
    console.log("jQuery " + jQuery.fn.jquery + " đã được nạp từ " + (usedLocal ? "bản cục bộ (fallback)" : "CDN code.jquery.com"));
    console.log("typeof $ = " + typeof $ + ", $ === jQuery: " + ($ === jQuery));
    $("#msgArea").val("jQuery " + $.fn.jquery + " loaded successfully!");
} else {
    console.error("Không tải được jQuery!");
}
