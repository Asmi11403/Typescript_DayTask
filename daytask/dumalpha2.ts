function remalpDup(input:string):string{
    
    let freq:Record<string,number> ={}
    let re:string =""
    for(let ch of input.toLowerCase()){
        
            freq[ch]=(freq[ch]?? 0)+1;
        
    }
    for(let ch of input.toLowerCase()){
       
            if(freq[ch]==1){
                re+=ch;
            }
        
        
        
    }
    return re;
}

console.log(remalpDup("Correspondence"));