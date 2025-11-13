/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: ["@trnwa/assets", "@trnwa/libs", "@trnwa/ui"],
	webpack: (config) => {
		// eslint-disable-next-line @typescript-eslint/no-var-requires
		const webpack = require("webpack");

		// Ignore warning `Critical dependency: the request of a dependency is an expression`
		config.plugins = (config.plugins ?? []).concat(
			new webpack.ContextReplacementPlugin(/\/swagger-jsdoc\//, (data) => {
				delete data.dependencies[0].critical;
				return data;
			})
		);

		config.resolve.fallback = { fs: false };

		return config;
	},
};

module.exports = nextConfig;
