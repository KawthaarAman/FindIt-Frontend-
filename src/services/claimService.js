import api from "./api"

async function getAllClaims() {
  const response = await api.get("/claims")
  return response.data
}

async function getClaimById(claimId) {
  const response = await api.get(`/claims/${claimId}`)
  return response.data
}

async function createClaim(formData) {
  const response = await api.post("/claims", formData)
  return response.data
}

async function updateClaim(claimId, formData) {
  const response = await api.put(`/claims/${claimId}`, formData)
  return response.data.claim
}

async function deleteClaim(claimId) {
  const response = await api.delete(`/claims/${claimId}`)
  return response.data
}

export {
  getAllClaims,
  getClaimById,
  createClaim,
  updateClaim,
  deleteClaim
}
