import { useState, useEffect } from 'react';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../services/productsApi';
import ProductCard from '../components/ProductCard';
import ProductForm from '../components/ProductForm';
import StatusMessages from '../components/StatusMessages';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSave = async (productData) => {
  try {
    setError(null);
    if (editingProduct) {
      const updated = await updateProduct(editingProduct.id, productData);
      setProducts(
        products.map((p) =>
          String(p.id) === String(updated.id) ? updated : p
        )
      );
      setEditingProduct(null);
    } else {
      const created = await createProduct(productData);
      setProducts([created, ...products]);
    }
  } catch (err) {
    setError(err.message);
  }
};

  const handleDelete = async (id) => {
    if (!window.confirm('¿Querés eliminar este producto?')) return;
    try {
      setError(null);
      await deleteProduct(id);
      setProducts(products.filter((p) => String(p.id) !== String(id)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section id="cards">
      <h2>Productos</h2>

      <ProductForm
        onSave={handleSave}
        productToEdit={editingProduct}
        onCancel={() => setEditingProduct(null)}
      />

      {loading && <StatusMessages type="loading" message="Cargando productos..." />}
      {error && <StatusMessages type="error" message={error} />}

      {!loading && !error && (
        <div className="cards-container">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={setEditingProduct}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;