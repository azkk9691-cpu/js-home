
 function square(number){
    return number * number;
 }
 let  bir = " 1-mashq ";
 alert(bir)
 let item = prompt('son kirit:');

 let box = square(Number(item));
 alert( 'sonning kvadrati: ' + zero + ' teng ' + box)

 
// TWO


function sum(a, b){
    return a + b;
}
let ikki = "2-mashq";
alert(ikki)

let first = prompt('1 ta son kiriting:')
let second =prompt (' 2 tason kiriting')

let final2 = sum(Number(first), Number(second));
alert('kirish: ' + first + 'va'  +  second  + " yigindi " + final2)



//THREE

let uch = '3-mashq';
alert(uch)

function checkAge() {
   let age = prompt('Yoshingizni kiriting:');

   if (age >= 18) {
      alert("Siz kirishingiz mumkin");
   } else {
      alert("Siz hali kichiksiz");
   }
}

checkAge();