# order-service/app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

orders = []

@app.route("/orders", methods=["POST"])
def create_order():
    data = request.json
    
    try:
        # Get the list of product objects from the product service
        products_response = requests.get("http://product-service:5002/products")
        products_response.raise_for_status()  # This will raise an error for bad responses (4xx or 5xx)
        products_list = products_response.json()

        # ✅ **THE FIX:** Create a list containing only the names of the products.
        # This uses a list comprehension for a clean, pythonic solution.
        product_names = [p["name"] for p in products_list]

        # ✅ Now, check if the ordered product name exists in the list of available names.
        if data["product"] not in product_names:
            return jsonify({"message": "Product not available"}), 400

        orders.append(data)
        # Assuming you have a notification service
        # requests.post("http://notification-service:5004/notify", json={"order": data})
        return jsonify({"message": "Order created", "order": data}), 201 # Use 201 Created for successful POST

    except requests.exceptions.RequestException as e:
        # Handle network errors (e.g., product service is down)
        return jsonify({"message": "Could not connect to product service", "error": str(e)}), 503

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5003)