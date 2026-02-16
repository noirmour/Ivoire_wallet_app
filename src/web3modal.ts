import { createWeb3Modal } from '@web3modal/react'
import { defaultWagmiConfig } from '@web3modal/ethereum'
import { mainnet } from 'wagmi/chains'

const projectId = process.env.NEXT_PUBLIC_WEB3MODAL_PROJECT_ID!

const chains = [mainnet]
const wagmiConfig = defaultWagmiConfig({ chains, projectId })

export const web3Modal = createWeb3Modal({
  wagmiConfig,
  projectId,
  chains
})
