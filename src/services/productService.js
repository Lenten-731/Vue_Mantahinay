export async function fetchProducts(query) {
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    return data.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
}