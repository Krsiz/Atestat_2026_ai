const fileInput=document.getElementById("fileInput")
const preview=document.getElementById("preview")
const loading=document.getElementById("loading")
const result=document.getElementById("result")
const characters=document.getElementById("characters")
const confidenceBars=document.getElementById("confidence-bars")
const dropZone=document.getElementById("drop-zone")
const scan=document.getElementById("scan-line")

fileInput.addEventListener("change",handleFile)

dropZone.addEventListener("dragover",e=>e.preventDefault())

dropZone.addEventListener("drop",e=>{
e.preventDefault()
processImage(e.dataTransfer.files[0])
})

function handleFile(){
processImage(fileInput.files[0])
}

async function processImage(file){

preview.src=URL.createObjectURL(file)

scan.style.display="block"
loading.classList.remove("hidden")
result.classList.add("hidden")

const formData=new FormData()
formData.append("file",file)

const response=await fetch("http://localhost:8000/predict",{
method:"POST",
body:formData
})

const data=await response.json()

loading.classList.add("hidden")
scan.style.display="none"

showPrediction(data)
}

function showPrediction(data){

characters.innerHTML=""
confidenceBars.innerHTML=""

const text=data.prediction
const conf=data.confidence || []

text.split("").forEach((c,i)=>{

const div=document.createElement("div")
div.className="char"
div.innerText=c
characters.appendChild(div)

const bar=document.createElement("div")
bar.className="bar"

const fill=document.createElement("div")
fill.className="fill"
fill.style.width=(conf[i]||90)+"%"

bar.appendChild(fill)
confidenceBars.appendChild(bar)

})

result.classList.remove("hidden")
}

const toggle=document.getElementById("themeToggle")

toggle.onclick=()=>{
document.body.classList.toggle("light")

toggle.innerText=document.body.classList.contains("light")?"☀️":"🌙"
}

const canvas=document.getElementById("network")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let nodes=[]

for(let i=0;i<40;i++){
nodes.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
vx:(Math.random()-0.5)*0.5,
vy:(Math.random()-0.5)*0.5
})
}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

nodes.forEach(n=>{

n.x+=n.vx
n.y+=n.vy

if(n.x<0||n.x>canvas.width)n.vx*=-1
if(n.y<0||n.y>canvas.height)n.vy*=-1

ctx.beginPath()
ctx.arc(n.x,n.y,2,0,Math.PI*2)
ctx.fillStyle="#3b82f6"
ctx.fill()

nodes.forEach(n2=>{

const dist=Math.hypot(n.x-n2.x,n.y-n2.y)

if(dist<120){

ctx.beginPath()
ctx.moveTo(n.x,n.y)
ctx.lineTo(n2.x,n2.y)
ctx.strokeStyle="rgba(59,130,246,0.2)"
ctx.stroke()

}

})

})

requestAnimationFrame(animate)
}

animate()