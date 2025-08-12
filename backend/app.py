from flask import Flask, jsonify, request, make_response
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Database file path
DB_FILE = 'autocare_data.json'

def load_database():
    """Load database from JSON file or initialize with empty data"""
    if os.path.exists(DB_FILE):
        with open(DB_FILE, 'r') as f:
            return json.load(f)
    else:
        return {
            "customers": [],
            "vehicles": [],
            "services": [],
            "mechanics": [],
            "inventory": [],
            "settings": {
                "companyName": "",
                "address": "",
                "phone": "",
                "email": ""
            }
        }

def save_database(data):
    """Save database to JSON file"""
    with open(DB_FILE, 'w') as f:
        json.dump(data, f, indent=2)

@app.route('/api/data', methods=['GET'])
def get_all_data():
    """Get all application data"""
    data = load_database()
    return jsonify(data)

@app.route('/api/data', methods=['POST'])
def save_all_data():
    """Save all application data"""
    data = request.get_json()
    save_database(data)
    return jsonify({"message": "Data saved successfully"})

# Customers endpoints
@app.route('/api/customers', methods=['GET'])
def get_customers():
    data = load_database()
    return jsonify(data['customers'])

@app.route('/api/customers', methods=['POST'])
def add_customer():
    data = load_database()
    customer = request.get_json()
    
    # Generate ID
    if data['customers']:
        customer['id'] = max(c['id'] for c in data['customers']) + 1
    else:
        customer['id'] = 1
    
    data['customers'].append(customer)
    save_database(data)
    return jsonify(customer), 201

@app.route('/api/customers/<int:customer_id>', methods=['PUT'])
def update_customer(customer_id):
    data = load_database()
    updated_customer = request.get_json()
    
    for i, customer in enumerate(data['customers']):
        if customer['id'] == customer_id:
            data['customers'][i] = updated_customer
            save_database(data)
            return jsonify(updated_customer)
    
    return jsonify({"error": "Customer not found"}), 404

@app.route('/api/customers/<int:customer_id>', methods=['DELETE'])
def delete_customer(customer_id):
    data = load_database()
    
    # Delete customer and related vehicles/services
    data['customers'] = [c for c in data['customers'] if c['id'] != customer_id]
    data['vehicles'] = [v for v in data['vehicles'] if v['customerId'] != customer_id]
    vehicle_ids = [v['id'] for v in data['vehicles'] if v['customerId'] == customer_id]
    data['services'] = [s for s in data['services'] if s['vehicleId'] not in vehicle_ids]
    
    save_database(data)
    return jsonify({"message": "Customer deleted successfully"})

# Vehicles endpoints
@app.route('/api/vehicles', methods=['GET'])
def get_vehicles():
    data = load_database()
    return jsonify(data['vehicles'])

@app.route('/api/vehicles', methods=['POST'])
def add_vehicle():
    data = load_database()
    vehicle = request.get_json()
    
    # Generate ID
    if data['vehicles']:
        vehicle['id'] = max(v['id'] for v in data['vehicles']) + 1
    else:
        vehicle['id'] = 1
    
    data['vehicles'].append(vehicle)
    save_database(data)
    return jsonify(vehicle), 201

@app.route('/api/vehicles/<int:vehicle_id>', methods=['PUT'])
def update_vehicle(vehicle_id):
    data = load_database()
    updated_vehicle = request.get_json()
    
    for i, vehicle in enumerate(data['vehicles']):
        if vehicle['id'] == vehicle_id:
            data['vehicles'][i] = updated_vehicle
            save_database(data)
            return jsonify(updated_vehicle)
    
    return jsonify({"error": "Vehicle not found"}), 404

@app.route('/api/vehicles/<int:vehicle_id>', methods=['DELETE'])
def delete_vehicle(vehicle_id):
    data = load_database()
    
    # Delete vehicle and related services
    data['vehicles'] = [v for v in data['vehicles'] if v['id'] != vehicle_id]
    data['services'] = [s for s in data['services'] if s['vehicleId'] != vehicle_id]
    
    save_database(data)
    return jsonify({"message": "Vehicle deleted successfully"})

