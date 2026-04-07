function calc() {
    let n1=document.getElementById("num1").value
    let n2=document.getElementById("num2").value
    let op=document.getElementById("op").value
    n1=Number(n1)
    n2=Number(n2)//тут тип ставим числовий

    if (op=="+") {
        document.getElementById("result1").innerText=n1+n2
    }

    if (op=="-") {
        document.getElementById("result1").innerText=n1-n2
    }

    if (op=="*") {
        document.getElementById("result1").innerText =n1*n2
    }

    if (op=="/") {
        document.getElementById("result1").innerText=n1/n2
    }
}
function maxNum(){
    let a=document.getElementById("a").value
    let b=document.getElementById("b").value
    a=Number(a)
    b=Number(b)
    if (a>b) {
        document.getElementById("result2").innerText=a+"biggest"
    }

    if (b>a) {
        document.getElementById("result2").innerText=b+"biggest"
    }

    if (a==b) {
        document.getElementById("result2").innerText="rivni"
    }
}

let c=0
function clicker(){
  let r=document.getElementById("r")
  c=c+1
  r.innerHTML="click:"+c
}
let x1
let x2
let D=b**2-4*a*c
if(D>0){
    x1=(-b+Math.sqrt(D)/(2*a))
    x1=(-b-Math.sqrt(D)/(2*a))
    console.log(x1,x2)

}
document.addEventListener('mousemove',function(e){
    console.log('x:',e.clientX,"y:",e.clientY)
})
let x=100;
let y=100;
const bcn=document.getElementById("toggleBtn")
const text=document.getElementById("text")
bcn.addEventListener("click",function(){
    if (text.style.display==="none"){
      text.style.display="block"
    }
     else {
      text.style.display="none"
    }
})
const btn=document.getElementById("btn")
btn.addEventListener("click",function(){
    document.body.style.color="red"
})