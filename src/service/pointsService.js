import {
    getMyPointsRequest,
    getBenefitsRequest,
    getSelectedBenefitRequest,
    selectBenefitRequest,
    cancelSelectedBenefitRequest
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

export async function getSelectedBenefit() {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return getSelectedBenefitRequest(authorizationHeader)
}

export async function selectBenefit(benefitId) {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return selectBenefitRequest(benefitId, authorizationHeader)
}

export async function cancelSelectedBenefit() {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return cancelSelectedBenefitRequest(authorizationHeader)
}