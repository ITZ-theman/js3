var ism= prompt("ism kiriting").trim(" ");
console.log(`${ism}`)
if(ism == ""){
    alert("ism kiriting")
}
else if(ism.length<3){
    alert("ism 3ta harfdan ko'p bulsin")
}
else if(ism.length>3){
var inistitut = prompt("nima uchun institutga kirishni xohlaysiz?")
console.log(inistitut.replaceAll(/universitet/g, "alicode"));
if(inistitut ==""){
    alert("krishingiz maqsadini yozing (majburiy)")
}
else if(inistitut.length<15){
    alert("krishingiz maqsadi 15ta harfdan ko'proq bo'lsin")

}
}
