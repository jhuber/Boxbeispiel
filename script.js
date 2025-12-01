function addItem() {
  var container = document.getElementById("container");
  var item = document.createElement("div");
  item.setAttribute("class", "item");
  item.style.backgroundColor =
    "#" + Math.floor(Math.random() * 16777215).toString(16);
  container.appendChild(item);
  console.log(container.children);
  document.getElementById("boxcounter").innerHTML = container.children.length;
}

function removeItem() {
  var container = document.getElementById("container");
  container.lastChild.remove();
  document.getElementById("boxcounter").innerHTML = container.children.length;
}
