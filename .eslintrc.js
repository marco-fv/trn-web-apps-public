module.exports = {
	root: true,
	env: {
		node: true,
		browser: true,
		es2022: true,
	},
	plugins: ["@typescript-eslint", "prettier"],
	parser: "@typescript-eslint/parser",
	extends: [
		"eslint:recommended",
		"plugin:@typescript-eslint/eslint-recommended",
		"plugin:@typescript-eslint/recommended",
		"prettier",
	],
	rules: {
		"@typescript-eslint/no-non-null-assertion": "off",
		"@typescript-eslint/ban-ts-comment": "off",
		"no-undef": "error",
	},
};
