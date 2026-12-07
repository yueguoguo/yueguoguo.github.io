---
period: "2015"
categories: ["research"]
image: "../../assets/work/mempuf-dual-mode.png"
imageAlt: "Conceptual diagram of a dual-mode STT-MRAM array, showing how data storage and PUF key generation use different read references, alongside simulated circuit-design trade-offs."
summary: "For my PhD, I studied how to design nonvolatile memory cells and read circuits so the same array could store data and generate device-specific keys as a physical unclonable function (PUF)."
---

I explored how memory-cell sizing and the read circuit affect both modes.
In storage mode, the circuit distinguishes the cell’s two stored states.
In PUF mode, it uses small variations between cells to produce repeatable
response bits for key generation while preserving the stored data.
Circuit simulations helped quantify the trade-offs between storage
reliability, PUF response stability, and array area.

I co-authored [*Optimizing Emerging Nonvolatile Memories for Dual-Mode Applications: Data Storage and Key Generator*](https://ieeexplore.ieee.org/abstract/document/7097003), published in IEEE TCAD in 2015.
