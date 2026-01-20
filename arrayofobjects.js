
const arrayOfObjects = [
  { 
     id: 1, 
     name: 'Alice', 
     age: 30,
     email: 'alice@example.com',
     city: 'New York',
     country: 'USA',
     hobbies: ['reading', 'painting'],
     isStudent: false
  },
  { 
     id: 2, 
     name: 'Bob', 
     age: 25,
     email: 'bob@example.com',
     city: 'London',
     country: 'UK',
     hobbies: ['playing guitar', 'hiking'],
     isStudent: true
  },
  { 
     id: 3, 
     name: 'Charlie', 
     age: 35,
     email: 'charlie@example.com',
     city: 'Paris',
     country: 'France',
     hobbies: ['cooking', 'gardening'],
     isStudent: false
  },
  { 
     id: 4, 
     name: 'David', 
     age: 28,
     email: 'david@example.com',
     city: 'Berlin',
     country: 'Germany',
     hobbies: ['photography', 'traveling'],
     isStudent: true
  },
  { 
     id: 5, 
     name: 'Eve', 
     age: 32,
     email: 'eve@example.com',
     city: 'Sydney',
     country: 'Australia',
     hobbies: ['yoga', 'surfing'],
     isStudent: false
  },
  { 
     id: 6, 
     name: 'Frank', 
     age: 33,
     email: 'frank@example.com',
     city: 'Los Angeles',
     country: 'USA',
     hobbies: ['playing basketball', 'reading'],
     isStudent: true
  },
  { 
     id: 7, 
     name: 'Grace', 
     age: 29,
     email: 'grace@example.com',
     city: 'Toronto',
     country: 'Canada',
     hobbies: ['painting', 'running'],
     isStudent: false
  },
  { 
     id: 8, 
     name: 'Hannah', 
     age: 31,
     email: 'hannah@example.com',
     city: 'Melbourne',
     country: 'Australia',
     hobbies: ['writing', 'knitting'],
     isStudent: true
  },
  { 
     id: 9, 
     name: 'Ivy', 
     age: 27,
     email: 'ivy@example.com',
     city: 'Tokyo',
     country: 'Japan',
     hobbies: ['playing piano', 'cooking'],
     isStudent: false
  },
  { 
     id: 10, 
     name: 'Jack', 
     age: 34,
     email: 'jack@example.com',
     city: 'Mumbai',
     country: 'India',
     hobbies: ['playing cricket', 'watching movies'],
     isStudent: true
  }
];

//    Given the dataset of individuals, write a function that accesses and returns the email addresses of all individuals.

function getemails(data){
   let result=[]
   for(let user in data){
      result.push(data[user].email)
   }
   return result
}
console.log(getemails(arrayOfObjects))



//    Implement a function that retrieves and prints the hobbies of individuals with a specific age, say 30 years old.
function gethobbies(data){
   let result=[]
   for(let user in data){
      let hobbies=data[user].hobbies
      let age=data[user].age
      if(age===30){
         result.push(hobbies)
      }
   }
   return result
}
console.log(gethobbies(arrayOfObjects))



//    Create a function that extracts and displays the names of individuals who are students (`isStudent: true`) and live in Australia.

function extractnames(data){
   let result=[]
   for(let user in data){
      let isStudent=data[user].isStudent
      let country=data[user].country
      if(isStudent===true && country==="Australia"){
         result.push(data[user].name)
      }
   }
   return result
}
console.log(extractnames(arrayOfObjects))



//    Write a function that accesses and logs the name and city of the individual at the index position 3 in the dataset.
function getdetailthree(data){
   let result=[]
   for(let user in data){
      let name=data[user].name
      let city=data[user].city
      result.push({name:name,city:city})
   }
   return result[3]
}
console.log(getdetailthree(arrayOfObjects))


//    Implement a loop to access and print the ages of all individuals in the dataset.
function getallages(data){
   let result=[]
   for(let user in data){
      let age=data[user].age
      result.push(age)

   }
   return result
}
console.log(getallages(arrayOfObjects))
function logcounterycity(data){
   let result=[]
   for(let user in data){
      let name=data[user].name
      let city=data[user].city
      let country=data[user].country
      result.push({name:name,city:city,country:country})
   }
   return result
}
console.log(logcounterycity(arrayOfObjects))

//    Create a function to retrieve and display the first hobby of each individual in the dataset.

function getfirsthobby(data){
   let result=[]
   for(let user in data){
      let hobbies=data[user].hobbies[0]
      let name=data[user].name
      result.push({name:name,firsthobby:hobbies})
   }
   return result
}
console.log(getfirsthobby(arrayOfObjects))


//    Write a function that accesses and prints the names and email addresses of individuals aged 25.

function nameemail(data){
   let result=[]
   for(let user in data){
      let email=data[user].email
      let name=data[user].name
      let age=data[user].age
      if(age===25){
         result.push({name:name,email:email})
      }
   }
   return result
}
console.log(nameemail(arrayOfObjects))


//    Implement a loop to access and log the city and country of each individual in the dataset.

function logcounterycity(data){
   let result=[]
   for(let user in data){
      let name=data[user].name
      let city=data[user].city
      let country=data[user].country
      result.push({name:name,city:city,country:country})
   }
   return result
}
console.log(logcounterycity(arrayOfObjects))