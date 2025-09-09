let generateTicket=(n)=>{
    let arr = new Array(n)
   for (let i = 0; i < n; i++) {
         arr[i] = Math.floor(Math.random()*10)    
   }
   return arr ;
}
export {generateTicket};


let generatedSum = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum+arr[i];    
    }
    return sum;
  };

  export {generatedSum};

