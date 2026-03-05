// 8 Concept Strong.
// Intro of Javascript
// 1. Datatypes
// 2. Variable Declaration
// 3. Operator
// 4. Looping statement
// 5. Conditional statement
// 6. Function 
// 7. Array and methods
// 8. DOM
// Project.

// Introduction of javascript
// Javascript is a scripting and programming language. It's a interpreter and just one in time compiled.
// alert()
// console.log('ddd')

// 1. Datatypes - string,integer,float,bigInt, and booleans.
// console.log('wajid2222@####');
// console.log("wajid222&*(");
// console.log(10);
// console.log(10.25);
// console.log(BigInt(12563));
// console.log(15>8);


// 2. Variable Declaration - var,let and const.
// variable declaration is used to store the data.

// var anyname = datatype;
// var myname = 'sasi';
// var myname = 'lydia';
// var myname = 10 > 5;
// console.log(myname);

// let anyname = datatype;
// let myname = 'sasi';
// let anothername = 'lydia';
// console.log(anothername);

// const anyname = datatype;
// const myname = 'sasi';
// const anothername = 'lydia';
// console.log(myname);

// let myname = prompt('enter your name')
// let myage = Number(prompt('enter your age'))
// console.log(myname,myage);

// 3. Operator
// 1.Arithmetic operator - +,-,*,/,%
// 2.Conditional operator - >,>=,<,<=,==,===,!==
// 3.Logical operator - &&,||,!
// 4.Bitwise operator - &,|,!
// 5.Assignment operator - =
 
// 1.Arithmetic operator - +,-,*,/,%
// console.log(5+5);
// console.log(5-5);
// console.log(5*5);
// console.log(5/5);
// console.log(7%5);

// 2.Conditional operator - >,>=,<,<=,==,===,!==
// console.log(15>5);
// console.log(5<15);
// console.log(5>=5);
// console.log(5<=5);
// console.log('sasi'=='sasi');
// console.log('10' === '10');
// console.log(100!==10);

// 3.Logical operator - &&,||,!
// console.log(5>5 && 15<5);
// console.log(5>5 || 15<25 || 10<5);
// console.log(!(15>5) && (15<25));

// 4.Bitwise operator - &,|,! 0- false,1- true
// console.log(15>5 & 15<25);
// console.log(5>5 | 15<5);
// console.log(5>5 || 15<25 || 10<5);

// let firstdata = Number(prompt('enter your first data:'))
// let seconddata = Number(prompt('enter your second data:'))

// console.log(firstdata+seconddata);
// console.log(firstdata-seconddata);
// console.log(firstdata*seconddata);
// console.log(firstdata/seconddata);
// console.log(firstdata%seconddata);
// 'sasi@gmail.com'
// '123456'

// let emailid = prompt('Enter your email id:')
// let password = prompt('Enter your password:')

// console.log(emailid === 'sasi@gmail.com' && password == 123456);


// 4. Looping statement - if,if-else,if-else if and switch.

// if(condition){
//     // statement or information.
// }

// let emailid = prompt('Enter your email id:')
// let password = Number(prompt('Enter your password:'))

// if (emailid === 'sasi@gmail.com' && password === 123456) {
//     console.log('correct');
// }

// if (condition) {
//     // true statement
// } else {
//     // failure statement
// }

// if (emailid === 'sasi@gmail.com' && password === 123456) {
//     console.log('correct');
// } else {
//     console.log('wrong');
// }

// if - else if

// let myage = Number(prompt('enter your age:'));

// if (myage >= 18 && myage <=35) {
//     console.log('eligble for vote');
// } 
// else if (myage > 35 && myage <=80) {
//     console.log('eligble for online vote');
// } 
// else {
//     console.log('not eligble for vote');
// }

// switch
// let myage = Number(prompt('enter your age:'));
// switch (true) {
//     case myage >= 18 && myage <=35:
//          console.log('eligble for vote');
//         break;
//     case myage > 35 && myage <=80:
//          console.log('eligble for online vote');
//         break;
//     default:
//         console.log('not eligble for vote');
//         break;
// }


// 5. Conditional statement - for,forin,forof, while and do-while.

