// const { faker } = require('@faker-js/faker');  //  STEP 1 Packages load hote hain and ye dono node module folder se upload hote hai
// const mysql = require('mysql2');  
// const express = require("express");
// const app = express();
// const path = require ("path");

// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"/views"));

// const connection = mysql.createConnection({  // STEP 2 Database se connection or we say that Ye code MySQL Server se connect hota hai. 
//   host: 'localhost',
//   user: 'root',
//   database: 'delta_app',
//   password: '05/09/2006ARYAN'
// });  //Iska matlab Node.js bol raha hai "Mujhe localhost wale MySQL se connect karo".Fir Ab Node.js aur MySQL ek dusre se baat kar sakte hain.

// let getRandomUser = () =>{  // STEP 3 Fake User Function Is function ka kaam hai Har baar jab isko call karoge getRandomUser 
//   return [
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
// ];
// };
// // inserting new data
// // let query = "INSERT INTO user (id,username,email,password ) VALUES ?";
// // // let user=["123","123_newuser","abc@gmail.com","abc"];


// // let users=[["234","234_newuser","att@gmail.com","att"],
// //            ["345","345_newuser","akay@gmail.com","jtt"]];

// let query = "INSERT INTO user (id,username,email,password ) VALUES ?";// SQL Query Matlab User table me insert karo.fir Query Execute Ye line connection.query(q,[data],...) sara 100 data query ,me insert ho gya hai

// // let data = []; // STEP 4 Empty Array
// // for(let i=0;i<=100;i++){  // STEP 5 Loop
// //    data.push(getRandomUser());    //100 fake data DATAARRAY ME PUSH HONGE and ye process 100 time chlegi 
// // }


// // try{
// // connection.query(query,[data],(err , result) =>{
// //   if(err) throw err;
// //   console.log(result);
// // });
// // } catch(err) {
// //   console.log(err);
// // }
// // connection.end();
//  // this is basically a route
// app.get("/",(req , res) => {
//   let query = "SELECT count(*) FROM user";
//   try{
// connection.query(query,(err , result) =>{ 
//   if(err) throw err;
//   console.log(result[0]["count(*)"]);
//   res.render("home.ejs");
// });
// } catch(err) {
//   console.log(err);
//   res.send("some error in database");
// }
// });

// app.listen("8080",()=> {
//   console.log("server is listening to port 8080");
// })



                                                                //       how we can execute code      //

                              /* Terminal 1 → Node.js Program

Tumne chalaya:

node index.js

Iska matlab:

"Node.js, index.js file chalao."

Ye file kya karti hai?

Faker se 100 fake users banati hai.
MySQL se connect karti hai.
Database me data insert karti hai.
Program khatam ho jata hai.

Output:

affectedRows: 100

Iske baad Node.js program exit ho gaya. */






                                            /*Terminal 2 → MySQL Program
Ab tumne dusre terminal me chalaya:
cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"   
iska matlab
tum kis jagah pr ho present  


./mysql -u root -p

Iska matlab:
"MySQL ka command line kholo."

Ab tum database ke andar aa gaye.

Yahan tum likhte ho:

USE delta_app;

Fir

SELECT * FROM user;
Ye sirf database ka data dekhne ke liye hai.*/


























const { faker } = require('@faker-js/faker');  
const mysql = require('mysql2');  
const express = require("express");
const app = express();
const path = require ("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));


const connection = mysql.createConnection({  
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: '05/09/2006ARYAN'
}); 
let getRandomUser = () =>{  
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
];
};



let query = "INSERT INTO user (id,username,email,password ) VALUES ?";// SQL Query Matlab 


// Home route 
app.get("/",(req , res) => {
  let query = "SELECT count(*) FROM user";
  try{
       connection.query(query,(err , result) =>{ 
          if(err) throw err;
          let count = result[0]["count(*)"];
          res.render("home.ejs",{count});
});
}      catch(err) {
          console.log(err);
          res.send("some error in database");
}
});

// User route

app.get("/users",(req,res) => {
  let query = "SELECT * FROM user";

  try{
       connection.query(query,(err , users) =>{ 
          if(err) throw err;
          res.render("showuser.ejs",{users});
});
}      catch(err) {
          console.log(err);
          res.send("some error in database");
}
});

// Edit Route
app.get("/user/:id/edit",(req,res) =>{
  let {id} = req.params;
  let query = `SELECT * FROM user WHERE id='${id}'`;

  try{
       connection.query(query,(err , result) =>{ 
          if(err) throw err;
          let user = result[0];
          console.log(result);
          res.render("edit.ejs",{user});
});
}      catch(err) {
          console.log(err);
          res.send("some error in database");
}
});
// update (database) route

app.patch("/user/:id",(req,res) => {
     let {id} = req.params;
     let { password: formPass, username:newUsername } = req.body;
     let query = `SELECT * FROM user WHERE id='${id}'`;

  try{
       connection.query(query,(err , result) =>{ 
          if(err) throw err;
          
          let user = result[0];
          if(formPass != user.password){
          res.send("Wrong Password"); 
       } else{
        let query2 = `UPDATE user SET username='${newUsername}' WHERE id='${id}'`;

        connection.query(query2,(err , result) =>{ 
          if(err) throw err;
          res.redirect("/users");
        })
       }

});
}      catch(err) {
          console.log(err);
          res.send("some error in database");
}
});

// Add New User
app.get("/user/:add",(req,res) => {
  res.render("newuser.ejs");
});
 app.post("/users", (req, res) => {

  let { id, username, email, password } = req.body;

  let query2 = `INSERT INTO user (id, username, email, password)
                VALUES (?, ?, ?, ?)`;

  try {
    connection.query(
      query2,
      [id, username, email, password],
      (err, result) => {

        if (err) throw err;

        res.redirect("/users");
      }
    );

  } catch (err) {
    console.log(err);
    res.send("some error in database");
  }
});
 // delete user 
 app.get("/user/:id/delete",(req,res) =>{
  
  let {id} = req.params;
  let query = `SELECT * FROM user WHERE id='${id}'`;
  connection.query(query,(err , result) =>{
          if(err) throw err;
          let user = result[0];
          res.render("delete.ejs",{user});

  })
});
  app.post("/user/:id/delete",(req,res) => {
    let {id} = req.params;
    let { email:email , password: formPass } = req.body;
  try{
    let query = `SELECT * FROM user WHERE id='${id}'`;
    connection.query(query,(err , result) =>{
       if(err) throw err;
    let user = result[0];
        if(formPass != user.password){
          res.send("Wrong Password"); 
       } else{
    let query2 = `DELETE FROM user WHERE id='${id}' AND email='${email}'`;
          connection.query(query2,(err , result) =>{ 
          if(err) throw err;
          res.redirect("/users");
        });
      }
    
  });
}
      catch(err) {
          console.log(err);
          res.send("some error in database");
      }
    
       });  
       app.listen("8080",()=> {
  console.log("server is listening to port 8080");
});