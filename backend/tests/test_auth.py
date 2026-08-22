
from app.main import app


def test_register_user(client):
    response = client.post(
        "/api/auth/register",
        json={
            "name": "Priya",
            "email": "priya@example.com",
            "password": "password123",
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["name"] == "Priya"
    assert data["email"] == "priya@example.com"


def test_register_duplicate_email(client):
    first_response = client.post(
        "/api/auth/register",
        json={
            "name": "Priya",
            "email": "duplicate@example.com",
            "password": "password123",
        },
    )

    assert first_response.status_code == 201

    second_response = client.post(
        "/api/auth/register",
        json={
            "name": "Another User",
            "email": "duplicate@example.com",
            "password": "password456",
        },
    )

    assert second_response.status_code == 400

    assert second_response.json()["detail"] == "Email already registered"


def test_login_user(client):
    # Register the user first
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Login User",
            "email": "login@example.com",
            "password": "password123",
        },
    )

    assert register_response.status_code == 201

    # Attempt login
    response = client.post(
        "/api/auth/login",
        data={
            "username": "login@example.com",
            "password": "password123",
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert "access_token" in data
    assert data["token_type"] == "bearer"
    
def test_login_wrong_password(client):
    # Register user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Wrong Password User",
            "email": "wrong@example.com",
            "password": "correctpassword",
        },
    )

    assert register_response.status_code == 201

    # Try login with wrong password
    response = client.post(
        "/api/auth/login",
        data={
            "username": "wrong@example.com",
            "password": "wrongpassword",
        },
    )

    assert response.status_code == 401
    assert response.json()["detail"] == "Invalid email or password"