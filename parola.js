const sifre = "sifre123";
let giris;

while(giris !== sifre){
giris = prompt("Sifre giriniz:");

if(giris === sifre){
    console.log("Dogru sifre");
}else {
    console.log("Hatalı sifre");
}
}
