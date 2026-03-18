let time:number =7;
if(time >=6 && time<12){
    console.log("Good Morning");
}else if(time==12){
    console.log("Good noon");
}else if(time>12 && time<17){
    console.log("Good Afternoon");
}else if(time>=17&& time <20){
    console.log("Good Evening");
}else if((time>=20 && time <=24 )||(time>=0 && time<6)){
    console.log("Good night");
}else{
    console.log("Invalid time");
}

