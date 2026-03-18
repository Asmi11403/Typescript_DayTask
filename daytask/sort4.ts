let arr1:number[] =[6,9,1,20,4,3,54];
for(let i:number =0;i<arr1.length-1;i++){
    for(let j:number =i+1;j<arr1.length;j++){
        if(arr1[i]>arr1[j]){
            let temp:number=arr1[i];
            arr1[i]=arr1[j];
            arr1[j]=temp;
        }
    }
}
console.log(arr1);

// /sorting