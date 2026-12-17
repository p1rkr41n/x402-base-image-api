---
name: x402-image-api
description: Generate synchronous 1-shot AI images (gpt-image-2.5 at $0.0456 USDC and nano-banana at $0.0987 USDC) with no API key via x402 USDC on Base Mainnet (eip155:8453).
---

# Image Generation API (x402 / Base USDC)

Generate synchronous 1-shot AI images with **no API key and no signup** via the x402 protocol (USDC on Base `eip155:8453`).

## Base URL
`https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev`

Live discovery endpoints:
- `GET https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/SKILL.md`
- `GET https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/llms.txt`
- `GET https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/.well-known/x402`

## Payment Network Details
- **Protocol:** x402 v2 (`exact` EVM EIP-3009 scheme)
- **Network:** Base Mainnet (`eip155:8453`)
- **Asset:** USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)
- **Buyer Gas:** Sponsored by Coinbase CDP Facilitator (`0 ETH` required for buyer signature)

## Endpoints

### 1. GPT Image 2.5 — `$0.0456 USDC` per image
- **Method & Path:** `POST https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/v1/images/gpt-image-2.5`
- **Content-Type:** `application/json`
- **Input JSON:**
  - `prompt` (string, required, max `1000` chars)
  - `size` (string, optional): `"1024x1024"` (default), `"1536x1024"`, or `"1024x1536"`

### 2. Nano Banana — `$0.0987 USDC` per image
- **Method & Path:** `POST https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/v1/images/nano-banana`
- **Content-Type:** `application/json`
- **Input JSON:**
  - `prompt` (string, required, max `1000` chars)
  - `size` (string, optional): `"1024x1024"` (default), `"1536x1024"`, or `"1024x1536"`

## Example Request
```json
{
  "prompt": "A minimalist flat vector badge of a glowing emerald star, dark navy background",
  "size": "1024x1024"
}
```

## Example Response (`200 OK`)
```json
{
  "model": "gpt-image-2.5",
  "mime_type": "image/png",
  "size": "1024x1024",
  "b64_json": "<base64>",
  "data_uri": "data:image/png;base64,<base64>",
  "created": 1765900000
}
```

## Agent Parsing Rules
1. Unpaid `POST` requests return `HTTP 402` with a `payment-required` header (`x402Version: 2`). Sign with `@x402/fetch` / `ExactEvmScheme` on `eip155:8453` and retry.
2. Read `mime_type` before writing the file extension: `gpt-image-2.5` usually returns `image/png`, while `nano-banana` may return `image/jpeg` (or `image/png` / `image/webp`).
3. Allow at least `90s` client timeout for synchronous image generation (`~20s–30s` typical latency).

## Failure & Refund Safety
- Invalid inputs return `HTTP 400` and are **not settled**.
- Upstream capacity/generation failures or timeouts return `HTTP 503` and are **not settled**.
