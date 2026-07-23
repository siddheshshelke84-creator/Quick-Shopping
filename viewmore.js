const id = localStorage.getItem("id");


async function getproducts(){
    const response = await fetch(`https://dummyjson.com/products/${id}`);
const product = await response.json();
display(product);
}

function display(product){
let details = document.getElementById("product");

console.log(product);
details.innerHTML = `
<div class="box">
<div class="leftbox">
<img src="${product.thumbnail}"/>
</div>
<div class="rightbox">
<h1>${product.title}</h1>
<p> <span class="producttitle">brand:</span> ${product.brand} </p>
<p> <span class="producttitle">category:</span> ${product.category} </p>
<span class="producttitle"></span>
  <p><span class="producttitle">Price :</span>${product.price*(96.54).toFixed()} INR </p>
<p><span class="producttitle">Rating :</span>${"⭐".repeat(Math.round(product.rating))} </p>
 <p><span class="producttitle">WarrantyInformation:</span>${product.warrantyInformation} </p>
<p> <span class="producttitle">Description;</span> ${product.description} </p>


<button class="b" >Add To Cart</button>
<button class="b" >Add To Wishlist</button>



</div>
</div>

`;

let reviews = document.getElementById("reviews");

product.reviews.forEach((ele) => {
  console.log(ele);
  reviews.innerHTML = `
  <div class="review_card">
  <div class="reviewhead">
  <h2>${ele.reviewerName}</h2>
  <p>${"⭐".repeat(ele.rating)}</p>
  </div>
  <div>
  <p>${ele.comment}</p>
  </div>
  </div>

  `;

});

reviews.innerHTML +=`
<input id = "newReview" type='text'/>
<button>Submit Feedback </button>
`;

}
getproducts();