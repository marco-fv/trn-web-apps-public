/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: ["@trnwa/libs", "@trnwa/ui", "@trnwa/assets"],
	experimental: {
		appDir: true,
	},
};

module.exports = nextConfig;
