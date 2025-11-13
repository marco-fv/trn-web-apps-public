import { getAssetPrecompileAddress } from "@trnwa/libs/utils";

export const RootNetworks = {
	mainnet: {
		ChainName: "Rootnet Mainnet",
		ChainId: {
			InDec: 0,
			InHex: `0x${Number(0).toString(16)}`,
		},
		ApiUrl: {
			InWebSocket: "wss://root.au.rootnet.live/ws",
			InRpc: "https://root.au.rootnet.live/",
		},
		LinkedEthChain: "mainnet",
		ExplorerUrl: "https://explorer.rootnet.live",
	},

	porcini: {
		ChainName: "Rootnet Porcini",
		ChainId: {
			InDec: 3999,
			InHex: `0x${Number(3999).toString(16)}`,
		},
		ApiUrl: {
			InWebSocket: "wss://porcini.au.rootnet.app/ws",
			InRpc: "https://porcini.au.rootnet.app/",
		},
		LinkedEthChain: "goerli",
		ExplorerUrl: "https://explorer.rootnet.cloud",
	},
};

export const Assets = {
	[RootNetworks.mainnet.ChainId.InDec]: {
		ETH: {
			address: getAssetPrecompileAddress(1124),
			image: "https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=023",
			decimals: 18,
		},
		SYLO: {
			address: getAssetPrecompileAddress(2148),
			image: "https://s2.coinmarketcap.com/static/img/coins/64x64/5662.png",
			decimals: 18,
		},
		USDC: {
			address: getAssetPrecompileAddress(3172),
			image: "https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=023",
			decimals: 6,
		},
	},
	[RootNetworks.porcini.ChainId.InDec]: {
		ETH: {
			address: getAssetPrecompileAddress(1124),
			image: "https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=023",
			decimals: 18,
		},
		SYLO: {
			address: getAssetPrecompileAddress(3172),
			image: "https://s2.coinmarketcap.com/static/img/coins/64x64/5662.png",
			decimals: 18,
		},
		USDC: {
			address: getAssetPrecompileAddress(2148),
			image: "https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=023",
			decimals: 6,
		},
	},
};
