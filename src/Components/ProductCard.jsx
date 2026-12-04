import { PriceFormat } from '../Utils/PriceFormat';
import Produits from '../Data/Products';
function Products(){
return(
    <>
   <div className="product-grid">
   
     <div className='card'>
    <img className='card__image' src={Produits[0].thumbnail} alt="Product" />
    <h3 className='card__title'>{Produits[0].title}</h3>
    <p className="card__price">{PriceFormat(Produits[0].price)}</p>
    <button className="btn" type="button">Add To Cart</button>
    </div>

        <div className='card'>
    <img className='card__image' src={Produits[0].thumbnail} alt="Product" />
    <h3 className='card__title'>{Produits[0].title}</h3>
    <p className="card__price">{PriceFormat(Produits[0].price)}</p>
    <button className="btn" type="button">Add To Cart</button>
    </div>
    
        <div className='card'>
    <img className='card__image' src={Produits[0].thumbnail} alt="Product" />
    <h3 className='card__title'>{Produits[0].title}</h3>
    <p className="card__price">{PriceFormat(Produits[0].price)}</p>
    <button className="btn" type="button">Add To Cart</button>
    </div>
    
   
     
   </div>
    </>
)
}
export default Products;