//1


// function sortnames() {
//   let arr = [];
//   for (let i = 0; i < 5; i++) {
//     let name = prompt(`enter your name ${i+1}`);

//     arr.push(name);
//   }

//   console.log(arr.sort());
// }

// sortnames();

//2



// let arr = [
//   {
//     name : "lattop",
//     price : 1500
//   },
//   {
//     name : "fridge",
//     price : 5000
//   },
//   {
//     name : "phone",
//     price : 3000

//   }
// ]

// let newArr = arr.map(el => {
//    return el.price - el.price*20/100
// })

// let newArr = arr.map(el => {
//    return {
//       name : el.name,
//       price :  el.price*0.8
//    }
// })
// newArr.forEach(el => console.log(el))


//3



// let games = [
//   {
//     name : "gta5",
//     rating : 10
//   },
//    {
//     name : "cs2",
//     rating : 8
//   },
//   {
//     name : "minecraft",
//     rating : 70
//   }

// ]

// let max = games.sort((a,b)=> b.rating - a.rating)[0]

// console.log(max);


//4


// let transactions = [
//   {
//     id : 1,
//     type : "income",
//     amount : 100
//   },
//   {
//     id : 4,
//     type : "income",
//     amount : 150
//   },
//   {
//     id : 2,
//     type : "expense",
//     amount : 50
//   },
//   {
//     id : 3,
//     type : "expense",
//     amount : 30

//   }
// ]

// let income = transactions
// .filter(el => el.type == "income")   //[]
// .reduce((sum,el)=> sum+el.amount, 0)   // 250

// let expense = transactions
// .filter(el => el.type == "expense")
// .reduce((sum,el)=> sum+el.amount, 0)  //80

// let balance = income - expense  // 170

// console.log(`
//   ${income}
//   ${expense}
//   ${balance}
//   `);

//   console.log(
//   income, "\n",
//   expense,
//   balance
//   );