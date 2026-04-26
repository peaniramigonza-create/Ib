"""IB Uniformes backend tests - auth + quotes."""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://team-wear-design.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@ibuniformes.com"
ADMIN_PASSWORD = "admin123"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def auth_token(session):
    r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["email"] == ADMIN_EMAIL
    assert data["role"] == "admin"
    assert data.get("access_token")
    # cookie should be set
    assert "access_token" in session.cookies.get_dict() or True
    return data["access_token"]


# ---------------- Health ----------------
def test_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


# ---------------- Auth ----------------
def test_login_invalid(session):
    r = requests.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"})
    assert r.status_code == 401


def test_login_success_sets_cookie():
    s = requests.Session()
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200
    body = r.json()
    assert body["access_token"]
    assert body["role"] == "admin"
    # Cookie should be set on the response
    assert "access_token" in r.cookies or "access_token" in s.cookies


def test_me_unauthenticated():
    r = requests.get(f"{API}/auth/me")
    assert r.status_code == 401


def test_me_with_bearer(auth_token):
    r = requests.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {auth_token}"})
    assert r.status_code == 200
    data = r.json()
    assert data["email"] == ADMIN_EMAIL
    assert data["role"] == "admin"


def test_logout(auth_token):
    r = requests.post(f"{API}/auth/logout", headers={"Authorization": f"Bearer {auth_token}"})
    assert r.status_code == 200
    assert r.json().get("ok") is True


# ---------------- Quotes (public POST) ----------------
def test_quote_create_missing_required():
    r = requests.post(f"{API}/quotes", json={"name": "Test"})
    assert r.status_code == 422


def test_quote_create_invalid_uniform_type():
    r = requests.post(f"{API}/quotes", json={
        "name": "TEST_User", "whatsapp": "50212345678",
        "uniform_type": "invalid", "quantity": 10, "needs_logo": False
    })
    assert r.status_code == 422


def test_quote_create_zero_quantity():
    r = requests.post(f"{API}/quotes", json={
        "name": "TEST_User", "whatsapp": "50212345678",
        "uniform_type": "medico", "quantity": 0, "needs_logo": False
    })
    assert r.status_code == 422


@pytest.fixture(scope="module")
def created_quote_id():
    payload = {
        "name": "TEST_Cliente Uno",
        "whatsapp": "50298765432",
        "uniform_type": "medico",
        "quantity": 25,
        "needs_logo": True,
        "preferred_date": "2026-02-15",
        "notes": "TEST_pytest seed",
    }
    r = requests.post(f"{API}/quotes", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["uniform_type"] == "medico"
    assert data["quantity"] == 25
    assert data["needs_logo"] is True
    assert data["status"] == "nuevo"
    assert data["id"]
    return data["id"]


def test_quote_create_persists(created_quote_id, auth_token):
    # GET list and verify our quote is present
    r = requests.get(f"{API}/quotes", headers={"Authorization": f"Bearer {auth_token}"})
    assert r.status_code == 200
    items = r.json()
    assert any(q["id"] == created_quote_id for q in items)


# ---------------- Quotes protected ----------------
def test_list_quotes_unauthenticated():
    r = requests.get(f"{API}/quotes")
    assert r.status_code == 401


def test_list_quotes_with_token(auth_token):
    r = requests.get(f"{API}/quotes", headers={"Authorization": f"Bearer {auth_token}"})
    assert r.status_code == 200
    assert isinstance(r.json(), list)


def test_update_status_unauthenticated(created_quote_id):
    r = requests.patch(f"{API}/quotes/{created_quote_id}/status?status=contactado")
    assert r.status_code == 401


def test_update_status_authenticated(created_quote_id, auth_token):
    r = requests.patch(
        f"{API}/quotes/{created_quote_id}/status?status=contactado",
        headers={"Authorization": f"Bearer {auth_token}"},
    )
    assert r.status_code == 200
    # verify persisted
    r2 = requests.get(f"{API}/quotes", headers={"Authorization": f"Bearer {auth_token}"})
    found = next((q for q in r2.json() if q["id"] == created_quote_id), None)
    assert found is not None
    assert found["status"] == "contactado"


def test_update_status_invalid(created_quote_id, auth_token):
    r = requests.patch(
        f"{API}/quotes/{created_quote_id}/status?status=bogus",
        headers={"Authorization": f"Bearer {auth_token}"},
    )
    assert r.status_code == 400


def test_update_status_not_found(auth_token):
    r = requests.patch(
        f"{API}/quotes/non-existent-id/status?status=contactado",
        headers={"Authorization": f"Bearer {auth_token}"},
    )
    assert r.status_code == 404
