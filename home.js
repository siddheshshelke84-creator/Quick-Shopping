

let allProducts = [];


async function fetchproduct() {
let response = await fetch ("https://dummyjson.com/products");
let data = await response.json();
allProducts = data.products;


displayProducts(allProducts);
}

function displayProducts(products){
    const container = document.getElementById("root");
container.innerHTML = "";
console.log(products);
products.forEach((ele) => {
    container.innerHTML += `
    <div class="card">
    
    <div class="img_container">
    <img src="${ele.thumbnail}" />
    </div>
    <div class="main_container">
    <h2>${ele.title.slice(0, 25).concat("...")}</h2>
    <p>Brand:${ele.brand}</p>
    <p>Price :${ele.price*(96.54).toFixed()} INR  </p>
    <p>Rating:${"⭐".repeat(ele.rating)}</p>

    <div class="viewContainer"><a href="./viewmore.html" onclick= "getproducts(${ele.id})" >View More...</a></div>
    </div>
    
    </div>
    `;
});
  





}

fetchproduct();

let pop = document.getElementById("popup");
let btn = document.getElementById('btn');
let shop = document.getElementById("shopBtn");


btn.addEventListener('click',()=>{
    pop.remove()
});

shop.onclick=function(){
    pop.style.display="none";

}

let sea=document.querySelector('[name="SearchProduct"]');

sea.addEventListener("input" , (eve) => {
    let value= eve.target.value.toLowerCase();
    let filterProduct = allProducts.filter((pro) =>
         pro.title.toLowerCase().includes(value),
    );
    displayProducts(filterProduct);
});

function getproducts(id){
    localStorage.setItem("id" , id);
    
}











































































































































