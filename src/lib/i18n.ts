export function interpolate(text: string, vars: Record<string, string | number>): string {
	return text.replace(/\{(\w+)\}/g, (match, key) => String(vars[key] ?? match));
}
