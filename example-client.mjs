import fs from 'node:fs';
import path from 'node:path';
import { createPublicClient, http } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { base } from 'viem/chains';
import {
  decodePaymentResponseHeader,
  wrapFetchWithPayment,
  x402Client,
} from '@x402/fetch';
import { ExactEvmScheme } from '@x402/evm/exact/client';
import { toClientEvmSigner } from '@x402/evm';

const BASE_URL =
  'https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev';
const ALLOWED_MODELS = new Set(['gpt-image-2.5', 'nano-banana']);
const ALLOWED_SIZES = new Set(['1024x1024', '1536x1024', '1024x1536']);

function extFromMime(mime) {
  if (mime === 'image/jpeg') return 'jpeg';
  if (mime === 'image/webp') return 'webp';
  return 'png';
}

function printUsageAndExit(message) {
  if (message) {
    console.error(`Error: ${message}\n`);
  }
  console.error('Usage:');
  console.error(
    '  BUYER_PRIVATE_KEY=0x... node example-client.mjs [gpt-image-2.5|nano-banana] "<prompt>" [1024x1024|1536x1024|1024x1536]'
  );
  process.exit(1);
}

async function main() {
  const privateKey = process.env.BUYER_PRIVATE_KEY?.trim();
  if (!privateKey || !/^0x[a-fA-F0-9]{64}$/.test(privateKey)) {
    printUsageAndExit(
      'Missing or invalid BUYER_PRIVATE_KEY environment variable (expected 0x-prefixed 64-hex private key with Base USDC).'
    );
  }

  const model = (process.argv[2] || 'gpt-image-2.5').trim();
  const prompt = (
    process.argv[3] ||
    'A minimalist flat vector icon of a golden rocket, dark navy background'
  ).trim();
  const size = (process.argv[4] || '1024x1024').trim();

  if (!ALLOWED_MODELS.has(model)) {
    printUsageAndExit(
      `Unsupported model "${model}". Choose "gpt-image-2.5" ($0.0456) or "nano-banana" ($0.0987).`
    );
  }
  if (!prompt || prompt.length > 1000) {
    printUsageAndExit('Prompt must be a non-empty string up to 1000 characters.');
  }
  if (!ALLOWED_SIZES.has(size)) {
    printUsageAndExit(
      `Unsupported size "${size}". Choose 1024x1024, 1536x1024, or 1024x1536.`
    );
  }

  const account = privateKeyToAccount(privateKey);
  const publicClient = createPublicClient({
    chain: base,
    transport: http('https://mainnet.base.org'),
  });

  const signer = toClientEvmSigner(account, publicClient);
  const client = new x402Client().register(
    'eip155:8453',
    new ExactEvmScheme(signer)
  );
  const fetchWithPay = wrapFetchWithPayment(fetch, client);

  const endpointUrl = `${BASE_URL}/v1/images/${model}`;
  console.log(`Calling ${endpointUrl} as ${account.address} ...`);

  const start = Date.now();
  const res = await fetchWithPay(endpointUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, size }),
    signal: AbortSignal.timeout(95_000),
  });

  const latencySec = ((Date.now() - start) / 1000).toFixed(2);
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status} (${latencySec}s): ${errText}`);
  }

  const data = await res.json();
  const ext = extFromMime(data.mime_type);
  const outPath = path.resolve(process.cwd(), `output-${model}.${ext}`);
  const buffer = Buffer.from(data.b64_json, 'base64');
  fs.writeFileSync(outPath, buffer);

  console.log(
    `Success in ${latencySec}s | mime=${data.mime_type} | size=${buffer.length} bytes`
  );
  console.log(`Saved image: ${outPath}`);

  const payRespHeader =
    res.headers.get('payment-response') ||
    res.headers.get('x-payment-response');
  if (payRespHeader) {
    try {
      const settleInfo = decodePaymentResponseHeader(payRespHeader);
      if (settleInfo?.transaction) {
        console.log(`BaseScan: https://basescan.org/tx/${settleInfo.transaction}`);
      }
    } catch {
      // Ignore header decode errors after successful response
    }
  }
}

main().catch((err) => {
  console.error(err?.message ?? err);
  process.exit(1);
});
