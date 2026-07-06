import dotenv from "dotenv";
dotenv.config();

export default {
  defaultNetwork: "Sepolia",
  solidity: {
    version: "0.8.18",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {},
    sepolia: {
      url: "https://rpc.ankr.com/eth_sepolia/ce10682164106642f03662675e3a4ac04cc4f527e928acb3aef3fbe9c2c6a38d",
      accounts: [`0x${process.env.PRIVATE_KEY}`],
    },
  },
};