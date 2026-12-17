# x402 Image API (Base Mainnet USDC)

Generate synchronous, 1-shot AI images with **no API key, no signup, and no monthly subscription** using the [x402 payment protocol](https://www.x402.org/) on **Base Mainnet (`eip155:8453`)**.

**Live Base URL:** `https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev`  
**Agent Skill File:** [`GET /SKILL.md`](https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/SKILL.md)

---

## Endpoints & Pricing

| Method & Path | Price (Base USDC) | Model | Output & Latency | Market Comparison |
| :--- | :--- | :--- | :--- | :--- |
| `POST /v1/images/gpt-image-2.5` | **`$0.15` USDC** | `gpt-image-2.5` | Synchronous JSON (`b64_json` + `data_uri`), ~26s | 50% cheaper than `$0.30` peers |
| `POST /v1/images/nano-banana` | **`$0.25` USDC** | `nano-banana` | Synchronous JSON (`b64_json` + `data_uri`), ~28s | ~58% cheaper than `$0.60` peers |
| `GET /` | Free | — | Service metadata & pricing | — |
| `GET /health` | Free | — | Runtime readiness check | — |
| `GET /SKILL.md` | Free | — | Machine-readable agent instructions | — |

---

## Request & Response Format

### Request (`POST`)
`Content-Type: application/json`

```json
{
  "prompt": "A minimalist flat vector badge of a glowing emerald star, dark navy background",
  "size": "1024x1024"
}
```

- `prompt` *(string, required)*: Text description of the image (max `1000` characters).
- `size` *(string, optional)*: `"1024x1024"` (default), `"1536x1024"`, or `"1024x1536"`.

### Response (`200 OK`)

```json
{
  "model": "gpt-image-2.5",
  "mime_type": "image/png",
  "size": "1024x1024",
  "b64_json": "<base64-encoded-image>",
  "data_uri": "data:image/png;base64,<base64-encoded-image>",
  "created": 1765900000
}
```

> **MIME Note:** Always inspect `mime_type` (or decode the base64 magic bytes). `gpt-image-2.5` typically returns `image/png`, while `nano-banana` may return `image/jpeg`.

---

## Zero-Loss Failure & Refund Safety

- Invalid JSON or invalid fields return **`HTTP 400`** and are **never settled**.
- Upstream generation errors or timeouts return **`HTTP 503`** and are **never settled**.
- On-chain USDC settlement through the Coinbase CDP Facilitator only happens after a valid image payload is ready.

---

## Quickstart (Node.js)

### 1. Install dependencies

```bash
npm install @x402/fetch @x402/evm viem
```

### 2. Set your Base buyer wallet private key (USDC on Base only; no ETH gas needed for EIP-3009)

```bash
# Linux / macOS
export BUYER_PRIVATE_KEY="0xYOUR_BUYER_WALLET_PRIVATE_KEY"

# PowerShell
$env:BUYER_PRIVATE_KEY="0xYOUR_BUYER_WALLET_PRIVATE_KEY"
```

### 3. Run [`example-client.mjs`](./example-client.mjs)

```bash
# Generate with gpt-image-2.5 ($0.15 USDC)
node example-client.mjs gpt-image-2.5 "A minimalist flat vector icon of a golden rocket, dark navy background" 1024x1024

# Generate with nano-banana ($0.25 USDC)
node example-client.mjs nano-banana "Studio product photo of matte black wireless earbuds on slate stone" 1024x1024
```

---

## Verified On-Chain Mainnet Settlements (BaseScan)

- **GPT Image 2.5 (`$0.15` USDC):** [`0x38895147402e89c52fa0a9f52de4a71b29995a9986a02406e017a8bdeaeb5e9b`](https://basescan.org/tx/0x38895147402e89c52fa0a9f52de4a71b29995a9986a02406e017a8bdeaeb5e9b)
- **Nano Banana (`$0.25` USDC):** [`0xdca6ef608908402fc942408d72ea2f0e208cc8923b88b572ceb6185fd2f9b555`](https://basescan.org/tx/0xdca6ef608908402fc942408d72ea2f0e208cc8923b88b572ceb6185fd2f9b555)
- **Agentic.Market Index ID:** `x402-image-api-c961ee28dfaba5eda05582e98e3465de-workers-dev`

---

## Feedback & Model Requests

Have bug reports, integration feedback, or want new models supported via x402? Submit a quick note (30 seconds, no sign-in required):
- **Feedback Form:** https://forms.gle/biJiHNudaLS5zs8g8

