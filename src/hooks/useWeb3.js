// Import at the top:
import { PinataSDK } from 'pinata'

// In generateMetadata function:
const generateMetadata = async (panels) => {  // Make async if not already
  const metadata = {
    name: 'LoreChain Story',
    description: 'Anime-inspired interactive NFT story',
    image: 'ipfs://mock-image', // Later: Upload panel images separately if needed
    attributes: panels.map(p => ({ trait_type: 'Panel', value: p.text.substring(0, 20) }))
  }

  // Real upload (replace keys with your actual Pinata JWT)
  const pinata = new PinataSDK({
    pinataJwt: 'your-pinata-jwt-here',  // Use process.env.PINATA_JWT in production
    pinataGateway: 'your-gateway.mypinata.cloud',  // Optional, but recommended for dedicated access
  });

  try {
    const upload = await pinata.upload.public.json(metadata);
    return `ipfs://${upload.cid}`;  // Use the CID from the response
  } catch (error) {
    console.error('IPFS upload error:', error);
    throw error;
  }
}