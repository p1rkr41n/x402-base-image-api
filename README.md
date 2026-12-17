# x402 Image API `v0.1.0` (Base Mainnet USDC)

Generate synchronous, 1-shot AI images with **no API key, no signup, and no monthly subscription** using the [x402 payment protocol](https://www.x402.org/) on **Base Mainnet (`eip155:8453`)**.

**Live Base URL:** `https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev`  
**Prompt & Image Samples:** [`SAMPLES.md`](./SAMPLES.md)  
**Agent Skill / Discovery:** [`GET /SKILL.md`](https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/SKILL.md) · [`GET /llms.txt`](https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/llms.txt) · [`GET /.well-known/x402`](https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev/.well-known/x402)

---

## Endpoints & Pricing

| Method & Path | Price (Base USDC) | Model | Output & Latency | Market Comparison |
| :--- | :--- | :--- | :--- | :--- |
| `POST /v1/images/gpt-image-2.5` | **`$0.0456` USDC** | `gpt-image-2.5` | Synchronous JSON (`b64_json` + `data_uri`), ~26s | Lower than `$0.05–$0.30` peers |
| `POST /v1/images/nano-banana` | **`$0.0987` USDC** | `nano-banana` | Synchronous JSON (`b64_json` + `data_uri`), ~28s | ~24–83% cheaper than `$0.13–$0.60` peers |
| `GET /` | Free | — | Service metadata & pricing | — |
| `GET /health` | Free | — | Runtime readiness check | — |
| `GET /SKILL.md` | Free | — | Machine-readable agent instructions | — |
| `GET /llms.txt` | Free | — | Plain-text agent instructions | — |
| `GET /.well-known/x402` | Free | — | x402 discovery manifest (`/.well-known/x402.json`) | — |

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
# Generate with gpt-image-2.5 ($0.0456 USDC)
node example-client.mjs gpt-image-2.5 "A minimalist flat vector icon of a golden rocket, dark navy background" 1024x1024

# Generate with nano-banana ($0.0987 USDC)
node example-client.mjs nano-banana "Studio product photo of matte black wireless earbuds on slate stone" 1024x1024
```

---

## Prompt & Output Samples

See real prompts paired with generated side-by-side outputs (`gpt-image-2.5` vs `nano-banana`) and BaseScan receipts in **[`SAMPLES.md`](./SAMPLES.md)**.

---

## Verified Initial On-Chain Mainnet Settlements (BaseScan)

*(Executed on Base Mainnet prior to the `$0.0456` / `$0.0987` price reduction):*
- **GPT Image 2.5 (initial `$0.15` USDC test):** [`0x38895147402e89c52fa0a9f52de4a71b29995a9986a02406e017a8bdeaeb5e9b`](https://basescan.org/tx/0x38895147402e89c52fa0a9f52de4a71b29995a9986a02406e017a8bdeaeb5e9b)
- **Nano Banana (initial `$0.25` USDC test):** [`0xdca6ef608908402fc942408d72ea2f0e208cc8923b88b572ceb6185fd2f9b555`](https://basescan.org/tx/0xdca6ef608908402fc942408d72ea2f0e208cc8923b88b572ceb6185fd2f9b555)
- **Agentic.Market Index ID:** `x402-image-api-c961ee28dfaba5eda05582e98e3465de-workers-dev`

---

## Roadmap (Next Update)

Planned features for upcoming releases:
- **Style-Based Image Generation:** Curated style presets (`Photorealistic`, `Anime`, `3D`, `Pixel Art`, `Flat Vector`) and reference-image style transfer.
- **Multi-Call Style Consistency:** Consistent character / brand styling and custom style templates for autonomous agent pipelines.

---

## Feedback & Model Requests

Have bug reports, integration feedback, or want to vote on upcoming style presets and new models? Submit a quick note (30 seconds, no sign-in required):
- **Feedback & Feature Voting Form:** https://forms.gle/biJiHNudaLS5zs8g8

