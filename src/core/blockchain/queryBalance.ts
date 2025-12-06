import { rpcClient } from './rpcClient.js';

export async function queryBalance(address: string): Promise<number> {
  try {
    const balance = await rpcClient.call('eth_getBalance', [address, 'latest']);
    return parseInt(balance, 16);
  } catch (error) {
    console.error('Failed to query balance:', error);
    return 0;
  }
}
