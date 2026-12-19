export function formatMoney(amountCents){
     let result;

     if(amountCents >= 0){
          result = `$${(amountCents / 100).toFixed(2)}`;
     } else {
          result = `-$${Math.abs((amountCents / 100)).toFixed(2)}`
     }
     
     return result;
}