const products=document.getElementById('products');
const loader=document.getElementById('loader');
let count=1;

function addProducts(num=8){
 for(let i=0;i<num;i++){
  const card=document.createElement('div');
  card.className='product';
  card.innerHTML=`<h3>Product ${count}</h3>
  <p>₹${count*500}</p>
  <button class='btn'>Buy Now</button>`;
  products.appendChild(card);
  count++;
 }
}

function showSkeletons(){
 loader.innerHTML='';
 for(let i=0;i<4;i++){
  const s=document.createElement('div');
  s.className='skeleton';
  loader.appendChild(s);
 }
 setTimeout(()=>{
  loader.innerHTML='';
  addProducts(4);
 },1500);
}

addProducts();

window.addEventListener('scroll',()=>{
 if(window.innerHeight+window.scrollY>=document.body.offsetHeight-5){
   if(loader.children.length===0) showSkeletons();
 }
});
