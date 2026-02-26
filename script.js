let users = [
    {
        name: "John Doe",
        bio: "Frontend developer who loves UI design.",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
    },
    {
        name: "Emma Watson",
        bio: "Creative designer and coffee lover.",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
    },
    {
        name: "Michael Lee",
        bio: "Backend developer and problem solver.",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
    },
    {
        name: "Sophia Brown",
        bio: "Digital marketer with big ideas.",
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
    },
];

let main = document.querySelector('main');

let data = '';

users.forEach((item) => {
    data += ` <div class="card">
            <img src=${item.img} class="card-img">
            <h2 class="name">${item.name}</h2>
            <p class="bio">${item.bio}</p>
            <button class="btn">Add Friend</button>
        </div>`
})

main.innerHTML = data;

let text=document.querySelectorAll('h2');

text.forEach((t)=>{
    main.addEventListener("mousemove", function () {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    t.style.color = `rgb(${r}, ${g}, ${b})`;
});
})

let cards = document.querySelectorAll('.card');

cards.forEach((item) => {
    item.childNodes[7].addEventListener('click', function () {
        if (item.childNodes[7].innerText === "Add Friend") {
            item.childNodes[7].style.backgroundColor = "green";
            item.childNodes[7].innerText = "Friend Added";
        }
        else if (item.childNodes[7].innerText === "Friend Added") {
            item.childNodes[7].style.backgroundColor = "blue";
            item.childNodes[7].innerText = "Add Friend";
        }
    });
});
