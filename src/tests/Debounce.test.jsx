import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { debounce } from '../components/Debounce.jsx';

describe("Øvelse 2: tests med describe, beforeEach og afterEach", () => {
	let mock
	let debounced

	beforeEach(() => {
		vi.useFakeTimers()
		mock = vi.fn()
		debounced = debounce(mock)
	})

	afterEach(() => {
		vi.useRealTimers()
		vi.clearAllMocks()
	})

	it("should not call the function immediately", () => {
		debounced()
		expect(mock).not.toHaveBeenCalled()
	})

	it("should call the function after the delay", () => {
		debounced()
		vi.advanceTimersByTime(2000)
		expect(mock).toHaveBeenCalledTimes(1)
	})

	it("should call the function only once", () => {
		debounced()
		vi.advanceTimersByTime(10000)
		expect(mock).toHaveBeenCalledTimes(1)
	})

	it("should call the function and wait until it finishes to repeat without issue", () => {
		for (let i = 1; 5 > i; i++) {
			debounced()
			vi.advanceTimersByTime(2000)
			expect(mock).toHaveBeenCalledTimes(i)
		}
	})
})