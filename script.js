var box=document.querySelector("#box")
var btn=document.querySelector("#btn")
count=1
btn.addEventListener('click',()=>{
    let btn1=document.createElement('button')
    btn1.innerHTML=`Submit - ${count}`
    btn1.addEventListener("click",()=>{
        btn1.remove()
    })
    count+=1
    box.appendChild(btn1)
})