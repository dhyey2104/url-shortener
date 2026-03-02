import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:8005", // your FastAPI URL
})

export const shortenUrl = async (longUrl) => {
  const token = localStorage.getItem('token');
  const response = await api.post("/shorten", {
    original_url: longUrl,
  }, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  return response.data
}
