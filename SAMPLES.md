# Prompt & Output Samples (`v0.1.0`)

Real, unedited images generated directly through **x402 Image API (`v0.1.0`)** on **Base Mainnet (`eip155:8453`)**.

- **Base URL:** `https://x402-image-api.c961ee28dfaba5eda05582e98e3465de.workers.dev`
- **Pricing:** `POST /v1/images/gpt-image-2.5` (`$0.0456` USDC) · `POST /v1/images/nano-banana` (`$0.0987` USDC)

---

## Sample 1 — Glowing Emerald Star Badge (`1024x1024`)

### Request JSON
```json
{
  "prompt": "A minimalist flat vector badge of a glowing emerald star, dark navy background",
  "size": "1024x1024"
}
```

### Side-by-Side Outputs (Settled On-Chain via x402)

| `gpt-image-2.5` (`$0.0456` USDC) | `nano-banana` (`$0.0987` USDC) |
| :---: | :---: |
| ![GPT Image 2.5 — Emerald Star](./samples/gpt-image-2.5-emerald-star.png) | ![Nano Banana — Emerald Star](./samples/nano-banana-emerald-star.jpeg) |
| `image/png` · `1,085,629` bytes · `25.85s` · [BaseScan tx](https://basescan.org/tx/0x38895147402e89c52fa0a9f52de4a71b29995a9986a02406e017a8bdeaeb5e9b) | `image/jpeg` · `92,470` bytes · `28.43s` · [BaseScan tx](https://basescan.org/tx/0xdca6ef608908402fc942408d72ea2f0e208cc8923b88b572ceb6185fd2f9b555) |

---

## Sample 2 — Golden Rocket Icon (`1024x1024`)

### Request JSON
```json
{
  "prompt": "A minimalist flat vector icon of a golden rocket launching into space, clean dark navy background",
  "size": "1024x1024"
}
```

### Side-by-Side Outputs

| `gpt-image-2.5` (`$0.0456` USDC) | `nano-banana` (`$0.0987` USDC) |
| :---: | :---: |
| ![GPT Image 2.5 — Golden Rocket](./samples/gpt-image-2.5-golden-rocket.png) | ![Nano Banana — Golden Rocket](./samples/nano-banana-golden-rocket.jpeg) |
| `image/png` · `765,494` bytes · `18.20s` | `image/jpeg` · `77,549` bytes · `21.45s` |

---

## Reproduce with `example-client.mjs`

```bash
export BUYER_PRIVATE_KEY="0xYOUR_BUYER_WALLET_PRIVATE_KEY"

node example-client.mjs gpt-image-2.5 "A minimalist flat vector badge of a glowing emerald star, dark navy background" 1024x1024
node example-client.mjs nano-banana "A minimalist flat vector badge of a glowing emerald star, dark navy background" 1024x1024
```

Want style presets or reference-image style transfer in the next release? Vote here (30s): https://forms.gle/biJiHNudaLS5zs8g8
