'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createProduct, deleteProduct, updateProduct } from '@/lib/api';
import { clearSession, readSession } from '@/lib/session';
import { loadProducts } from '@/lib/storefront';
import { Category, Product } from '@/lib/types';

export function DashboardPanel({ products, categories }: { products: Product[]; categories: Category[] }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [username, setUsername] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [items, setItems] = useState<Product[]>(products);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [baseColor, setBaseColor] = useState('black');
  const [categoryId, setCategoryId] = useState<number>(categories[0]?.id ?? 0);
  const [editProductId, setEditProductId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editBaseColor, setEditBaseColor] = useState('black');
  const [editCategoryId, setEditCategoryId] = useState<number>(categories[0]?.id ?? 0);

  useEffect(() => {
    const session = readSession();
    if (!session) {
      router.replace('/login');
      return;
    }

    if (session.profile.role !== 'admin' && session.profile.role !== 'manager') {
      router.replace('/user-dashboard');
      return;
    }

    setUsername(session.profile.username);
    setAccessToken(session.access);
    setReady(true);
  }, [router]);

  async function reloadProducts() {
    try {
      const fresh = await loadProducts();
      setItems(fresh);
    } catch {
      setError('Failed to refresh product list.');
    }
  }

  if (!ready) {
    return <p className="muted">Loading dashboard...</p>;
  }

  async function handleCreateProduct() {
    if (!name.trim() || !price.trim() || !categoryId) {
      setError('Name, price, and category are required.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      await createProduct(
        {
          name: name.trim(),
          price: price.trim(),
          category: categoryId,
          description: description.trim(),
          base_color: baseColor.trim() || 'black',
          is_active: true,
          is_featured: false,
          gender: 'unisex',
          season: 'all',
          style: 'casual',
          material: 'mixed',
        },
        accessToken
      );
      setName('');
      setPrice('');
      setDescription('');
      setBaseColor('black');
      await reloadProducts();
    } catch {
      setError('Create product failed. Check admin permission and field values.');
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteProduct(productId: number) {
    setBusy(true);
    setError('');
    try {
      await deleteProduct(productId, accessToken);
      await reloadProducts();
    } catch {
      setError('Delete product failed.');
    } finally {
      setBusy(false);
    }
  }

  function startEdit(product: Product) {
    setEditProductId(product.id);
    setEditName(product.name);
    setEditPrice(product.price);
    setEditDescription(product.description);
    setEditBaseColor(product.baseColor ?? 'black');
    setEditCategoryId(product.categoryId ?? categories[0]?.id ?? 0);
  }

  async function handleSaveEdit() {
    if (!editProductId) {
      return;
    }

    setBusy(true);
    setError('');
    try {
      await updateProduct(
        editProductId,
        {
          name: editName.trim(),
          price: editPrice.trim(),
          description: editDescription.trim(),
          base_color: editBaseColor.trim() || 'black',
          category: editCategoryId,
        },
        accessToken
      );
      setEditProductId(null);
      await reloadProducts();
    } catch {
      setError('Update product failed.');
    } finally {
      setBusy(false);
    }
  }

  async function toggleProductActive(product: Product) {
    setBusy(true);
    setError('');
    try {
      await updateProduct(product.id, { is_active: !(product.isActive ?? true) }, accessToken);
      await reloadProducts();
    } catch {
      setError('Failed to toggle product status.');
    } finally {
      setBusy(false);
    }
  }

  async function toggleProductFeatured(product: Product) {
    setBusy(true);
    setError('');
    try {
      await updateProduct(product.id, { is_featured: !(product.isFeatured ?? false) }, accessToken);
      await reloadProducts();
    } catch {
      setError('Failed to toggle featured flag.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="section" style={{ paddingTop: 0 }}>
      <div className="page-header">
        <span className="eyebrow">Dashboard</span>
        <h1 className="hero-title" style={{ fontSize: 'clamp(2.6rem, 5vw, 4.8rem)' }}>
          Admin workspace for {username}.
        </h1>
      </div>

      <div className="info-grid">
        <div className="glass" style={{ padding: '1.2rem' }}>
          <strong>{items.length}</strong>
          <p className="muted" style={{ margin: '0.3rem 0 0' }}>Products loaded</p>
        </div>
        <div className="glass" style={{ padding: '1.2rem' }}>
          <strong>{categories.length}</strong>
          <p className="muted" style={{ margin: '0.3rem 0 0' }}>Categories</p>
        </div>
        <div className="glass" style={{ padding: '1.2rem' }}>
          <strong>{items.filter((product) => product.inStock).length}</strong>
          <p className="muted" style={{ margin: '0.3rem 0 0' }}>In stock items</p>
        </div>
      </div>

      <div className="checkout-layout" style={{ marginTop: '1.5rem' }}>
        <div className="soft-card" style={{ padding: '1.2rem', display: 'grid', gap: '0.9rem' }}>
          <h2 style={{ marginTop: 0 }}>Create product</h2>
          <input className="input" placeholder="Product name" value={name} onChange={(event) => setName(event.target.value)} />
          <input className="input" placeholder="Price (ex: 89.99)" value={price} onChange={(event) => setPrice(event.target.value)} />
          <input className="input" placeholder="Base color" value={baseColor} onChange={(event) => setBaseColor(event.target.value)} />
          <select className="input" value={String(categoryId)} onChange={(event) => setCategoryId(Number(event.target.value))}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <textarea
            className="input"
            placeholder="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            style={{ minHeight: '8rem', resize: 'vertical' }}
          />
          <button className="btn btn-primary" type="button" disabled={busy} onClick={handleCreateProduct}>
            {busy ? 'Saving...' : 'Add product'}
          </button>
          {error ? <p style={{ margin: 0, color: '#ff8c8c' }}>{error}</p> : null}
        </div>

        <div className="soft-card" style={{ padding: '1.2rem' }}>
          <h2 style={{ marginTop: 0 }}>Products list</h2>
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {items.slice(0, 12).map((product) => (
              <div key={product.id} className="glass" style={{ padding: '0.9rem', borderRadius: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  <div>
                    <strong>{product.name}</strong>
                    <p className="muted" style={{ margin: '0.3rem 0 0' }}>
                      {product.category ?? 'Collection'} · {product.price} · {product.inStock ? 'Live' : 'Hidden'}
                    </p>
                    <p className="muted" style={{ margin: '0.2rem 0 0' }}>
                      Status: {product.isActive ? 'Active' : 'Inactive'} · Featured: {product.isFeatured ? 'Yes' : 'No'}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button className="btn btn-secondary" type="button" disabled={busy} onClick={() => startEdit(product)}>
                      Edit
                    </button>
                    <button className="btn btn-secondary" type="button" disabled={busy} onClick={() => toggleProductActive(product)}>
                      {product.isActive ? 'Disable' : 'Enable'}
                    </button>
                    <button className="btn btn-secondary" type="button" disabled={busy} onClick={() => toggleProductFeatured(product)}>
                      {product.isFeatured ? 'Unfeature' : 'Feature'}
                    </button>
                    <button className="btn btn-secondary" type="button" disabled={busy} onClick={() => handleDeleteProduct(product.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editProductId ? (
        <div className="soft-card" style={{ padding: '1.2rem', display: 'grid', gap: '0.8rem', marginTop: '1rem' }}>
          <h2 style={{ marginTop: 0 }}>Edit product</h2>
          <input className="input" value={editName} onChange={(event) => setEditName(event.target.value)} placeholder="Product name" />
          <input className="input" value={editPrice} onChange={(event) => setEditPrice(event.target.value)} placeholder="Price" />
          <input className="input" value={editBaseColor} onChange={(event) => setEditBaseColor(event.target.value)} placeholder="Base color" />
          <select className="input" value={String(editCategoryId)} onChange={(event) => setEditCategoryId(Number(event.target.value))}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <textarea
            className="input"
            value={editDescription}
            onChange={(event) => setEditDescription(event.target.value)}
            placeholder="Description"
            style={{ minHeight: '7rem', resize: 'vertical' }}
          />
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" type="button" disabled={busy} onClick={handleSaveEdit}>
              Save changes
            </button>
            <button className="btn btn-secondary" type="button" disabled={busy} onClick={() => setEditProductId(null)}>
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      <div className="soft-card" style={{ padding: '1.2rem', display: 'grid', gap: '0.9rem', marginTop: '1rem' }}>
        <h2 style={{ marginTop: 0 }}>Quick actions</h2>
        <button className="btn btn-primary" type="button" onClick={() => router.push('/products')}>
          Review storefront
        </button>
        <a className="btn btn-secondary" href="http://127.0.0.1:8000/admin/" target="_blank" rel="noreferrer">
          Open Django Admin
        </a>
        <a className="btn btn-secondary" href="http://127.0.0.1:8000/api/products/" target="_blank" rel="noreferrer">
          Open Products API
        </a>
        <a className="btn btn-secondary" href="http://127.0.0.1:8000/api/orders/" target="_blank" rel="noreferrer">
          Open Orders API
        </a>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => {
            clearSession();
            router.push('/login');
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}