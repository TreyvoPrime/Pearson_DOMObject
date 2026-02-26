let add = document.getElementById("add");
let background = document.getElementById("myDiv")
let heading = document.getElementById("top_head")
let  = []
let colors_li = [
    '#27F57D', '#27D3F5', '#31327A',
    '#648F5D', '#D43D6A', '#CF6B19'
    ,'#6ba114', '#5BBD17', '#C22180'
];
let colors_bg = [
    '#27F57D', '#be28a5', '#31327A',
    '#46f12b', '#dadd1b', '#24d197'
    ,'#5B146B', '#5BBD17', '#d45969'
];
let counter = 1;
function new_list () {
    const li = document.createElement("li")
        
    li.textContent = "New list item" + counter++;
    let random_color = colors_li[(Math.floor(
        Math.random() * colors_li.length))];
        console.log(random_color)
    li.style.color = random_color;

    const ul = document.getElementById("listed")

    ul.appendChild(li)
    
}
add.addEventListener("click", new_list)
function background_change () {
    let random_color = colors_bg[(Math.floor(
        Math.random() * colors_bg.length))];
        console.log(random_color)
    background.style.backgroundColor = random_color
    
}
heading.addEventListener("click", background_change)
