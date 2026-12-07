const workers = [
    {firstname : 'lola' , lastname : 'oye' , email:'oyelola@gmail.com', age : 20, salary: 30000},
    {firstname : 'ola' , lastname : 'tunde' , email:'olatunde@gmail.com', age : 33, salary: 40000},
     {firstname : 'lola' , lastname : 'emma' , email:'emmalola@gmail.com', age : 40, salary: 50000},
      {firstname : 'bola' , lastname : 'tune' , email:'tunebola@gmail.com', age : 45, salary: 60000},
      {firstname : 'fola' , lastname : 'gila' , email:'gilafola@gmail.com', age : 29, salary: 10000},
     {firstname : 'loa' , lastname : 'uila' , email:'oytundw@gmail.com', age : 44, salary: 30000},
      {firstname : 'tundw' , lastname : 'yam' , email:'mattyul@gmail.com', age : 45, salary: 90000},
      {firstname : 'bala' , lastname : 'yet' , email:'oola920@gmail.com', age : 34, salary: 100000},
      {firstname : 'kali' , lastname : 'kila' , email:'laoa90@gmail.com', age : 27, salary: 490000}, 
]

// const displayworks = ()=>{
//     for (let index = 0; index < workers.length; index++) {
        
        
//     }
// }

// const display = document.getElementById('display')

const displayworks=()=>{

    workers.map((item, i)=>{
       display.innerHTML += ` <tr>
            <th>${i + 1}</th>
            <td>${item.firstname}</td>
            <td>${item.lastname}</td>
            <td>${item.email}</td>
            <td>${item.age}</td>
            <td>${item.salary}</td>
        </tr>
       `
    }
)
}

displayworks()

const filterworker =()=>{
    const  lessThanOther = workers.filter((item , i)=>{
        return item.salary <= 100000
    }

)

console.log(lessThanOther);

}

// we can write smarterm like this , because by defailt it returns automatically without writing the return

// displayworks()

// const filterworker =()=>{
//     const  lessThanOther = workers.filter((item , i)=> item.salary <= 100000

// )

// console.log(lessThanOther);

// }

filterworker()

const sumSalary=()=>{
    const totalSalary = workers.reduce((    (a , i)=>i .salary + a), 0)
    console.log(totalSalary);
}

sumSalary()