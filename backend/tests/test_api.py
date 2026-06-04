from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_items_crud():
    r = client.get("/api/items")
    assert r.status_code == 200
    created = client.post("/api/items", params={"name": "demo"})
    assert created.status_code == 201
    item_id = created.json()["id"]
    assert client.delete(f"/api/items/{item_id}").status_code == 204
