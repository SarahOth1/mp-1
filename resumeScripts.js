let one = document.getElementById("one")
let two = document.getElementById("two")
let result = document.getElementById("result")

function doAdd(){
    if (Number(one.value) + Number(two.value) < 0){
        result.setAttribute("style", "color:red")
    }
    else{
        result.setAttribute("style", "color:#4a4e69")
    }
    result.innerHTML=String(Number(one.value) + Number(two.value));


}
function doSub(){
    if (Number(one.value) - Number(two.value) < 0){
        result.setAttribute("style", "color:red")
    }
    else{
        result.setAttribute("style", "color:#4a4e69")
    }
    result.innerHTML=String(Number(one.value) - Number(two.value));


}
function doMult(){
    if (Number(one.value) * Number(two.value) < 0){
        result.setAttribute("style", "color:red")
    }
    else{
        result.setAttribute("style", "color:#4a4e69")
    }
    result.innerHTML=String(Number(one.value) * Number(two.value));

}
function doDiv(){
    if (Number(one.value) / Number(two.value) < 0){
        result.setAttribute("style", "color:red")
    }
    else{
        result.setAttribute("style", "color:#4a4e69")
    }
    result.innerHTML=String(Number(one.value) / Number(two.value));

}
function doPow(){
    sum = 1;
    for (i=0; i<Number(two.value);i++){
        sum = sum * Number(one.value);
    }
    if (sum < 0){
        result.setAttribute("style", "color:red")
    }
    else{
        result.setAttribute("style", "color:#4a4e69")
    }
    result.innerHTML = String(sum)
}
function doClear(){
    result.innerHTML= "";
    one.value="";
    two.value="";

}