import { useState, useEffect } from 'react';

function ProductForm({ onSave, productToEdit, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [thumbnail, setThumbnail] = useState('');

  useEffect(() => {
    if (productToEdit) {
      setTitle(productToEdit.title);
      setDescription(productToEdit.description);
      setPrice(productToEdit.price);
      setThumbnail(productToEdit.thumbnail || '');
    } else {
      setTitle('');
      setDescription('');
      setPrice('');
      setThumbnail('');
    }
  }, [productToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !price) return;

    onSave({
      title,
      description,
      price: Number(price),
      thumbnail: thumbnail.trim() || '/img/product/btx-extreme-240g.webp',
    });

    if (!productToEdit) {
      setTitle('');
      setDescription('');
      setPrice('');
      setThumbnail('');
    }
  };

  return (
    <form className="crud-form" onSubmit={handleSubmit}>
      <h3>{productToEdit ? 'Editar producto' : 'Agregar nuevo producto'}</h3>
      <input
        type="text"
        placeholder="Nombre del producto"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Descripción"
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Precio"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="URL de imagen (opcional)"
        value={thumbnail}
        onChange={(e) => setThumbnail(e.target.value)}
      />
      <div className="botones-form">
        <button type="submit">
          {productToEdit ? 'Guardar cambios' : 'Agregar'}
        </button>
        {productToEdit && (
          <button type="button" onClick={onCancel}>Cancelar</button>
        )}
      </div>
    </form>
  );
}

export default ProductForm;