let time1:string ="6:70";
let [h,m] = time1.split(":");
let hour = Number(h);
let min = Number(m);

if(hour==9 && min ==30){
    console.log("ON-TIME");
}else if((hour==9 &&(min>0 && min<30) )||((hour<9 && hour>0) && ((min>0 && min<=60)))){
    console.log("EARLY");
}else if((hour==9 && (min<=60 && min>30))||((hour>9 && hour<24) && (min>0 && min<=60))){
    console.log("LATE");
}else{
    console.log("invalid");
}