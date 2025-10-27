let firstName =  "mack"
let lastName =    "houston"
let fullName = firstName + " " + lastName
    function capitalizeName(name) {
        return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    }

  
fullName = capitalizeName(lastName) + ", " + capitalizeName(fullName);





console.log(fullName)

