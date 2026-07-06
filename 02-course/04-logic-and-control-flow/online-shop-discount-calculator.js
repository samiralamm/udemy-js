let totalPrice = 90;

if(totalPrice >= 100){
    let discountPrice = 0.3 * totalPrice;
    console.log(`Amount after discount = $${discountPrice}`); 
}
else{
    let amountNeeded = 100 - totalPrice;
    console.log("Spend " + amountNeeded +" more to get a 30% discount!"); 

} 