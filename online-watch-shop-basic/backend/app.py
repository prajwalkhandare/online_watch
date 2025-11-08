
from flask import Flask, jsonify, send_from_directory
import os

app = Flask(__name__, static_folder='../frontend/dist', static_url_path='')

products = [
    {"id": 1, "name": "Classic Leather Watch", "price": 129.99, "image": "/images/watch1.jpg"},
    {"id": 2, "name": "Silver Chronograph", "price": 189.99, "image": "/images/watch2.jpg"},
    {"id": 3, "name": "Smart Fitness Watch", "price": 249.99, "image": "/images/watch3.jpg"}
]

@app.route('/api/products')
def get_products():
    return jsonify(products)

@app.route('/api/health')
def health_check():
    return jsonify({"status": "running"})

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
