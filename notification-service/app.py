from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
import awsgi

app = Flask(__name__)
CORS(app)  # 👈 Enables Cross-Origin Resource Sharing (CORS)

logging.basicConfig(level=logging.INFO)

@app.route("/notify", methods=["POST"])
def notify():
    data = request.get_json()

    # Expecting payload like: { "message": "Order placed for iPhone 15" }
    message = data.get("message", "No message provided")

    logging.info(f"Notification received: {message}")

    # Example: integrate with AWS SNS, SES, or SQS here
    return jsonify({
        "status": "success",
        "message": f"Notification sent: {message}"
    }), 200


# ✅ Lambda-compatible handler for AWS SAM
def lambda_handler(event, context):
    return awsgi.response(app, event, context)
