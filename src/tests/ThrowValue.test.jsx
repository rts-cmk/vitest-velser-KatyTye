import { describe, test } from 'vitest';
import { ThrowValue } from '../components/ThrowValue.jsx';

describe("Øvelse 4: test af fejl og undtagelser", () => {
	test("should reject and throw error when NaN", async ({ expect }) => {
		const promise = ThrowValue("hello")
		await expect(promise).rejects.toThrowError()
	})

	test("should accept and not throw error when is a number", async ({ expect }) => {
		const promise = ThrowValue(45)
		await expect(promise).resolves.toBe(45)
	})
})