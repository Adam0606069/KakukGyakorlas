let x=314;

console.log("Decimalis szam: ",+ x);
console.log();

let b="";
let q,m;

while (x>0){
    if (x%2===1){
        m=1;
        x=x-1;
    } else {
        m=0;
    }
    q=x/2;
    console.log("anyados:"+q+ ", maradek:"+m);
    b=m+b;
    x=q;
}
console.log();
console.log("Bináris szám: " + b);
console.log("__________");