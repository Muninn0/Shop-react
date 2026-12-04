import { PriceFormat } from '../Utils/PriceFormat';
import Produits from '../Data/Products';
const ProductsList = () =>{
return(
    <>
     <div className="product-grid">
   {Produits.map((produit)=>(
     <div className='card'>
    <img className='card__image' src={produit.thumbnail} alt="Product" />
    <h3 className='card__title'>{produit.title}</h3>
    <p className="card__price">{PriceFormat(produit.price)}</p>
    <button className="btn" type="button">Add To Cart</button>
    </div>
    
    )
    )}
     
   </div>
    </>
)    
}
export default ProductsList;