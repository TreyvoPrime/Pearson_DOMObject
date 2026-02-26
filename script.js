
add = document.getElementById("add");
let  = []
var colors = [
    '#27F57D', '#27D3F5', '#31327A',
    '#648F5D', '#D43D6A', '#CF6B19'
    ,'#5B146B', '#5BBD17', '#C22180'
];

function new_list () {
    const li = document.createElement("li")
    for (let i = 1; i <= 1000; i++ ) {
        li.textContent = "Item " + i;

    }
    let random_color = colors[(Math.floor(
    Math.random() * colors.length))];
    console.log(random_color)
    const ul = document.getElementById("listed")

    ul.appendChild(li)
}
add.addEventListener("click", new_list)
