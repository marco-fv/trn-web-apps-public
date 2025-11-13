/* eslint-disable @typescript-eslint/no-var-requires */

const config = require("@trnwa/config/tailwind.config.js");

module.exports = {
	plugins: {
		tailwindcss: { config },
		autoprefixer: {},
	},
};
