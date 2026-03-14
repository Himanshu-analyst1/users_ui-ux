var card = document.querySelector("card")


const users = [
  {
    img :"https://images.unsplash.com/photo-1772441936562-b7136602856e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMHx8fGVufDB8fHx8fA%3D%3D",
    name: "Himanshu",
    email: "himanshu@example.com",
    isStatus:"Strangers",
    work: "Frontend Developer"
  },
  { 

     img: "https://images.unsplash.com/photo-1772441936562-b7136602856e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMHx8fGVufDB8fHx8fA%3D%3D",
    name: "Rahul",
    email: "rahul@example.com",
    isStatus: "Strangers",
    work: "Backend Developer"
  },
  {
     img :"https://images.unsplash.com/photo-1772441936562-b7136602856e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMHx8fGVufDB8fHx8fA%3D%3D",
    name: "Priya",
    email: "priya@example.com",
    isStatus:"Strangers",
    work: "UI Designer"
  }
];


var main= document.querySelector("#main")

function hello(){


let sum=''
users.forEach(function(ele,idx)
{
    sum+=` <div  id="card">
            <img src=${ele.img} alt="">
            <h1>${ele.name} </h1>
            <h2>${ele.email}</h2>
            <h4>${ele.isStatus}</h4>
            <h3 >${ele.work}</h3>

            <button id=${idx}>Add friend</button>

        </div>`
})

main.innerHTML=sum;
}
hello()


var button=document.querySelector("button")
main.addEventListener('click',function(dets){
    var people=users[dets.target.id]
    people.isStatus="Friends"
    hello()

})