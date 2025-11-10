export function ValueTester(input) {
	if (!Array.isArray(input) && String(input) !== input && Number(input) !== input && Object(input) !== input) {
		return false
	}
	else if (Number(input) === input) { return "NUMBER" }
	else if (String(input) === input) { return "STRING" }
	else if (Array.isArray(input)) { return "ARRAY" }
	else if (Object(input) === input && !Array.isArray(input)) { return "OBJECT" }
	else {
		throw new Error("PASSED SOMETHING")
	}
}