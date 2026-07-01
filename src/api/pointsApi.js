import { httpRequest } from "./httpClient"

export function getMyPointsRequest(authorizationHeader) {
    return httpRequest("/api/orders/points/me", {
        headers: { Authorization: authorizationHeader }
    })
}

export function getBenefitsRequest(authorizationHeader) {
    return httpRequest("/api/orders/points/benefits", {
        headers: { Authorization: authorizationHeader }
    })
}

export function getSelectedBenefitRequest(authorizationHeader) {
    return httpRequest("/api/orders/points/selection", {
        headers: { Authorization: authorizationHeader }
    })
}

export function selectBenefitRequest(benefitId, authorizationHeader) {
    return httpRequest(`/api/orders/points/selection/${benefitId}`, {
        method: "POST",
        headers: { Authorization: authorizationHeader }
    })
}

export function cancelSelectedBenefitRequest(authorizationHeader) {
    return httpRequest("/api/orders/points/selection", {
        method: "DELETE",
        headers: { Authorization: authorizationHeader }
    })
}