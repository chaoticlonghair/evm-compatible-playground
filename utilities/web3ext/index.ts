const ORIGIN = "hardhat-test";

async function setWeb3() {
  const providerName = process.env.ETH_PROVIDER;
  if (providerName) {
    const chainId = hre.network.config.chainId;
    console.log(`Connect to ETH provider "${providerName}" on chain "${chainId}"...`);
    const ethProvider = require("eth-provider");
    const provider = ethProvider(providerName, { origin: ORIGIN });
    provider.setChain(chainId);
    const { Web3 } = require("web3");
    hre.web3 = new Web3(provider);
  }
}

async function findAccounts() {
    const accounts = await hre.web3.provider.request({ method: "eth_requestAccounts" });
    console.log("All accounts are");
    console.log(accounts);
}

async function deployContract(contractName) {
  /*
  const contract = await ethers.getContractFactory(contractName);
  const deployed = await contract.deploy();
  console.log("The contract %s is being deployed to \"%s\".", contractName, deployed.target);
  return deployed;
  let address;
  console.log(deployed);
  console.log("The contract %s is being deployed to \"%s\".", contractName, address);
  return address;
  */
}

module.exports = {
  setWeb3,
  findAccounts,
  deployContract,
}
