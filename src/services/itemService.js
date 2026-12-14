import api from "./api"

async function getAllItems() {
  const response = await api.get("/items")
  return response.data
}

async function getItemById(itemId) {
  const response = await api.get(`/items/${itemId}`)
  return response.data
}

async function createItem(formData) {
  const response = await api.post("/items", formData)
  return response.data
}

async function updateItem(itemId, formData) {
  const response = await api.put(`/items/${itemId}`, formData)
  return response.data
}

async function deleteItem(itemId) {
  const response = await api.delete(`/items/${itemId}`)
  return response.data
}

export {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
}
