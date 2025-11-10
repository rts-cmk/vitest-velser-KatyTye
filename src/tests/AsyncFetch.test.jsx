import { AsyncFetch } from "../components/AsyncFetch.jsx"
import { describe, it, expect, vi } from "vitest"

global.fetch = vi.fn()

describe("Øvelse 3: Test af asynkrone funktion", () => {
	it("should resolve with data on success", async () => {
		const mockData = { message: "ok" }
		fetch.mockResolvedValueOnce({
			json: () => Promise.resolve(mockData)
		})

		const result = await AsyncFetch()

		expect(result).toEqual(mockData)
	})

	it("should throw an error on failure", async () => {
		fetch.mockRejectedValueOnce(new Error("network error"))

		await expect(AsyncFetch()).rejects.toThrow("Fetch failed")
	})
})
