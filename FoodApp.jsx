import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Poppins', sans-serif;
  }

  .app {
    min-height: 100vh;
    background: linear-gradient(135deg, #f9a8d4 0%, #c4b5fd 50%, #93c5fd 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  /* HOME */
  .home {
    text-align: center;
  }

  .home h1 {
    font-size: 2rem;
    font-weight: 700;
    color: #1e1b4b;
    margin-bottom: 0.5rem;
  }

  .home p {
    font-size: 0.95rem;
    color: #4c1d95;
    margin-bottom: 1.5rem;
  }

  /* MENU */
  .menu {
    text-align: center;
    width: 100%;
    padding: 2rem;
  }

  .cards {
    display: flex;
    gap: 1.5rem;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
  }

  .card {
    background: #fff;
    border-radius: 16px;
    padding: 1.5rem 1.8rem;
    width: 160px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
  }

  .card h3 {
    font-size: 1.05rem;
    font-weight: 700;
    color: #1e1b4b;
  }

  .card .price {
    font-size: 0.95rem;
    color: #374151;
  }

  /* BUTTONS */
  .btn {
    background: #e11d48;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 0.45rem 1.1rem;
    font-family: 'Poppins', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
  }

  .btn:hover { background: #be123c; }

  .btn-cart {
    background: #e11d48;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 0.5rem 1.3rem;
    font-family: 'Poppins', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
  }
  .btn-cart:hover { background: #be123c; }
`;

const menuItems = [
  { id: 1, name: "Pizza", price: 200 },
  { id: 2, name: "Burger", price: 120 },
  { id: 3, name: "Pasta", price: 150 },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
    alert(`${item.name} added to cart`);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {page === "home" ? (
          <div className="home">
            <h1>Welcome to Food App 🍔</h1>
            <p>Order your favorite food!</p>
            <button className="btn" onClick={() => setPage("menu")}>
              View Menu
            </button>
          </div>
        ) : (
          <div className="menu">
            <div className="cards">
              {menuItems.map((item) => (
                <div className="card" key={item.id}>
                  <h3>{item.name}</h3>
                  <p className="price">₹{item.price}</p>
                  <button className="btn" onClick={() => addToCart(item)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
            <button className="btn-cart" onClick={() => alert(`Cart has ${cart.length} item(s)`)}>
              Go to Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
