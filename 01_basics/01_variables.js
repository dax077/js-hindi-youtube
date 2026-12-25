const accountId = 144567
let accountEmail = "hitesh@google.com"
var accountPassword = "13256"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // not allowed

accountEmail = "dv@sl.com"
accountPassword = "654763"
accountCity = 'Bengluru'

console.log(accountId);

/*
Prefer not to use var 
because of issue in block scope d functional scope 
*/

console.table([accountId, accountEmail, accountCity, accountPassword, accountState]);