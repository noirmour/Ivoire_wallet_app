import { createAppKit } from '@reown/appkit'
import { mainnet } from 'wagmi/chains'

const projectId = process.env.NEXT_PUBLIC_REOWN_PROJECT_ID!

export const appKit = createAppKit({
  projectId,
  chains: [mainnet],
})
