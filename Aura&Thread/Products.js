// ----------->>>>Search Engine Functionality<<<<<---------------
let searchInput=document.getElementById("searchInput")
let productCards=document.querySelectorAll(".product_card")

searchInput.addEventListener("input",()=>{
  let searchValue=searchInput.value.toLowerCase()
  productCards.forEach((card)=> {
    let productname=card.querySelector("h1").innerText.toLowerCase()
        console.log(productname);
        
     if(productname.includes(searchValue)){
          card.style.display="flex"
    }else{
      card.style.display="none"
    }
  })

  
  let ProductContainers=document.querySelectorAll(".products")
    ProductContainers.forEach((ProductContainer)=>{
      let cards=ProductContainer.querySelectorAll(".product_card")
      let visibleCount=0
      cards.forEach((card)=>{
        if(card.style.display=="flex"){
          visibleCount++
        }
      })
      if(visibleCount==0){
        ProductContainer.style.display="none"
      }
      else{
        ProductContainer.style.display="block"
      }

        })
 })   



 //--------->>>>>>Add TO Cart Functionality<<<<<<<------------
 let cart=[]
 let cartQuantity=document.getElementById("cart_quantity")
 let cartPrice=document.getElementById("cart_price")
 productCards.forEach((card)=>{
  let productName=card.querySelector("h1").innerText
  let productPrice=parseFloat(card.querySelector("p").innerText.replace("₹",""))
  let minusBtn=card.querySelector(".minus_btn")
  let cardQuantity=card.querySelector(".card_quantity")
  let plusBtn=card.querySelector(".plus_btn")
  let cardCartIcon=card.querySelector(".card_details2>p")

        function updateNavbar(){
                   let totalQty=0;
                   let totalPrice=0;
                   cart.forEach((item)=>{
                          totalQty +=item.qty
                          totalPrice +=item.price * item.qty
                    })
                 cartQuantity.innerText=totalQty
                 cartPrice.innerText=`₹${totalPrice.toFixed(2)}`
          }

          function updateCart(name,price,qty){
                   let existing=cart.find((item)=>item.name==name)
                   if(existing)
                   {
                       existing.qty=qty
                       if(qty==0){
                        cart=cart.filter((item)=>item.name!==name)
                       }
                   }
                   else{
                       cart.push({name,price,qty})
                   }
                 updateNavbar()
              localStorage.setItem("item",JSON.stringify(cart))
          }
    

  plusBtn.addEventListener("click",()=>{
      let qty=parseInt(cardQuantity.innerText)
      qty++
      cardQuantity.innerText=qty
      updateCart(productName,productPrice,qty)
      console.log(cart);
      
  })


  minusBtn.addEventListener("click",()=>{
    let qty=parseInt(cardQuantity.innerText)
    if(qty>0){
      qty--
    }
    cardQuantity.innerText=qty
    updateCart(productName,productPrice,qty)
    console.log(cart);
  })
 })

 //----------->>>>>Slider- Functionality<<<<<<------------------
 let cartIcon=document.querySelector("#nav_three>i")
 let sidebarContainer=document.getElementById("sidebar_container")
 let closeSidebarBtn=document.querySelector("#sidebar1>p")
 let sidebar2=document.getElementById("sidebar2")
 let totalCostPrice=document.querySelector("#sidebar3>h2>span")

 cartIcon.addEventListener("click",()=>{
  sidebarContainer.style.right="0px"
  rendersidebar()
 })

 closeSidebarBtn.addEventListener("click",()=>{
  sidebarContainer.style.right="-350px"
 })

 //---------->>>>>Display items in sidebar<<<<<<-------------
 function rendersidebar(){
  sidebar2.innerHTML=""
  if(cart.length==0){
    sidebar2.innerHTML=`<p style=margin:20px>Your Cart is Empty</p>`
    totalCostPrice.innerText="0.00"
    return
  }

  let total=0
  cart.forEach((item)=>{
    total+=item.price*item.qty
    let itemDiv=document.createElement("div")
  
    itemDiv.classList.add("cart_item")
    itemDiv.innerHTML=`
    <div class=cart_item1>
    <img src=${item.image} alt=${item.name} height=100 width=120>
    </div>
    <div class=cart_item2>
         <h2 style=text-align:center>${item.name}</h2>
         <p>${item.price}</p>
         <div class=cart_item2_details>
            <p class=cart_item_quantity>Qty:${item.qty}</p>
            <p class=cart_delete_btn><i class="fa-regular fa-trash-can"><i/></p>
         </div>
  </div>
    `
sidebar2.append(itemDiv)


//------------>>>>>Cart Item Delete Functionality<<<<<---------------
let deleteBtn=itemDiv.querySelector(".cart_delete_btn")
deleteBtn.addEventListener("click",()=>{
  cart=cart.filter(existingItem =>existingItem.name!==item.name)
  rendersidebar()

  //---------->>>>navbar updation<<<<-------------
   let totalQty=0;
   let totalPrice=0;
           cart.forEach((item)=>{
                          totalQty +=item.qty
                          totalPrice +=item.price * item.qty
            })

   cartQuantity.innerText=totalQty
   cartPrice.innerText=`₹${totalPrice.toFixed(2)}`
   
   localStorage.setItem("item",JSON.stringify(cart))

   let allCards=document.querySelectorAll(".product_card")
   allCards.forEach((card)=>{
    let name=card.querySelector("h1").innerText
    if(name==item.name){
      let quantity=card.querySelector(".card_quantity")
      quantity.innerText=0
    }
   })

})
  totalCostPrice.innerText=total.toFixed(2)
  })
 }




