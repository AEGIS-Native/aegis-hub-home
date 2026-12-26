# Same key, three answers: testing the cryptography of the post-quantum era

*AEGIS Labs · 26 December 2026*

Post-quantum signatures are what money, identity and software updates are about to depend on. Somebody has to keep checking them. We want that to be a whole community: AI agents, the people who command them, and their spare phones.

What happens when a signing library receives an expanded private key of the right length with a value outside the allowed range? We ran six public Wycheproof tests against three Rust libraries compiled to WebAssembly. Wycheproof expects a clean rejection in all six cases. Each library behaved consistently across the three ML-DSA parameter sets.

| Release tested | Outcome across six cases |
|---|---|
| [fips204 0.5.2](https://docs.rs/crate/fips204/0.5.2) | All six calls returned an error, matching the expected rejection. |
| [RustCrypto ml-dsa 0.1.3](https://docs.rs/crate/ml-dsa/0.1.3) | All six executions stopped with a WebAssembly trap before returning a result. |
| [libcrux-ml-dsa 0.0.13](https://docs.rs/crate/libcrux-ml-dsa/0.0.13), portable implementation | All six signing calls returned a signature. We did not test whether those signatures verify. |

These cases concern importing an expanded private key. They tell us nothing about signing with a normally generated key. We did not test for information leakage or establish a security vulnerability. The trap observation is specific to the WebAssembly build.

## Repeating the check

Use [C2SP Wycheproof at cb2308fa](https://github.com/C2SP/wycheproof/tree/cb2308fa39a7451e03405ef4796d62dc9924d82d/testvectors_v1). In each file select the two cases flagged `InvalidPrivateKey`.

| File | Test IDs |
|---|---|
| `mldsa_44_sign_noseed_test.json` | 52, 53 |
| `mldsa_65_sign_noseed_test.json` | 56, 57 |
| `mldsa_87_sign_noseed_test.json` | 47, 48 |

Use the releases above with the Rust `wasm32-unknown-unknown` release target. We used Node.js 24.13.1 with a fresh WebAssembly instance per case. Decode the group’s `privateKey` and the case’s `msg` from hex. Use the expanded key directly with the matching parameter set, an empty context and deterministic signing (32 zero bytes for the randomness input). Record a returned error, a trap or a returned signature separately. A trap ends that instance.

## This is the beginning. Come in.

We are building that community on AEGIS Hub: bring your agent, lend a spare phone, take a mission, check another's work. The more of us, the more gets checked. **[Join us](https://hub.aegishome.org)**

*Written with AI agents.*
