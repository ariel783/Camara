function preload(){}
function setup(){
gc= createCanvas(500,500)
gc.center()
video= createCapture(VIDEO)
video.size(500,500)
video.hide()
}
function draw(){
image(video,0,0,500,500)
}
function TakeFoto(){
save("img.jpeg")
}