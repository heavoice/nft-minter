import { ethers } from "hardhat";

async function main() {
  const nftAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const NFT = await ethers.getContractFactory("NFT");
  const nft = NFT.attach(nftAddress) as any; // <— tambahkan "as any"

  const [owner] = await ethers.getSigners();
  const tokenURI =
    "https://ipfs.io/ipfs/bafkreibtmbtjq4tll2o2mc5nofhcnswigyfe223etclc3zxbxp3e6k3wza";

  console.log(`Minting NFT to ${owner.address}...`);
  const tx = await nft.mintNFT(owner.address, tokenURI);
  await tx.wait();

  console.log(`✅ NFT berhasil di-mint ke ${owner.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
