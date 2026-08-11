const CAREER_START = new Date(2017, 10, 1); // Buonny, nov 2017

export function getYearsExperience(now = new Date()): number {
	let years = now.getFullYear() - CAREER_START.getFullYear();
	const monthDiff = now.getMonth() - CAREER_START.getMonth();
	if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < CAREER_START.getDate())) {
		years -= 1;
	}
	return years;
}
