// Odd number
// for (let i = 1; i < 100; i+=2) {
//         if(i===51){
//                 continue;
//         }
//         console.log(i);
// }

// Prime number
for (let i = 2; i < 1000; i++) {

        
        if (i===431){
                break;
        }
        let isPrime = true;
        for (let j = 2; j < i; j++) {
                if (i % j === 0) {
                        isPrime = false;
                        break;
                }
        }
        if (isPrime) {
        console.log(i);

        }

}

