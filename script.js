let x=document.getElementById("sq0");
    x.addEventListener("mouseenter",function()
{
    let r=Math.floor(Math.random()*100);
    x.innerHTML=`<h1>${r}</h1>`;
})
x.addEventListener("mouseleave",function()
{
    x.innerHTML=`<h1>1</h1>`;
})

let y=document.getElementById("sq3");
let clr="green"
y.addEventListener("mouseenter",function()
{
    if(clr=="green")
    {
        y.style.background="green";
        clr="red";
    }
    else{
        y.style.background="red";
        clr="green";
    }
})
    y.addEventListener("mouseleave",function()
{
    y.style.background="white";
})
let z=document.getElementById("sq2");
z.addEventListener("mouseenter",function()
{
    let r1=Math.floor(Math.random()*256);
    let r2=Math.floor(Math.random()*256);
    let r3=Math.floor(Math.random()*256);
    z.style.background=`rgb(${r1},${r2},${r3})`;
})
z.addEventListener("mouseleave",function()
{
    z.style.background="white";
})
let a=document.getElementById("sq4");
a.addEventListener("click",function()
{
    let r1=Math.floor(Math.random()*256);
    let r2=Math.floor(Math.random()*256);
    let r3=Math.floor(Math.random()*256);
    x.style.background=`rgb(${r1},255,255)`;
    y.style.background=`rgb(255,${r2},255)`;
    z.style.background=`rgb(255,255,${r3})`;
})
a.addEventListener("mouseleave",function()
{
    x.style.background="white";
    y.style.background="white";
    z.style.background="white";
})
