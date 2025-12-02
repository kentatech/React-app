import { useState, useEffect} from 'react';

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://127.0.0.1:5000/api/products')
        .then(response => response.json())
        .then(data =>{console.log(data); 
              setProducts(data)
              setLoading(false);})
        .catch(error => console.error('Error fetching products:', error));
    }, []);

    if (loading) {
        return <div>Loading products...</div>;
    }

    return (
        <>
        <div>
            <h1>Products</h1>
            
                {products.map((product)=>(
                    <div key={product.id} style={{border: '1px solid black', margin: '10px', padding: '10px'}}>
                        <h2>{product.name}</h2>
                        <p>Price: KES.{product.buying_price}</p>
                        <p>Price: KES.{product.selling_price}</p>
                    </div>  
                ))}
            
        </div>
        </>
    );
}
export default Products;