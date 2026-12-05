/* =====================================================
   Exercise 8.12 – Test Your Knowledge (exercise.html)
   Thay thế các đoạn HTML lặp lại bằng các hàm JavaScript
   sử dụng dữ liệu trong js/travel-data.js
   ===================================================== */

/* Xuất danh sách châu lục */
function outputContinents() {
    var html = "";
    for (var i = 0; i < continents.length; i++) {
        html += '<li class="list-group-item"><a href="#">' + continents[i] + '</a></li>';
    }
    document.write(html);
}

/* Xuất danh sách quốc gia; quốc gia đang chọn được đánh dấu active */
function outputCountries(activeCountry) {
    var html = "";
    for (var i = 0; i < countries.length; i++) {
        if (countries[i] == activeCountry) {
            html += '<li class="list-group-item active">' + countries[i] + '</li>';
        } else {
            html += '<li class="list-group-item"><a href="#">' + countries[i] + '</a></li>';
        }
    }
    document.write(html);
}

/* Xuất một bài viết (post) – trả về chuỗi HTML */
function outputPost(post) {
    var link = "post.php?id=" + post.id;
    var html = '<div class="row">';
    html += '<div class="col-md-2">';
    html += '<a href="' + link + '"><img src="../images/travel/' + post.thumb + '" alt="' + post.title + '" class="img-thumbnail"/></a>';
    html += '</div>';
    html += '<div class="col-md-10">';
    html += '<h2>' + post.title + '</h2>';
    html += '<div class="details">Posted by ' + post.user;
    html += '<span class="pull-right">' + post.postdate + '</span></div>';
    html += '<p class="excerpt">' + post.excerpt + '</p>';
    html += '<p><a href="' + link + '" class="btn btn-primary btn-sm">Read more</a></p>';
    html += '</div></div>';
    return html;
}

/* Xuất toàn bộ danh sách bài viết, ngăn cách bằng <hr/> */
function outputPosts() {
    for (var i = 0; i < posts.length; i++) {
        document.write(outputPost(posts[i]));
        if (i < posts.length - 1) {
            document.write("<hr/>");
        }
    }
}

/* Xuất thanh phân trang: tổng số trang và trang hiện tại */
function outputPagination(totalPages, currentPage) {
    var html = '<ul class="pagination">';
    html += '<li><a href="#">&laquo;</a></li>';
    for (var page = 1; page <= totalPages; page++) {
        if (page == currentPage) {
            html += '<li class="active"><a href="#">' + page + '</a></li>';
        } else {
            html += '<li><a href="#">' + page + '</a></li>';
        }
    }
    html += '<li><a href="#">&raquo;</a></li>';
    html += '</ul>';
    document.write(html);
}
