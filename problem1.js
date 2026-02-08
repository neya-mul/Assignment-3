/*function signature/sample */
function newPrice(currentPrice , discount ) {
       let zero = 0;
       let hundred = 100;
        let minusAmount = currentPrice * discount / 100;
           let dis = minusAmount
       if((typeof currentPrice === "number" && typeof discount === "number") && (discount > zero && discount <= hundred)){
           
           let payablePrice = currentPrice - dis;
           return  payablePrice.toFixed(3);
       }
       else{
              return "Invalid"
       }

     



}
let result = newPrice(500,7.45636);
console.log(result);



