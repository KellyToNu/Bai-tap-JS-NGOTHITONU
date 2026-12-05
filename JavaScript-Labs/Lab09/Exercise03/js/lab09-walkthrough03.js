/* code goes here */

// Bước 1: tạo <p> mới chứa text node rồi gắn vào cuối #first
var first = document.getElementById("first");

var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");

p.appendChild(text);
first.appendChild(p);

// Bước 3: xóa <li id="deleteThisOne"> (mục "chapters") khỏi danh sách
var icons = document.getElementById("iconList");
icons.removeChild( document.getElementById("deleteThisOne") );
