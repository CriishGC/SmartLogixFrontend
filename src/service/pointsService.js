import {
    getMyPointsRequest,
    getBenefitsRequest,
    redeemBenefitRequest
} from "../api/pointsApi"

import { getRequiredAuthorizationHeader } from "./authService"

export async function getMyPoints() {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return getMyPointsRequest(authorizationHeader)
}

export async function getBenefits() {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return getBenefitsRequest(authorizationHeader)
}

export async function redeemBenefit(benefitId) {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return redeemBenefitRequest(benefitId, authorizationHeader)
}