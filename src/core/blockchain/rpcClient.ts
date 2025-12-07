import axios from 'axios';
import { config } from '../../config/env.js';
import { Logger } from '../../utils/logger.js';

export class RPCClient {
  private url: string;

  constructor(url?: string) {
    this.url = url || config.rpcUrl;
  }

  async call(method: string, params: any[] = []): Promise<any> {
    try {
      const response = await axios.post(this.url, {
        jsonrpc: '2.0',
        id: Date.now(),
        method,
        params,
      });

      return response.data.result;
    } catch (error) {
      Logger.error(`RPC call failed: ${method}`, error);
      throw error;
    }
  }
}

export const rpcClient = new RPCClient();
