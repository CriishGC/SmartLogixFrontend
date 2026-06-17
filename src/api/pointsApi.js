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

export function redeemBenefitRequest(benefitId, authorizationHeader) {
    return httpRequest(`/api/orders/points/redeem/${benefitId}`, {
        method: "POST",
        headers: { Authorization: authorizationHeader }
    })
}