# Services endpoints
@app.route('/api/services', methods=['GET'])
def get_services():
    data = load_database()
    return jsonify(data['services'])

@app.route('/api/services', methods=['POST'])
def add_service():
    data = load_database()
    service = request.get_json()
    
    # Generate ID
    if data['services']:
        service['id'] = max(s['id'] for s in data['services']) + 1
    else:
        service['id'] = 1
    
    data['services'].append(service)
    save_database(data)
    return jsonify(service), 201

@app.route('/api/services/<int:service_id>', methods=['PUT'])
def update_service(service_id):
    data = load_database()
    updated_service = request.get_json()
    
    for i, service in enumerate(data['services']):
        if service['id'] == service_id:
            data['services'][i] = updated_service
            save_database(data)
            return jsonify(updated_service)
    
    return jsonify({"error": "Service not found"}), 404

@app.route('/api/services/<int:service_id>', methods=['DELETE'])
def delete_service(service_id):
    data = load_database()
    
    data['services'] = [s for s in data['services'] if s['id'] != service_id]
    save_database(data)
    return jsonify({"message": "Service deleted successfully"})

# Mechanics endpoints
@app.route('/api/mechanics', methods=['GET'])
def get_mechanics():
    data = load_database()
    return jsonify(data['mechanics'])

@app.route('/api/mechanics', methods=['POST'])
def add_mechanic():
    data = load_database()
    mechanic = request.get_json()
    
    # Generate ID
    if data['mechanics']:
        mechanic['id'] = max(m['id'] for m in data['mechanics']) + 1
    else:
        mechanic['id'] = 1
    
    data['mechanics'].append(mechanic)
    save_database(data)
    return jsonify(mechanic), 201

@app.route('/api/mechanics/<int:mechanic_id>', methods=['PUT'])
def update_mechanic(mechanic_id):
    data = load_database()
    updated_mechanic = request.get_json()
    
    for i, mechanic in enumerate(data['mechanics']):
        if mechanic['id'] == mechanic_id:
            data['mechanics'][i] = updated_mechanic
            save_database(data)
            return jsonify(updated_mechanic)
    
    return jsonify({"error": "Mechanic not found"}), 404

@app.route('/api/mechanics/<int:mechanic_id>', methods=['DELETE'])
def delete_mechanic(mechanic_id):
    data = load_database()
    
    data['mechanics'] = [m for m in data['mechanics'] if m['id'] != mechanic_id]
    save_database(data)
    return jsonify({"message": "Mechanic deleted successfully"})

# Inventory endpoints
@app.route('/api/inventory', methods=['GET'])
def get_inventory():
    data = load_database()
    return jsonify(data['inventory'])

@app.route('/api/inventory', methods=['POST'])
def add_inventory_item():
    data = load_database()
    item = request.get_json()
    
    # Generate ID
    if data['inventory']:
        item['id'] = max(i['id'] for i in data['inventory']) + 1
    else:
        item['id'] = 1
    
    data['inventory'].append(item)
    save_database(data)
    return jsonify(item), 201

@app.route('/api/inventory/<int:item_id>', methods=['PUT'])
def update_inventory_item(item_id):
    data = load_database()
    updated_item = request.get_json()
    
    for i, item in enumerate(data['inventory']):
        if item['id'] == item_id:
            data['inventory'][i] = updated_item
            save_database(data)
            return jsonify(updated_item)
    
    return jsonify({"error": "Inventory item not found"}), 404

@app.route('/api/inventory/<int:item_id>', methods=['DELETE'])
def delete_inventory_item(item_id):
    data = load_database()
    
    data['inventory'] = [i for i in data['inventory'] if i['id'] != item_id]
    save_database(data)
    return jsonify({"message": "Inventory item deleted successfully"})

# Settings endpoints
@app.route('/api/settings', methods=['GET'])
def get_settings():
    data = load_database()
    return jsonify(data['settings'])

@app.route('/api/settings', methods=['PUT'])
def update_settings():
    data = load_database()
    updated_settings = request.get_json()
    
    data['settings'] = updated_settings
    save_database(data)
    return jsonify(updated_settings)

if __name__ == '__main__':
    app.run(debug=True)