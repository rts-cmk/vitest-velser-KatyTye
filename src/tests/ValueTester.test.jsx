import { describe, expect, it } from 'vitest';
import { ValueTester } from '../components/ValueTester.jsx';

describe("Øvelse 1: test med forskellige inputtyper", () => {
	it("Does the function return at all", () => {
		expect(ValueTester("Nothing")).toBeDefined()
	})

	it("Does the function detect its a number", () => {
		expect(ValueTester(45)).toBe("NUMBER")
	})

	it("Does the function detect its a string", () => {
		expect(ValueTester("45")).toBe("STRING")
	})

	it("Does the function detect its a object", () => {
		expect(ValueTester({ "45": "45" })).toBe("OBJECT")
	})

	it("Does the function detect its a array", () => {
		expect(ValueTester([45, 45])).toBe("ARRAY")
	})

	it("Does the function detect that theres nothing", () => {
		expect(ValueTester()).toBeFalsy()
	})

	it("Does the function turn muliple types into a string", () => {
		expect(ValueTester(1 + "number" + { "hello": "world" })).toBe("STRING")
	})

	it("Does the function detect that a function is a object", () => {
		expect(ValueTester(function hello() { console.log("OK") })).toBe("OBJECT")
	})
})