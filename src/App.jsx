import Header from './Components/Header'
import Footer from './Components/Footer'
import ProductsList from './Components/ProductsList';
import Section from './Components/Section';
import "./css/style.css";
const App = ()=>{
return(
    <>
    <div className='layout'>
    <Header/>

    <main className='main'>
    <Section titre='Our Products'/>
    <ProductsList/>
    </main>
    <Footer/>
    </div>
    </>
)
}
export default App;
