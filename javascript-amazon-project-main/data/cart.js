export const cart=[];
export function addtoCart(productId){
  let matchingItem;

  cart.forEach((CartItem)=>{
    if(productId===CartItem.productId){
      matchingItem=CartItem;
    }
  });
  if(matchingItem){
    matchingItem.quantity +=1;
  }
  else{
    cart.push({
    productId:productId,
    quantity:1
  });
  }


}