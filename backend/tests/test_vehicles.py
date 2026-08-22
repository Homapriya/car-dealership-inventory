def test_add_vehicle(client):
    # Register a user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Vehicle User",
            "email": "vehicle@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "vehicle@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    # Add vehicle
    response = client.post(
        "/api/vehicles",
        headers={
            "Authorization": f"Bearer {token}"
        },
        json={
            "make": "Toyota",
            "model": "Camry",
            "category": "Sedan",
            "price": 30000,
            "quantity": 5,
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["make"] == "Toyota"
    assert data["model"] == "Camry"
    assert data["category"] == "Sedan"
    assert data["price"] == 30000
    assert data["quantity"] == 5
    
def test_add_vehicle_without_token(client):
    response = client.post(
        "/api/vehicles",
        json={
            "make": "Honda",
            "model": "Civic",
            "category": "Sedan",
            "price": 25000,
            "quantity": 3,
        },
    )

    assert response.status_code == 401
    
def test_get_vehicles(client):
    # Register user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "List User",
            "email": "list@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "list@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    # Add first vehicle
    response1 = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Camry",
            "category": "Sedan",
            "price": 30000,
            "quantity": 5,
        },
    )

    assert response1.status_code == 201

    # Add second vehicle
    response2 = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Honda",
            "model": "Civic",
            "category": "Sedan",
            "price": 25000,
            "quantity": 3,
        },
    )

    assert response2.status_code == 201

    # Get vehicles
    response = client.get(
        "/api/vehicles",
        headers=headers,
    )

    assert response.status_code == 200

    vehicles = response.json()

    assert len(vehicles) == 2
    assert vehicles[0]["make"] == "Toyota"
    assert vehicles[1]["make"] == "Honda"
    
def test_search_vehicles(client):
    # Register user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Search User",
            "email": "search@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "search@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    # Add Toyota
    response1 = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Camry",
            "category": "Sedan",
            "price": 30000,
            "quantity": 5,
        },
    )

    assert response1.status_code == 201

    # Add Honda
    response2 = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Honda",
            "model": "Civic",
            "category": "Sedan",
            "price": 25000,
            "quantity": 3,
        },
    )

    assert response2.status_code == 201

    # Search by make
    response = client.get(
        "/api/vehicles/search?make=Toyota",
        headers=headers,
    )

    assert response.status_code == 200

    vehicles = response.json()

    assert len(vehicles) == 1
    assert vehicles[0]["make"] == "Toyota"
    assert vehicles[0]["model"] == "Camry"
    
def test_search_vehicle_by_model(client):
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Model User",
            "email": "model@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "model@example.com",
            "password": "password123",
        },
    )

    token = login_response.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Fortuner",
            "category": "SUV",
            "price": 40000,
            "quantity": 4,
        },
    )

    response = client.get(
        "/api/vehicles/search?model=Fortuner",
        headers=headers,
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["model"] == "Fortuner"


def test_search_vehicle_by_category(client):
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Category User",
            "email": "category@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "category@example.com",
            "password": "password123",
        },
    )

    token = login_response.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "BMW",
            "model": "X5",
            "category": "SUV",
            "price": 60000,
            "quantity": 2,
        },
    )

    response = client.get(
        "/api/vehicles/search?category=SUV",
        headers=headers,
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["category"] == "SUV"


def test_search_vehicle_by_price_range(client):
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Price User",
            "email": "price@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "price@example.com",
            "password": "password123",
        },
    )

    token = login_response.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Corolla",
            "category": "Sedan",
            "price": 25000,
            "quantity": 5,
        },
    )

    client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "BMW",
            "model": "X3",
            "category": "SUV",
            "price": 55000,
            "quantity": 2,
        },
    )

    response = client.get(
        "/api/vehicles/search?min_price=20000&max_price=30000",
        headers=headers,
    )

    assert response.status_code == 200

    vehicles = response.json()

    assert len(vehicles) == 1
    assert vehicles[0]["price"] == 25000
    
def test_update_vehicle(client):
    # Register user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Update User",
            "email": "update@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "update@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    # Create vehicle
    create_response = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Camry",
            "category": "Sedan",
            "price": 30000,
            "quantity": 5,
        },
    )

    assert create_response.status_code == 201

    vehicle = create_response.json()
    vehicle_id = vehicle["id"]

    # Update vehicle
    update_response = client.put(
        f"/api/vehicles/{vehicle_id}",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Corolla",
            "category": "Sedan",
            "price": 28000,
            "quantity": 8,
        },
    )

    assert update_response.status_code == 200

    updated_vehicle = update_response.json()

    assert updated_vehicle["id"] == vehicle_id
    assert updated_vehicle["make"] == "Toyota"
    assert updated_vehicle["model"] == "Corolla"
    assert updated_vehicle["price"] == 28000
    assert updated_vehicle["quantity"] == 8
    
