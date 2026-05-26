import * as web3ext from "../web3ext";

function addTasks() {
  const currentScope = scope("extend", "Query, sign, send and deploy with an extend web3 service.");

  currentScope.task("deploy", "Deploy a contract.")
    .addParam("contractName", "The name of the contract which will be deployed.")
    .setAction(deployContracts);
}

async function deployContracts(args) {
  console.log("Starting to deploy \"%s\".", args.contractName);
  await web3ext.setWeb3();
  await web3ext.findAccounts();
  // await web3ext.deployContract(args.contractName);
}

module.exports = { addTasks }
