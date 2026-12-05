/* code goes here */

/* Bước 2–5 thực hiện trực tiếp trong Console:
     document.getElementById("first")
     document.getElementById("first").firstChild              -> #text (khoảng trắng)
     document.getElementById("first").firstChild.nextSibling  -> <h1 id="pageTitle">
     document.getElementById("first").parentNode              -> <div class="container">
*/

// Bước 6: duyệt các node con của #stories
var stories = document.getElementById("stories");
for (i=0;i<stories.childNodes.length; i++)
{
    console.log("child " + i + " =" + stories.childNodes[i] +
                " nodeType=" + stories.childNodes[i].nodeType);

    // Bước 7: chỉ đổi màu nền các node KHÔNG phải text (nodeType 1 = element)
    if (stories.childNodes[i].nodeType == 1) {
        stories.childNodes[i].style.backgroundColor = "#FFE393";
    }
}
