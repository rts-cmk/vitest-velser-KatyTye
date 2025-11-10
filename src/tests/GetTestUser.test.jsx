import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GetTestUser } from '../components/GetTestUser.jsx';
import axios from "axios"

vi.mock("axios")

describe("Øvelse 5: mocking af afhængigheder", () => {
	it("should return userdata when its correct", async () => {
		const mockUser = { id: 1, name: "Pro Gamer" }
		axios.get.mockResolvedValueOnce({ data: mockUser })

		const result = await GetTestUser(1)

		expect(result).toStrictEqual(mockUser)
		expect(axios.get).toHaveBeenCalledWith(`https://squirrel-api.onrender.com/api/squirrel/${1}`)
	})

	it("should do a error if external fails", async () => {
		axios.get.mockRejectedValueOnce(new Error("Network error"))

		await expect(GetTestUser(1)).rejects.toThrow("Network error")
	})
})