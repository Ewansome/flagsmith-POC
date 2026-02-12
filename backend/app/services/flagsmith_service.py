from flagsmith import Flagsmith

from app.config import CLIENT_SIDE_SDK, EDGE_PROXY_URL

_client = Flagsmith(
    environment_key=CLIENT_SIDE_SDK,
    api_url=EDGE_PROXY_URL,
)


def get_features_for_identity(
    identifier: str, traits: dict
) -> dict[str, dict]:
    """Return {feature_name: {enabled: bool, value: Any}} for a given identity."""
    flags = _client.get_identity_flags(identifier=identifier, traits=traits)
    return {
        flag.feature_name: {
            "enabled": flag.enabled,
            "value": flag.value,
        }
        for flag in flags.all_flags()
    }
