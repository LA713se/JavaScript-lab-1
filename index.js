// let firstName =  "mack"
// let lastName =    "houston"
// let fullName = firstName + " " + lastName
 //   function capitalizeName(name) {
//      return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
//    }

  
// fullName = capitalizeName(lastName) + ", " + capitalizeName(fullName);





// console.log(fullName)

// function calculateTotalCost(price, _quantity, taxRate) {
//     let totalCost = (_quantity * price) * (1 + taxRate);
//     return totalCost;
// }

// console.log(calculateTotalCost(100, 0.07, 10));

// let age = 16
// let employmentStatus = "employed"
// let eligibility = checkEligibility(age, employmentStatus)

// function checkEligibility(age, _employmentStatus) {
//     if (age >= 18 && employmentStatus === "employed") {
//         return "Eligible";
//     }
//     if (age >= 18 && employmentStatus === "unemployed") {
//         return "Conditionally Eligible";
//     }   
//     if (age < 18) {
//         return "Not Eligible";
//     }

// }
//     console.log(eligibility)

function calculateTotalCost(price, taxRate, discount) {
    let totalCost = (price - discount) * (1 + taxRate);
    if (discount === undefined) {
        totalCost = price * (1 + taxRate);
    }
    return totalCost;
}

console.log(calculateTotalCost(100, 10));