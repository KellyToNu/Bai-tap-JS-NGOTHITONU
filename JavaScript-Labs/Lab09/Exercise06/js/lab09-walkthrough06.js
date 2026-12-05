// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* your code goes here */

// Bước 7: gắn sự kiện mouseover cho tất cả .movingDiv sau khi trang tải xong
window.addEventListener("load", function(){
    var divs = document.querySelectorAll(".movingDiv");
    for (i=0; i<divs.length; i++)
    {
        divs[i].addEventListener("mouseover", function (e) {
            // Bước 9: đặt breakpoint / watch tại dòng dưới để xem e và e.target
            alert("triggered by " + e.target.id);
        });
    }
});
