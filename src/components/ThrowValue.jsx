export async function ThrowValue(arg) {
	if (Number(arg) === arg) {
		const promise = Promise.resolve(arg)
		return promise
	} else {
		const promise = Promise.reject(new Error("Not the right type"))
		return promise
	}
}