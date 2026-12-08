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

const noRecord = document.getElementById('noRecord')
const displayworks=(data)=>{
 display.innerHTML = '';

 if(data.length === 0){
    noRecord.innerHTML = `<p>No records yet</p>`
    return;
 }

  noRecord.innerHTML=''

    data.map((item, i)=>{
       display.innerHTML += ` <tr>
            <th>${i + 1}</th>
            <td>${item.firstname}</td>
            <td>${item.lastname}</td>
            <td>${item.email}</td>
            <td>${item.age}</td>
            <td>${item.salary}</td>
        </tr>`; }
);
}

displayworks(workers)


const filterWorker =()=>{

const maxSalary = Number(filterBar.value);

    const lessThanOther = workers.filter((item, index) => {
        return  item.salary <= maxSalary;
    });

    console.log(lessThanOther);
    displayworks(lessThanOther);
 }
filterWorker()


const filterName =()=>{

const name = searchBar.value;

    const myName = workers.filter((item, index) => {
        return  item.firstname == name;
    });

    console.log(myName);
    displayworks(myName);
 }
filterName()


const filterLastName =()=>{

const name1 = lastName.value;

    const lname = workers.filter((item, index) => {
        return  item.lastname == name1;
    });

    console.log(lname);
    displayworks(lname);
 }
filterLastName()


// const sumSalary=()=>{
//     const totalSalary = workers.reduce(((a , i)=>i .salary + a), 0)
//     console.log(totalSalary);
//     tsalary.innerHTML = totalSalary
// }

// sumSalary()



const sortData=()=>{
    const dummy = ['yale' , 'giver' , 'hen' , 'goat']
     const dummy2 = [1,7,9,90,6,78]
    const sorted = dummy.sort()
    const sortNum= dummy2.sort((a,b)=>b-a)
    console.log(sorted , sortNum)
     

}

sortData()