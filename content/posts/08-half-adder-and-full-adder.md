---
title: "Half Adder and Full Adder with Truth Tables"
seoTitle: "Half Adder and Full Adder Truth Tables | High Voltage Lab"
h1: "Half Adder and Full Adder Explained with Truth Tables"
description: "Learn how Half Adder and Full Adder circuits add binary numbers using XOR, AND, and OR gates, complete with truth tables and K-Map equations."
slug: "half-adder-and-full-adder"
category: "digital-electronics"
tags: ["Half Adder", "Full Adder", "Truth Table", "Digital Electronics", "Combinational Circuits"]
date: "2026-12-08"
imageAlt: "Half Adder and Full Adder logic gate circuits and truth table diagram"
whatYouWillLearn:
  - "How binary addition works and why computers need both Sum and Carry bits"
  - "Half Adder circuit, truth table, and Boolean equations (Sum = A ⊕ B, Carry = A·B)"
  - "Why a Half Adder isn't enough for multi-bit numbers and how a Full Adder solves it"
  - "How two Half Adders + one OR gate combine to build a Full Adder"
summary:
  - "A Half Adder adds two 1-bit binary numbers (A and B) using 1 XOR gate (Sum) and 1 AND gate (Carry)."
  - "A Full Adder adds three 1-bit inputs (A, B, and Carry-In Cin) to produce Sum and Carry-Out (Cout)."
  - "Chaining N Full Adders together creates an N-bit Ripple Carry Adder inside every CPU's ALU."
faqs:
  - question: "What is the main limitation of a Half Adder?"
    answer: "A Half Adder has no Carry-In (Cin) input, so it cannot add a carry bit coming from a previous column. Therefore, it can only be used for the least significant bit (rightmost column) of a multi-bit addition."
  - question: "How many Half Adders are needed to make one Full Adder?"
    answer: "You need two Half Adders and one 2-input OR gate to build one Full Adder."
  - question: "Where are Full Adders used in real hardware?"
    answer: "Full Adders form the core of the Arithmetic Logic Unit (ALU) inside CPUs and microcontrollers, handling addition, subtraction (via two's complement), and memory address calculations."
---

Every time a calculator or computer adds two numbers together, it relies on two classic combinational circuits: the **Half Adder** and the **Full Adder**. Understanding these two circuits is a rite of passage for every ECE and BTech student—and once you see how they map directly to [Logic Gates](/digital-electronics/logic-gates-explained/), they are surprisingly easy to remember.

## Binary Addition Quick Refresher

In decimal, `9 + 1 = 10` (write `0`, carry `1`). In binary (`0` and `1`), the exact same rule applies with base 2:
- `0 + 0 = 0` (Sum = `0`, Carry = `0`)
- `0 + 1 = 1` (Sum = `1`, Carry = `0`)
- `1 + 0 = 1` (Sum = `1`, Carry = `0`)
- `1 + 1 = 10₂` (Sum = `0`, Carry = `1`)

Notice that adding two bits produces **two outputs**: a **Sum (`S`)** bit and a **Carry (`C`)** bit!

## 1. The Half Adder

A **Half Adder** is a combinational circuit that adds **two 1-bit binary inputs (`A` and `B`)** and produces two outputs: **Sum (`S`)** and **Carry (`C`)**.

### Half Adder Truth Table

| Input A | Input B | Sum (`S`) | Carry (`C`) |
| :---: | :---: | :---: | :---: |
| 0 | 0 | **0** | **0** |
| 0 | 1 | **1** | **0** |
| 1 | 0 | **1** | **0** |
| 1 | 1 | **0** | **1** |

Look closely at the two output columns:
- **Sum (`S`)** is `1` only when `A` and `B` are different—that is literally an **XOR gate**!
  - `S = A ⊕ B`
- **Carry (`C`)** is `1` only when both `A` and `B` are `1`—that is literally an **AND gate**!
  - `C = A · B`

