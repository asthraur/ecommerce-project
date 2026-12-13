import { useSearchParams } from 'react-router';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import { ProductsGrid } from './ProductsGrid';
import './HomePage.css'


export function HomePage({ cart, loadCart }) {

    const [searchParams] = useSearchParams();
    const searchText = searchParams.get('search');

    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchHomeData = async () => {
            let response;
            if(searchText){
                response = await axios.get(`/api/products?search=${searchText}`)
            } else{
                response = await axios.get('/api/products')
            }
            setProducts(response.data);
        }

        fetchHomeData();
    }, [searchText])

    return (
        <>
            <link rel="icon" type="image/svg+xml" to="home-favicon.png" />
            <title>Ecommerce Project</title>

            <Header
                cart={cart}
            />

            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart}/>
            </div>
        </>
    );
}