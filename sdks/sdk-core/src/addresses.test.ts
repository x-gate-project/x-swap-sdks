import {
  CHAIN_TO_ADDRESSES_MAP,
  MULTICALL_ADDRESSES,
  QUOTER_ADDRESSES,
  SWAP_ROUTER_02_ADDRESSES,
  TICK_LENS_ADDRESSES,
  V2_FACTORY_ADDRESSES,
  V2_ROUTER_ADDRESSES,
  V3_CORE_FACTORY_ADDRESSES,
  V3_MIGRATOR_ADDRESSES,
} from './addresses'
import { ChainId } from './chains'
import { WETH9 } from './entities/weth9'

describe('addresses', () => {
  describe('swap router 02 addresses', () => {
    it('should return the correct address for base', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.BASE)
      expect(address).toEqual('0x2626664c2603336E57B271c5C0b26F421741e481')
    })

    it('should return the correct address for base goerli', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.BASE_GOERLI)
      expect(address).toEqual('0x8357227D4eDc78991Db6FDB9bD6ADE250536dE1d')
    })

    it('should return the correct address for avalanche', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.AVALANCHE)
      expect(address).toEqual('0xbb00FF08d01D300023C629E8fFfFcb65A5a578cE')
    })

    it('should return the correct address for BNB', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.BNB)
      expect(address).toEqual('0xB971eF87ede563556b2ED4b1C0b0019111Dd85d2')
    })

    it('should return the correct address for arbitrum goerli', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.ARBITRUM_GOERLI)
      expect(address).toEqual('0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45')
    })

    it('should return the correct address for optimism sepolia', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.OPTIMISM_SEPOLIA)
      expect(address).toEqual('0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4')
    })

    it('should return the correct address for sepolia', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.SEPOLIA)
      expect(address).toEqual('0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E')
    })

    it('should return the correct address for bast', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.BLAST)
      expect(address).toEqual('0x549FEB8c9bd4c12Ad2AB27022dA12492aC452B66')
    })

    it('should return the correct address for xlayer', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.XLAYER)
      expect(address).toEqual('0x4f0c28f5926afda16bf2506d5d9e57ea190f9bca')
    })

    it('should return the correct address for linea', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.LINEA)
      expect(address).toEqual('0x3d4e44Eb1374240CE5F1B871ab261CD16335B76a')
    })

    it('should return the correct address for tempo', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.TEMPO)
      expect(address).toEqual('0x7e9d53081e961201837336bcd81f52ae92691a8f')
    })

    it('should return the correct address for megaeth', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.MEGAETH)
      expect(address).toEqual('0x48020de9208bafc183f5cad5118ffbe8f0f913f5')
    })

    it('should return the correct address for arc', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.ARC)
      expect(address).toEqual('0x53bf6b0684ec7ef91e1387da3d1a1769bc5a6f77')
    })

    it('should return the correct address for robinhood', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.ROBINHOOD)
      expect(address).toEqual('0xcaf681a66d020601342297493863e78c959e5cb2')
    })

    it('should return the correct address for ink', () => {
      const address = SWAP_ROUTER_02_ADDRESSES(ChainId.INK)
      expect(address).toEqual('0x177778f19e89dd1012bdbe603f144088a95c4b53')
    })
  })

  describe('elysium', () => {
    it('should return the v2 and v3 factory addresses', () => {
      expect(V2_FACTORY_ADDRESSES[ChainId.ELYSIUM]).toEqual('0xBbBcC62853a5fA27b93d6Bab3E6F7ce841E25Df2')
      expect(V3_CORE_FACTORY_ADDRESSES[ChainId.ELYSIUM]).toEqual('0x1707327F626496A7b5b3872e7E4d2879Df7d7a9f')
    })

    it('should return the v2 router, quoter and swap router 02', () => {
      expect(V2_ROUTER_ADDRESSES[ChainId.ELYSIUM]).toEqual('0xE783DE89a7F0408687f051e3E6D0BEb62719EbAd')
      expect(QUOTER_ADDRESSES[ChainId.ELYSIUM]).toEqual('0x204FAca1764B154221e35c0d20aBb3c525710498')
      expect(SWAP_ROUTER_02_ADDRESSES(ChainId.ELYSIUM)).toEqual('0x2d01411773c8C24805306E89A41F7855C3c4Fe65')
    })

    it('should return the multicall, v3 migrator, tick lens and mixed route quoter v2', () => {
      expect(MULTICALL_ADDRESSES[ChainId.ELYSIUM]).toEqual('0x4B2ab38DBF28D31D467aA8993f6c2585981D6804')
      expect(V3_MIGRATOR_ADDRESSES[ChainId.ELYSIUM]).toEqual('0xABfb859E6c3324fE522bFbB19CB41345003ceD65')
      expect(TICK_LENS_ADDRESSES[ChainId.ELYSIUM]).toEqual('0x58ead433EA99708604C4dD7c9b7E80C70976E202')
      expect(CHAIN_TO_ADDRESSES_MAP[ChainId.ELYSIUM].mixedRouteQuoterV2Address).toEqual(
        '0x976183AC3d09840D243A88c0268BADb3B3e3259f'
      )
    })

    it('should return the v4 state view and quoter', () => {
      expect(CHAIN_TO_ADDRESSES_MAP[ChainId.ELYSIUM].v4StateView).toEqual('0x27eD73aE0652fdCf71d6793412A7525f32bE9dfE')
      expect(CHAIN_TO_ADDRESSES_MAP[ChainId.ELYSIUM].v4QuoterAddress).toEqual(
        '0x379F556c5a748BD7Cc9baF0F7A344094Ac1814f5'
      )
    })

    it('should wrap HYPE as WHYPE', () => {
      expect(WETH9[ChainId.ELYSIUM].address).toEqual('0xbA876237B0F021A6c6D852d6c26E107997cC5E81')
      expect(WETH9[ChainId.ELYSIUM].symbol).toEqual('WHYPE')
    })
  })

  describe('japan open chain', () => {
    it('should return the x-swap v2 factory and router', () => {
      expect(V2_FACTORY_ADDRESSES[ChainId.JOC_TESTNET]).toEqual('0x43bFE3948b41B045261E5A697bbfad00d8328130')
      expect(V2_ROUTER_ADDRESSES[ChainId.JOC_TESTNET]).toEqual('0x1b84c21f79430d14B8c83f65a4F79E77fce6804E')
      expect(V2_FACTORY_ADDRESSES[ChainId.JOC_MAINNET]).toEqual('0x936e3Dc5F46a0fE1BdE6dB255e97B88fB675fEC2')
      expect(V2_ROUTER_ADDRESSES[ChainId.JOC_MAINNET]).toEqual('0x08D6AF48277f6C69709959F3f0034b4deD7b29Fd')
    })

    it('should return the x-swap v3 addresses', () => {
      expect(V3_CORE_FACTORY_ADDRESSES[ChainId.JOC_TESTNET]).toEqual('0x5B7be42E224C3d800aa0d1a2422f8a46691d0Eb8')
      expect(QUOTER_ADDRESSES[ChainId.JOC_TESTNET]).toEqual('0x821E3d24071b3305dbaccDA214828C173e01E9aB')
      expect(SWAP_ROUTER_02_ADDRESSES(ChainId.JOC_TESTNET)).toEqual('0x09814928595C957127C44f05B6AE7e27f032d288')
      expect(V3_CORE_FACTORY_ADDRESSES[ChainId.JOC_MAINNET]).toEqual('0x20A49214692A43CF6223b119385af63a21BdF4F7')
      expect(QUOTER_ADDRESSES[ChainId.JOC_MAINNET]).toEqual('0x0F1f1a4e5645851dfcb4609712cdEb7f7036a7Ee')
      expect(SWAP_ROUTER_02_ADDRESSES(ChainId.JOC_MAINNET)).toEqual('0x90B84aE7A3e114027d12a7CD2B8292134b98a2F7')
    })

    it('should return the x-swap v2, v3 and v4 addresses on the sandbox', () => {
      expect(ChainId.JOC_SANDBOX).toEqual(1337)
      expect(V2_FACTORY_ADDRESSES[ChainId.JOC_SANDBOX]).toEqual('0xcb4d9616a02042081906dFbaB3daf8695a1c3245')
      expect(V2_ROUTER_ADDRESSES[ChainId.JOC_SANDBOX]).toEqual('0xa2422BefAdc683a22EED7DbF7007028F0790176E')
      expect(V3_CORE_FACTORY_ADDRESSES[ChainId.JOC_SANDBOX]).toEqual('0xd9512C8b1f1F194C71b2BfDe8ef598Bced4D780f')
      expect(QUOTER_ADDRESSES[ChainId.JOC_SANDBOX]).toEqual('0x27d1C5A1AedE31AcBd0CB2ED64b2876fd1B5F928')
      expect(SWAP_ROUTER_02_ADDRESSES(ChainId.JOC_SANDBOX)).toEqual('0x0a3a860b8a66c35EDc2FB8b1EBdC616fde2c21D8')

      const addresses = CHAIN_TO_ADDRESSES_MAP[ChainId.JOC_SANDBOX]
      expect(addresses.v4PoolManagerAddress).toEqual('0x39ef05622E24E5e9201F03043FbEbE9Cae886229')
      expect(addresses.v4PositionManagerAddress).toEqual('0xADcd34Ae3a2e3282524e734e38510084bB14B902')
      expect(addresses.v4StateView).toEqual('0x4B6B493AaC291384A9b4886E212e717c1c8c6899')
      expect(addresses.v4QuoterAddress).toEqual('0x4F765e452E44761A0e19264707E1ed32564F49Bb')
    })

    it('should have no v4 addresses until v4 is deployed on JOC testnet / mainnet', () => {
      for (const chainId of [ChainId.JOC_TESTNET, ChainId.JOC_MAINNET]) {
        expect(CHAIN_TO_ADDRESSES_MAP[chainId].v4PoolManagerAddress).toBeUndefined()
        expect(CHAIN_TO_ADDRESSES_MAP[chainId].v4PositionManagerAddress).toBeUndefined()
        expect(CHAIN_TO_ADDRESSES_MAP[chainId].v4StateView).toBeUndefined()
        expect(CHAIN_TO_ADDRESSES_MAP[chainId].v4QuoterAddress).toBeUndefined()
      }
    })

    it('should wrap JOCT as WJOCT and JOC as WJOC', () => {
      expect(WETH9[ChainId.JOC_TESTNET].address).toEqual('0x8B85219c0767Ce4FA5ae5944d71aB4a3De27090d')
      expect(WETH9[ChainId.JOC_TESTNET].symbol).toEqual('WJOCT')
      expect(WETH9[ChainId.JOC_MAINNET].address).toEqual('0x03527b82f384184097295fc60be0B59B8FE06E00')
      expect(WETH9[ChainId.JOC_MAINNET].symbol).toEqual('WJOC')
      expect(WETH9[ChainId.JOC_SANDBOX].address).toEqual('0x2d29009657e6e83581aA23d6d4D8D37Fa4c053CD')
      expect(WETH9[ChainId.JOC_SANDBOX].symbol).toEqual('WJOCT')
    })
  })
})
