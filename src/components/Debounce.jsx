export function debounce(mock) {
	return function debounceTimeout(...args) {
		setTimeout(() => {
			mock.apply(this, ...args)
		}, 2000)
	}
}