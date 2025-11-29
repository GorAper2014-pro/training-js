

let divClick = document.getElementById('divClick');
let count = 0;

divClick.onclick = function(){
count++;

if(count%2){
    divClick.style.backgroundColor = 'black';
    divClick.style.border = '1px solid gray';

}else if(count == 2){
    divClick.style.backgroundColor = 'darkgray';
    divClick.style.border = 'none';
}else{
    divClick.style.opacity = '0';
}

}                                                                                                                                                                        