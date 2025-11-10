import axios from "axios"

export async function GetTestUser(id) {
	const res = await axios.get(`https://squirrel-api.onrender.com/api/squirrel/${id}`)
	return res.data
}