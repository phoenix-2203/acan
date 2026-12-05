# @phoenix2203/acan-core

Spending authority for AI agents on Stellar: the core library behind
[ACAN](https://github.com/phoenix-2203/acan).

An agent gets a key that lives inside the user's OpenZeppelin smart account as a
policy-checked rule (limit, expiry, merchant allowlist), approved with the user's
passkey. This package signs x402 payments with that key and verifies them on the
merchant side.

> **Status: experimental, Stellar testnet only.** The API may change between 0.x
> releases. See the main repo's "Path to production" section before using real funds.

## Install

```sh
npm install @phoenix2203/acan-core
```

Requires Node 22+ and ESM.

## What's inside

| Export | What it does |
|---|---|
| `SmartAccountAgentSigner` | Signs Soroban auth entries for a smart-account rule with the agent's key |
| `SmartAccountExactStellarScheme` | Drop-in x402 client for the `exact` Stellar scheme, paying from a smart account (C-address) |
| `SmartAccountAwareFacilitator` | x402 facilitator that accepts smart-account payers and their policy-contract events |
| `smartAccountTransfer` | A direct, policy-checked transfer from the smart account |
| `acan-tab` scheme (`tab/*`) | Per-request signed vouchers, settled later in one transaction |
| Provenance (`provenance/*`) | Labeled plans, signed requests, the no-AI co-signer, sub-mandates, explainable receipts |
| `checkReceiptOffline`, `checkPaymentOnChain` | Verify an agent's signed receipt offline and against the chain |

A browser-safe subset (no `node:fs`, no x402 server code) is at `@phoenix2203/acan-core/browser`.

Full docs, a live demo and runnable examples are in the
[main repository](https://github.com/phoenix-2203/acan).

## License

MIT
