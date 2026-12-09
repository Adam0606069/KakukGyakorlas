const x="1101";

console.log("Binaris szam: ",x);
console.log();

let d=0;
let helyiertek=1;
for (let i=1;i<x.length;i++){
    helyiertek*=2;
}
for (let i=0;i<x.length;i++){
    const sz=x[i]==="1" ? 1 : 0;
    console.log("szamjegy: ",sz);
    console.log("helyiertek:",helyiertek);
    const r=sz*helyiertek;
    console.log("részosszeg: ",r);
    d+=r;
    helyiertek=Math.floor(helyiertek/2);
}

console.log();
console.log("Decimalis szam:", d);
console.log("__________");