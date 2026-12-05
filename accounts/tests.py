import pytest
from django.contrib.auth import get_user_model

User = get_user_model()


def test_custom_user_model_is_active():
    assert User._meta.label == "accounts.User"


@pytest.mark.django_db
def test_new_user_defaults_to_job_seeker():
    user = User.objects.create_user(username="sara", email="sara@example.com", password="pass12345")
    assert user.role == User.Role.JOB_SEEKER
    assert user.is_job_seeker
    assert not user.is_employer


@pytest.mark.django_db
def test_employer_role():
    user = User.objects.create_user(
        username="acme", email="hr@acme.com", password="pass12345", role=User.Role.EMPLOYER
    )
    assert user.is_employer


def test_health_endpoint(client):
    response = client.get("/health/")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
