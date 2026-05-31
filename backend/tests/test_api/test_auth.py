def test_register(client):
    res = client.post("/api/v1/auth/register", json={"username": "testuser", "passphrase": "secret"})
    assert res.status_code == 200
    data = res.json()
    assert data["username"] == "testuser"


def test_login(client):
    client.post("/api/v1/auth/register", json={"username": "testuser", "passphrase": "secret"})
    res = client.post("/api/v1/auth/token", json={"username": "testuser", "passphrase": "secret"})
    assert res.status_code == 200
    data = res.json()
    assert "access_token" in data
