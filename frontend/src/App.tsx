import { useState } from "react";

// --- CSS Styles using a JavaScript object (CSS-in-JS) ---
const styles = {
  appContainer: {
    backgroundColor: '#282c34', // Dark background for the main container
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
    borderBottom: '3px solid #61dafb', // React's signature blue for an accent
    paddingBottom: '15px',
  },
  buttonContainer: {
    display: 'flex' as React.CSSProperties['display'],
    flexWrap: 'wrap' as React.CSSProperties['flexWrap'], // Ensures buttons stack on smaller screens
    gap: '15px', // Creates space between buttons
    justifyContent: 'center' as React.CSSProperties['justifyContent'],
    marginBottom: '30px',
  },
  button: {
    // Base styles for a modern button look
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
  // Individual button colors for better user experience
  getProductsButton: {
    backgroundColor: '#007bff', // A distinct blue
  },
  addUserButton: {
    backgroundColor: '#28a745', // A friendly green
  },
  placeOrderButton: {
    backgroundColor: '#dc3545', // A noticeable red
  },
  outputArea: {
    backgroundColor: '#1e1e1e', // A darker background for the output console
    padding: '20px',
    borderRadius: '8px',
    width: '90%',
    maxWidth: '800px',
    textAlign: 'start' as React.CSSProperties['textAlign'],
    whiteSpace: 'pre-wrap' as React.CSSProperties['whiteSpace'], // Allows text to wrap
    wordWrap: 'break-word' as React.CSSProperties['wordWrap'],
    fontFamily: 'Consolas, Monaco, "Courier New", monospace',
    color: '#d4d4d4', // Light grey text for readability
    border: '1px solid #444',
    boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.5)',
  },
};

function App() {
  // Set a more user-friendly initial message
  const [output, setOutput] = useState("Click a button to see the API response here... 💡");

  const getProducts = async () => {
    try {
      const res = await fetch("http://localhost:5002/products");
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(
        "❌ Error fetching products: " +
          (err instanceof Error ? err.message : String(err))
      );
    }
  };

  const addUser = async () => {
    try {
      const res = await fetch("http://localhost:5001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Bob" }),
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(
        "❌ Error adding user: " +
          (err instanceof Error ? err.message : String(err))
      );
    }
  };

  const placeOrder = async () => {
    try {
      const res = await fetch("http://localhost:5003/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: "Laptop", user: 1 }),
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(
        "❌ Error placing order: " +
          (err instanceof Error ? err.message : String(err))
      );
    }
  };

  return (
    <div style={styles.appContainer}>
      <h1 style={styles.header}>Microservices Demo</h1>

      <div style={styles.buttonContainer}>
        <button
          style={{ ...styles.button, ...styles.getProductsButton }}
          onClick={getProducts}
        >
          Get Products
        </button>
        <button
          style={{ ...styles.button, ...styles.addUserButton }}
          onClick={addUser}
        >
          Add User
        </button>
        <button
          style={{ ...styles.button, ...styles.placeOrderButton }}
          onClick={placeOrder}
        >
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