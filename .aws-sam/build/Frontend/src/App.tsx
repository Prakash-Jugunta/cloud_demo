import { useState } from "react";

// --- CSS Styles using a JavaScript object (CSS-in-JS) ---
const styles = {
  appContainer: {
    backgroundColor: '#282c34',
    minHeight: '100vh',
    display: 'flex' as React.CSSProperties['display'],
    flexDirection: 'column' as React.CSSProperties['flexDirection'],
    alignItems: 'center' as React.CSSProperties['alignItems'],
    padding: '40px 20px',
    fontFamily: 'Segoe UI, Roboto, sans-serif',
    color: 'white',
    textAlign: 'center' as React.CSSProperties['textAlign'],
  },
  header: {
    fontSize: '2.5rem',
    marginBottom: '30px',
    borderBottom: '3px solid #61dafb',
    paddingBottom: '15px',
  },
  buttonContainer: {
    display: 'flex' as React.CSSProperties['display'],
    flexWrap: 'wrap' as React.CSSProperties['flexWrap'],
    gap: '15px',
    justifyContent: 'center' as React.CSSProperties['justifyContent'],
    marginBottom: '30px',
  },
  inputBox: {
    padding: '12px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    marginRight: '10px',
    width: '250px',
  },
  button: {
    padding: '12px 24px',
    fontSize: '1rem',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    color: '#fff',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
  },
  getProductsButton: {
    backgroundColor: '#007bff',
  },
  addUserButton: {
    backgroundColor: '#28a745',
  },
  placeOrderButton: {
    backgroundColor: '#dc3545',
  },
  outputArea: {
    backgroundColor: '#1e1e1e',
    padding: '20px',
    borderRadius: '8px',
    width: '90%',
    maxWidth: '800px',
    textAlign: 'start' as React.CSSProperties['textAlign'],
    whiteSpace: 'pre-wrap' as React.CSSProperties['whiteSpace'],
    wordWrap: 'break-word' as React.CSSProperties['wordWrap'],
    fontFamily: 'Consolas, Monaco, "Courier New", monospace',
    color: '#d4d4d4',
    border: '1px solid #444',
    boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.5)',
  },
};

function App() {
  const [output, setOutput] = useState("Click a button to see the API response here... 💡");
  const [productName, setProductName] = useState("");

  const getProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/products");
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput("❌ Error fetching products: " + (err instanceof Error ? err.message : String(err)));
    }
  };

  const addUser = async () => {
    try {
      const res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Bob" }),
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput("❌ Error adding user: " + (err instanceof Error ? err.message : String(err)));
    }
  };

  const placeOrder = async () => {
    if (!productName.trim()) {
      setOutput("⚠️ Please enter a product name before placing an order.");
      return;
    }

    try {
      // Step 1: Check product availability
      const res = await fetch("http://localhost:3000/products");
      const products = await res.json();

      const found = products.find((p: any) => p.name.toLowerCase() === productName.toLowerCase());

      if (!found) {
        setOutput(`❌ Product "${productName}" not found in catalog.`);
        return;
      }

      // Step 2: Place order
      const orderRes = await fetch("http://localhost:3000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: productName, user: 1 }),
      });

      const orderData = await orderRes.json();

      // Step 3: Show result
      setOutput(JSON.stringify(orderData, null, 2));

    } catch (err) {
      setOutput("❌ Error placing order: " + (err instanceof Error ? err.message : String(err)));
    }
  };

  return (
    <div style={styles.appContainer}>
      <h1 style={styles.header}>Microservices Demo</h1>

      <div style={styles.buttonContainer}>
        <button style={{ ...styles.button, ...styles.getProductsButton }} onClick={getProducts}>
          Get Products
        </button>
        <button style={{ ...styles.button, ...styles.addUserButton }} onClick={addUser}>
          Add User
        </button>
      </div>

      {/* Input + Place Order */}
      <div style={styles.buttonContainer}>
        <input
          style={styles.inputBox}
          type="text"
          placeholder="Enter product name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <button style={{ ...styles.button, ...styles.placeOrderButton }} onClick={placeOrder}>
          Place Order
        </button>
      </div>

      <pre style={styles.outputArea}>
        <code>{output}</code>
      </pre>
    </div>
  );
}

export default App;
