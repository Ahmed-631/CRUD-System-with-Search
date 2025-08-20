
var productNameInput = document.getElementById("productName") ;
var productPriceInput = document.getElementById("productPrice") ;
var productCategoryInput = document.getElementById("productCategory") ;
var productDescriptionInput = document.getElementById("productDescription") ;
var productImageInput = document.getElementById("productImage") ;
var productSearchInput = document.getElementById('productSearch') ;



   var productList = [] ;
   if( localStorage.getItem( "productcontainer") == null) {
    productList = []
   } 
   else{       productList =  JSON.parse(  localStorage.getItem( "productcontainer"))  ;
    displayData ()

} 
function valiadteForm () {
    let valedateName = /^[A-Z][a-z]{3}$/.test(productList[i].name)


}

   




    function addProduct() {

       
        var product = { name : productNameInput.value ,
            price :  productPriceInput.value ,
            category : productCategoryInput.value , 
            description : productDescriptionInput.value ,
            image :  productImageInput.files[0]?.name?`images/${productImageInput.files[0]?.name}` :`images/download.png`



        }

        productList.push(product)
       
        clearform ()

        localStorage.setItem("productcontainer" , JSON.stringify(productList)  )
        displayData ()




    } ; 

     function clearform () {
         productNameInput.value =  null;
 productPriceInput.value =  null;
 productCategoryInput.value = null ;
 productDescriptionInput.value = null ;
 productImageInput.value =  null;

     } ; 
     
 function displayData () {
        var  cartona = "" 
        for( var i = 0   ;  i<productList.length ; i++  ){
            cartona += `<div class="col-md-3">
                    <div>
                      <div class="product"> <img  class="w-100" src="${productList[i].image}" alt=""></div>
                        <h2> name : ${productList[i].name} </h2>
                        <h3> price : ${productList[i].price}</h3>
                        <h4> category${productList[i].category} :</h4>
                        <h5> description :${productList[i].description} </h5>
                        <BUtton   onclick="deleteItem(${i})" class="btn btn-danger">Delete</BUtton>
                        <button  class="btn  btn-warning"   onclick="setFormToUbdate (${i})" type="submit">ubdate</button>
                        



                    </div>




                </div>

            
            `



        }


document.getElementById("display").innerHTML=   cartona ;



 } 
 function deleteItem(deleteindex) {
    productList.splice(deleteindex ,1) 
console .log (productList)
localStorage.setItem("productcontainer" , JSON.stringify(productList)  )
displayData ()






 }
 


 function  productSearch() {
  
    var term = productSearchInput.value
    var cartona = ""
    for(var i =0 ; i<productList.length ; i++){
       if(productList[i].name.toLowerCase().includes(term.toLowerCase())){
           cartona += `<div class="col-md-3">
           <div>
             <div> <img  class="w-100" src="${productList[i].image}" alt=""></div>
               <h2> name : ${productList[i].name} </h2>
               <h3> price : ${productList[i].price}</h3>
               <h4> category${productList[i].category} :</h4>
               <h5> description :${productList[i].description} </h5>
               <BUtton   onclick="deleteItem(${i})" class="btn btn-danger">Delete</BUtton>
               <button class="btn  btn-warning" onclick="setFormToUbdate(${i})" type="submit">ubdate</button>
           </div>
       </div>
   `
       }
       
       




    }
    document.getElementById("display").innerHTML= cartona

  
 }


 var updateindex ;
 function setFormToUbdate (setform){
    updateindex=setform

     productNameInput.value = productList[setform].name;
 productPriceInput.value = productList[setform].price; ;
 productCategoryInput.value = productList[setform].category;
 productDescriptionInput.value =productList[setform].description; 
productImageInput.value =productList[setform].image; 


    



 } ;


 function ubdateProduct() {
    productList[updateindex].name = productNameInput.value ;
     productList[updateindex].price =productPriceInput.value ;
     productList[updateindex].category = productCategoryInput.value ;
     productList[updateindex].description = productDescriptionInput.value; 
   productList[updateindex].image = productImageInput.files[0]?`images/${productImageInput.files[0]?.name}` :`images/download.png`
    ; 

    displayData()
    localStorage.setItem("productcontainer" , JSON.stringify(productList) )
    clearform()
   





 }

