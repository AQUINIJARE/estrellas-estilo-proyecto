function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="product-card">
      <img
        src={product.thumbnail || '/img/product/btx-extreme-240g.webp'}
        alt={product.title}
      />
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <p className="price">${product.price}</p>
      <div className="card-actions">
        <button onClick={() => onEdit(product)}>Editar</button>
        <button className="btn-delete" onClick={() => onDelete(product.id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}

export default ProductCard;