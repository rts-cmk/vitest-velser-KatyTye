export async function AsyncFetch() {
	try {
		const res = await fetch("https://squirrel-api.onrender.com/")
		const data = await res.json()
		return data
	} catch (err) {
		throw new Error("Fetch failed: " + err.message)
	}
}