def test_delete_vehicle_requires_admin(client):
    # Register normal user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Delete User",
            "email": "delete@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "delete@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    # Create vehicle
    create_response = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Supra",
            "category": "Sports",
            "price": 50000,
            "quantity": 2,
        },
    )

    assert create_response.status_code == 201

    vehicle_id = create_response.json()["id"]

    # Normal user tries to delete
    delete_response = client.delete(
        f"/api/vehicles/{vehicle_id}",
        headers=headers,
    )

    assert delete_response.status_code == 403
    
def test_admin_can_delete_vehicle(client, db_session):
    # Register user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Admin User",
            "email": "admin@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "admin@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    # Create vehicle
    create_response = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "BMW",
            "model": "M3",
            "category": "Sports",
            "price": 70000,
            "quantity": 2,
        },
    )

    assert create_response.status_code == 201

    vehicle_id = create_response.json()["id"]

    # Temporarily promote the user to admin
    from app.models import User

    user = (
        db_session.query(User)
        .filter(User.email == "admin@example.com")
        .first()
    )

    assert user is not None

    user.role = "admin"
    db_session.commit()


    # Login again to receive a JWT containing admin role
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "admin@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    admin_token = login_response.json()["access_token"]

    admin_headers = {
        "Authorization": f"Bearer {admin_token}"
    }

    # Delete vehicle
    delete_response = client.delete(
        f"/api/vehicles/{vehicle_id}",
        headers=admin_headers,
    )

    assert delete_response.status_code == 204
    
def test_purchase_vehicle(client):
    # Register user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Purchase User",
            "email": "purchase@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "purchase@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    # Create vehicle with stock = 5
    create_response = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Fortuner",
            "category": "SUV",
            "price": 40000,
            "quantity": 5,
        },
    )

    assert create_response.status_code == 201

    vehicle_id = create_response.json()["id"]

    # Purchase vehicle
    purchase_response = client.post(
        f"/api/vehicles/{vehicle_id}/purchase",
        headers=headers,
    )

    assert purchase_response.status_code == 200

    data = purchase_response.json()

    assert data["quantity"] == 4
    
def test_purchase_vehicle_out_of_stock(client):
    # Register user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Out Of Stock User",
            "email": "outofstock@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "outofstock@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    # Create vehicle with zero stock
    create_response = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Honda",
            "model": "Civic",
            "category": "Sedan",
            "price": 25000,
            "quantity": 0,
        },
    )

    assert create_response.status_code == 201

    vehicle_id = create_response.json()["id"]

    # Try to purchase
    purchase_response = client.post(
        f"/api/vehicles/{vehicle_id}/purchase",
        headers=headers,
    )

    assert purchase_response.status_code == 400

    assert (
        purchase_response.json()["detail"]
        == "Vehicle is out of stock"
    )
    
    
def test_restock_vehicle_requires_admin(client):
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Restock User",
            "email": "restock@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "restock@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    create_response = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Toyota",
            "model": "Innova",
            "category": "MPV",
            "price": 35000,
            "quantity": 2,
        },
    )

    assert create_response.status_code == 201

    vehicle_id = create_response.json()["id"]

    restock_response = client.post(
        f"/api/vehicles/{vehicle_id}/restock",
        headers=headers,
        json={
            "quantity": 5,
        },
    )

    assert restock_response.status_code == 403
    
    
def test_admin_can_restock_vehicle(client, db_session):
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Admin Restock User",
            "email": "adminrestock@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "adminrestock@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    create_response = client.post(
        "/api/vehicles",
        headers=headers,
        json={
            "make": "Honda",
            "model": "City",
            "category": "Sedan",
            "price": 22000,
            "quantity": 2,
        },
    )

    assert create_response.status_code == 201

    vehicle_id = create_response.json()["id"]

    # Promote user to admin
    from app.models import User

    user = (
        db_session.query(User)
        .filter(
            User.email == "adminrestock@example.com"
        )
        .first()
    )

    assert user is not None

    user.role = "admin"
    db_session.commit()

    # Login again to receive admin JWT
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "adminrestock@example.com",
            "password": "password123",
        },
    )

    assert login_response.status_code == 200

    admin_token = login_response.json()["access_token"]

    admin_headers = {
        "Authorization": f"Bearer {admin_token}"
    }

    # Restock vehicle
    restock_response = client.post(
        f"/api/vehicles/{vehicle_id}/restock",
        headers=admin_headers,
        json={
            "quantity": 5,
        },
    )

    assert restock_response.status_code == 200

    data = restock_response.json()

    assert data["quantity"] == 7