let weight:number = 10;
let height:number = 10;
let bmi:number= weight/(height*height);

if(bmi<18.5){
    console.log("Underweight");
}else if(bmi> 18.5 && bmi<25){
    console.log("Normla weight");
}else if(bmi>=25 && bmi<30){
    console.log("Over weight");
}else if(bmi>30){
     console.log("Obesity");
}