So a complete Half Adder takes just **1 XOR gate** and **1 AND gate**.

### Why Is It Called a "Half" Adder?
Because it only does *half* the job for multi-bit numbers! When you add two 4-bit numbers like `1011 + 0111`, the second column from the right has to add `1 + 1` **plus the carry coming from the first column**. A Half Adder has no third input for that incoming carry.

## 2. The Full Adder

A **Full Adder** solves this by adding **three 1-bit inputs**: `A`, `B`, and **`Cin` (Carry-In)**, producing **Sum (`S`)** and **`Cout` (Carry-Out)**.

### Full Adder Truth Table

| A | B | `Cin` | Sum (`S`) | `Cout` |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | **0** | **0** |
| 0 | 0 | 1 | **1** | **0** |
| 0 | 1 | 0 | **1** | **0** |
| 0 | 1 | 1 | **0** | **1** |
| 1 | 0 | 0 | **1** | **0** |
| 1 | 0 | 1 | **0** | **1** |
| 1 | 1 | 0 | **0** | **1** |
| 1 | 1 | 1 | **1** | **1** |

### Full Adder Boolean Equations (Derived via K-Map)
If you plot those 8 rows on a 3-variable [K-Map](/digital-electronics/k-map-explained-step-by-step/), you get clean, famous equations:
- **Sum (`S`) = `A ⊕ B ⊕ Cin`** (1 whenever an *odd* number of inputs are `1`)
- **Carry-Out (`Cout`) = `A·B + Cin·(A ⊕ B)`** (or `A·B + B·Cin + A·Cin`)

### Building a Full Adder from Two Half Adders
Notice that `A ⊕ B` appears in both `S` and `Cout`! That means you can build a Full Adder using:
1. **Half Adder 1:** Adds `A` and `B` &rarr; gives `S1 = A ⊕ B` and `C1 = A · B`.
2. **Half Adder 2:** Adds `S1` and `Cin` &rarr; gives final **`Sum = S1 ⊕ Cin`** and `C2 = Cin · (A ⊕ B)`.
3. **One OR Gate:** Combines the two carries &rarr; **`Cout = C1 + C2`**.

## Chaining Full Adders into a 4-Bit Ripple Carry Adder

To add two 4-bit numbers (`A3 A2 A1 A0` + `B3 B2 B1 B0`), connect four Full Adders in a chain:
- Tie the first Full Adder's `Cin` to `0` (or use a Half Adder for bit 0).
- Connect `Cout` of bit 0 to `Cin` of bit 1, `Cout` of bit 1 to `Cin` of bit 2, and so on!

This 4-bit adder is available as a single breadboard chip—the **IC 7483**—and sits at the heart of every microcontroller ALU, including the [Arduino Uno](/arduino/what-is-arduino-beginners-guide/).

## Worked Binary Addition Example Through a 4-Bit Adder

Let's trace `5 + 3` in binary (`0101 + 0011`) through each stage so you can see the carry ripple in action:

1. **Bit 0 (LSB):** `A0 = 1, B0 = 1, Cin = 0` &rarr; `Sum0 = 0`, `Cout0 = 1`.
2. **Bit 1:** `A1 = 0, B1 = 1, Cin = 1` (from Bit 0) &rarr; `Sum1 = 0`, `Cout1 = 1`.
3. **Bit 2:** `A2 = 1, B2 = 0, Cin = 1` (from Bit 1) &rarr; `Sum2 = 0`, `Cout2 = 1`.
4. **Bit 3 (MSB):** `A3 = 0, B3 = 0, Cin = 1` (from Bit 2) &rarr; `Sum3 = 1`, `Cout3 = 0`.

Reading `Sum3 Sum2 Sum1 Sum0` gives **`1000₂` = `8`**, which is `5 + 3`! Because each stage has to wait for the previous stage's `Cout` to "ripple" forward, high-speed CPUs also use **Carry Lookahead Adders (CLA)** to compute all carries in parallel without waiting for the ripple delay.
