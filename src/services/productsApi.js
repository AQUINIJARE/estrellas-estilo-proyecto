const API_URL = 'https://6b337829bd82a14684961b99.mockapi.io/products';

export async function getProducts() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('No se pudieron cargar los productos desde la API.');
  }
  return await response.json();
}

export async function createProduct(productData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error('No se pudo crear el producto.');
  }
  return await response.json();
}

export async function updateProduct(id, productData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error('No se pudo actualizar el producto.');
  }
  return await response.json();
}

export async function deleteProduct(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('No se pudo eliminar el producto.');
  }
  return await response.json();
}