/**** Tailwind configuration ****/
module.exports = {
	content: [
		'./index.html',
		'./src/**/*.{vue,ts,tsx,js,jsx}'
	],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				brand: {
					teal: '#14b8a6',
					purple: '#8b5cf6',
					softgray: '#f3f4f6'
				}
			},
			boxShadow: {
				soft: '0 10px 25px -10px rgba(2, 6, 23, 0.20)'
			},
			borderRadius: {
				xl: '0.875rem',
			}
		}
	},
	plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
