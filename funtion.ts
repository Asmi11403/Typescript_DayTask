function addFun(){
    let n1:number =10;
    let n2:number =20;
    console.log(`addition of ${n1+n2}`)
}
// function without parameter with no return type
function subFun(n1:number,n2:number){
    console.log(`sub of ${n2-n1}`);
}
// function with parameter  with no return 


function multiFun(n1:number,n2:number):number{
    return n1*n2;
}
// function with parameter and with return 


function personalInfo(name:string,city:string,age?:number){
    if(age){
        console.log(`Name : ${name},City : ${city},Age :${age}`)
    }else{
        console.log(`Name :${name},City : ${city}`)
    }
}
// with optioanl age?:  as a last argumenet

function overloading(n1:number,n2:number):number
function overloading(s1:string,s2:string):string
function overloading(arg1:any,arg2: any):any{
    if(typeof arg1 === "number" && typeof arg2 ==="number"){
        return arg1+arg2;
    }else if(typeof arg1 ==="string" && typeof arg2 === "string"){
        return arg1.concat(arg2);
    }throw new Error("nvalid")

} // overloadinggggg


const multply =(num1:number,num2:number)=>{
    return num1+num2;
} // anonmyus funtion 

const showName=(s:string):void =>{

    console.log(`welcome ${s}`);
} // annaoyums with void // no return type
addFun();
subFun(30,90);
console.log(multiFun(4,5)) // adding console to return the fun

personalInfo("Asmi","TVR",23)
personalInfo("Arun","BLR");

overloading(10,10)
overloading("as","mi")

console.log(multply(23,4))
showName("asmi")
