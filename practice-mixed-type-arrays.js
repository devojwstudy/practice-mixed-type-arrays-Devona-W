//Task 1 Create the Profile
let profileArray = ["DevoJW",29,true,{city:"St.Louis"},["art","reading"]];
//Task 2 Access and Log Profile Details
console.log(profileArray[0]);
console.log(profileArray[4][1]);
//Task 3 Modify the Profile
profileArray[1] = 30;
profileArray[4].push("writing");
console.log(profileArray);