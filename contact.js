//    console.log("hello balkis from console")
    // alert("hello")
    // confirm("sure?")
    // prompt("saisir votre nom")
    // alert("This is an alert box");
    // var visitorName = prompt("What's your name : ")
    // console.log( "visitor name :",visitorName)
    // bech yafichiheli fi console (console .log)
    // var isCoolWithIt = confirm("Are you ok with it?")
        //  console.log(isCoolWithIt)
        //     console.log(isCoolWithIt)  bech yafivhili fi console true wala fallse
        // let x;
        // x=null;
        // console.log(typeof(x))
        // typeof pour s'avoir le type d'une variable 
        // var personne={
        //     name:"sarra",
        //     age:28,
        //     isstudent:false,
        // }
        // console.log((personne))
// var num = 0;
// console.log(num)
// num ++
// console.log(num)
// num --
// console.log(num)
// var x = 5;
// var y = "5";
// console.log(x != y);
// var x = 1 // x is truthy
// var y = 0 // y is falsey
// var z = null // z is falsey
// console.log(x && y) // prints 0
// console.log(z && y) // prints null
// console.log(z || x) // prints 1
// console.log(y || z) // prints null
// function multiplication(x,y){
//     return x.repeat(y) ;
// }
// console.log(multiplication("bonjour",5));
// nhiti . repeat aala khatyer ki thot haka console.log(multiplication("bonjour",5)); ma ijikch donc thot repeat bech 3ibara bonjour 5 marrat (fil caractére par chiffre lee  )
// function checkIfNumber( x ){
//     if ( typeof x === 'number' ){
//         console.log( x + ' is a number.' ); 
//     }
// }
// function checkIfNumber( x ){
//     if ( typeof x === 'number' ){
//         console.log( x + ' is a number.' ); 
//     } else {
//         console.log("Oops that's not a number.");
// 	}
// }
// typeof taatik chnya type mtaa lvariable 
// checkIfNumber(5)
// checkIfNumber('5')
// checkIfNumber()
// function decodeColor( code ) {
//     if ( code === 1 ) {
//         console.log( 'Red' );
//     } else if ( code === 2 ) {
//         console.log( 'Yellow' );
//     } else if ( code === 3 ) {
//         console.log( 'Green' );
//     } else {
//         console.log( 'Unknown code' );
//     }
// }
// decodeColor(1) 

// decodeColor(2) 

// decodeColor(3) 

// decodeColor('blah')

// function decodeColor( code ) {
//     switch( code) {
// 	case 1:
// 		console.log( 'Red' );
// 		break;
// 	case 2:
// 		console.log( 'Yellow' );
// 		break;
// 	case "x":
// 		console.log( 'Green' );
// 		break;
// 	default:
// 		console.log( 'Unknown code' );
// 	}
// }

// decodeColor(1) 

// decodeColor(2) 

// decodeColor("x") 

// decodeColor(3)
// function decodeColor( code ) {
//     switch( code) {
// 	    case 1:
// 		    console.log( 'Red');
// 	    case 2:
// 		    console.log  ('Yellow');
// 	    case "x":
// 		    console.log  ('Green');
// 	    default:
// 		    console.log  ('Unknown code');
// 	}
// }
// decodeColor(2)
// var numbers = [19, 65, 1, 2, 6, 1, 9, 9, 2, 1]; 

// var sum = 0;
// var i = 0;
// while ( i < numbers.length ) {
//     sum += numbers[i];
//     i += 1;
// }
// console.log( 'The loop was executed ' + i + ' times' );

// console.log(sum);
const username=document.querySelector('input[type="text"]');
const email=document.querySelector('input[type="email"]');
const phone=document.querySelector('input[type="tel"]');
const password=document.querySelector('input[type="password"]');
const checkBox=document.querySelector('input[type="checkbox"]');

const usernameerr =document.getElementById("username-err");
const emailerr =document.getElementById("email-err");
const phoneerr =document.getElementById("phone-err");
const passworderr =document.getElementById("password-err");

// =========================
// Expressions régulières
// =========================

// Email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// Téléphone : exactement 8 chiffres
const phoneRegex = /^\d{8}$/;

// Mot de passe :
// au moins 6 caractères
// au moins une lettre
// au moins un chiffre
// au moins un caractère spécial
const passwordRegex =
/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

function registre(){
validateusername();
validateEmail();
validatetel();
validatepassword();
}

function validateusername(){
    if(username.value.length < 3 ){
        usernameerr.textContent="user name must contain at least 3 characters"
console.log('hhh')
    }
}
function validateEmail(){
     if (!emailRegex.test(email.value)) {
        emailerr.textContent = "Invalid email address.";
        isValid = false;
    }
}
function validatetel(){
    if (!phoneRegex.test(phone.value.trim())) {
        phoneerr.textContent =
            "Phone number must contain exactly 8 digits.";
        isValid = false;
}}
function validatepassword(){
    if (!passwordRegex.test(password.value)) {
        passworderr.textContent =
            "Password must contain at least 6 characters, one letter, one number and one special character.";
        isValid = false;
    }
}
checkBox.addEventListener("change", function () {

    if (checkBox.checked) {
        password.type = "text";
    } else {
        password.type = "password";
    }

});