// for (let index = 0; index < 2; index++) {
//     console.log(index);    
// }

// let firstdata = Number(prompt('enter your firstdata:'))
// let seconddata = Number(prompt('enter your seconddata:'))
// for (let index = firstdata; firstdata <= seconddata; firstdata++) {
//     console.log(firstdata);
// }

// let myname = prompt('enter your name:');
// console.log(myname.length);
// for (let index = 0; index < myname.length; index++) {
//     const element = myname[index];
//     console.log(element);   
// }


// let myname = prompt('enter your name:');
// for (const element of myname) {
//     console.log(element);    
// }

// let myname = 'lydia';
// let myage = 25;

// let mydetails = {
//     myname:'lydia',
//     myage:25,
//     myrole:'developer'
// }
// console.log(mydetails);


// for (const key in mydetails) {    
//     const element = mydetails[key];
//     console.log(element);  
// }

// let myname = 'lydia';
// let index = 5;
// while (index < myname.length) {
//     console.log(myname[index]);
//     index++;    
// }


// let myname = 'lydia';
// let index = 5;
// do {
//     console.log(myname[index]);
//     index++; 
//     let count = 10;
//     console.log(count);       
// }while (index < myname.length)

// let firstnumber = 6;
// do{
//     console.log(firstnumber);
//     firstnumber++;    
// }while(firstnumber< 6)

// Functions





// function calucalation(params) {
//     let myage = Number(prompt('enter your age:'))

//     if (myage > 18 && myage <35) {
//         console.log('eligible')
//     } else {
//         console.log('not eligible')
//     }

//     return myage



// }
// calucalation()
// console.log(calucalation());
// getting =  calucalation()
// console.log(getting);

// if (getting >=35) {
//     console.log('online vote');
    
// } else {
//     console.log('not');
    
// }


// 7. Array and methods
// Array is used to store the user multiple data types.

// const mybatchnames = "sasi";
// console.log(mybatchnames);

// const mybatchnames = ['sasi','lydia','wajid','webdschool',10,25.25,true];
// console.log(mybatchnames);
// const mybatchnames = [];
// mybatchnames[0] = 'sasi';
// console.log(mybatchnames);

// const mybatchnames = [['sasi'],['webdschool'],['and'],['abc'],1,2,11]
// const mybatchnames1 = [20,30,40]

// console.log(mybatchnames.indexOf('sasi'));
// console.log(mybatchnames.length);
// console.log(mybatchnames.join(' or '));
// console.log(mybatchnames.sort());
// console.log(mybatchnames.reverse());
// mybatchnames.push('lydia')
// mybatchnames.unshift('lydia')
// mybatchnames.splice(2,0,'lydia');
// mybatchnames.pop()
// mybatchnames.shift()
// console.log(mybatchnames1.concat(mybatchnames));
// console.log(mybatchnames.flat());


// const mystring = '   Sasi is a good boy     ';
// console.log(mystring);

// console.log(mystring.length);
// console.log(mystring.indexOf('a'));
// console.log(mystring.toLocaleUpperCase());
// console.log(mystring.toLocaleLowerCase());
// console.log(mystring.charAt(0));
// console.log(mystring.trim());
// const myname= '   sasi  ';
// console.log(myname.trim());
// console.log(myname.trimEnd());
// console.log(myname.trimStart());


// 8. DOM - Document Object Moduling or Manipulation.

// const mytext = 'sasi';
// const tagcall = document.getElementsByTagName("p")[2];
// tagcall.innerHTML = mytext;

// const mytext = 'sasi';
// const tagcall = document.getElementsByClassName("first")[2];
// tagcall.innerHTML = mytext;

// const mytext = 'sasi';
// const tagcall = document.querySelectorAll("#display")[1];
// tagcall.innerHTML += mytext;
// tagcall.innerHTML =tagcall.innerHTML+mytext;

// const mytext = 'sasi';
// const tagcall = document.getElementById("display");
// console.log(tagcall);
// tagcall.innerHTML = mytext;
// tagcall.value = mytext;

// const mytext = 'sasi';
// const tagcall = document.querySelector("#display");
// tagcall.innerHTML = mytext;