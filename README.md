# GiveChain — Web3 Donation & Reward Portal

This is a production-ready Next.js application that enables gasless Web3 donations using the Universal Gas Framework (UGF). Users can donate in Mock USD (TYI_MOCK_USD) and receive on-chain NFT badges, without needing native ETH for gas.

---

## 🚀 How to Run the Demo on Any Device

To run this project locally on a new device, follow these steps:

### 1. Prerequisites
Ensure you have the following installed on the target device:
- **Node.js** (v18 or v20 recommended)
- **npm** (comes with Node.js)
- A Web3 Wallet (like MetaMask) installed in your browser for testing.

### 2. Setup Instructions
1. **Extract the ZIP file** to your preferred folder.
2. Open a terminal/command prompt and navigate into the extracted folder:
   ```bash
   cd donation-portal
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Configure Environment Variables:**
   - Copy the `.env.example` file and rename it to `.env.local`
   - Open `.env.local` and add your **WalletConnect Project ID**. You can get a free one at [cloud.reown.com](https://cloud.reown.com).
   - *(Optional)* Update the RPC URL and contract addresses if you are deploying your own smart contracts on Base Sepolia.

### 3. Start the Development Server
Run the following command to start the app:
```bash
npm run dev
```
Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**. 
You can now connect your wallet and test the gasless donation flow!

---

## 🌐 Production Deployment (Vercel)

If you want to move this project to a live production page, this repository is pre-configured with a complete CI/CD pipeline.

### Option A: Direct Deployment (Fastest)
If you have the Vercel CLI installed (`npm i -g vercel`), simply run:
```bash
vercel --prod
```
Follow the prompts, and your app will be live in minutes.

### Option B: Automated GitHub Actions Pipeline
1. Push this code to a new private GitHub repository.
2. In your GitHub Repository, go to **Settings → Secrets and variables → Actions**.
3. Add your Vercel credentials and environment variables as Repository Secrets (refer to `.github/workflows/deploy.yml` for the required keys).
4. Every time you push to the `main` branch, GitHub Actions will automatically type-check, lint, and deploy your app to Vercel.

---

## 🛠 Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Web3 Integration:** Wagmi v2 + Reown AppKit
- **Gasless Transactions:** Universal Gas Framework (`@tychilabs/react-ugf`)
- **Network:** Base Sepolia Testnet
