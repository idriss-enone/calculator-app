function calculateSum(num1,num2){
    return num1 + num2;
}
console.log(calculateSum(2,5));
console.log(calculateSum(10,10));
console.log(calculateSum(5,5));

function calculateDifference(num1,num2){
    return num1 - num2;
}
console.log(calculateDifference(22,5));
console.log(calculateDifference(12,1));
console.log(calculateDifference(17,9));

function calculateProduct(num1,num2){
    return num1 * num2;
}

console.log(calculateProduct(13,5));


function calculateQuotient(num1,num2){
    if(num2 === 0){
        return "Error: Division by zero"
    }
    return num1 / num2;
}

console.log(calculateProduct(7,11));
console.log(calculateProduct(3,0));

//calcule le carre d'un nombre
function calculateSquare(num){
    
    return Math.pow(num,2);
}
console.log(calculateSquare(2));
console.log(calculateSquare(9));
