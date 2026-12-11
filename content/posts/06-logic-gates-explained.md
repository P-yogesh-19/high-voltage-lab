---
title: "Logic Gates Explained: AND OR NOT NAND NOR XOR XNOR"
seoTitle: "Logic Gates Explained with Truth Tables | High Voltage Lab"
h1: "Logic Gates Explained: AND, OR, NOT, NAND, NOR, XOR & XNOR"
description: "Master all 7 digital logic gates—AND, OR, NOT, NAND, NOR, XOR, and XNOR—with simple analogies, Boolean expressions, and truth tables."
slug: "logic-gates-explained"
category: "digital-electronics"
tags: ["Logic Gates", "Truth Table", "Digital Electronics", "Boolean Algebra", "IC 7400"]
date: "2026-12-06"
imageAlt: "All 7 digital logic gates AND OR NOT NAND NOR XOR XNOR summary diagram"
whatYouWillLearn:
  - "How binary 0 and 1 voltage levels represent TRUE and FALSE in digital circuits"
  - "Every single logic gate (AND, OR, NOT, NAND, NOR, XOR, XNOR) with truth tables"
  - "Why NAND and NOR are called Universal Gates"
  - "Standard 74xx series IC numbers used in ECE college labs"
summary:
  - "Logic gates are the fundamental building blocks of all digital electronics, taking binary inputs (0/1) to produce a binary output."
  - "AND, OR, and NOT are basic gates; NAND and NOR are Universal Gates; XOR and XNOR are special-purpose gates."
  - "Every combinational and sequential circuit—from adders to CPUs—is built from combinations of these 7 gates."
faqs:
  - question: "Why are NAND and NOR called Universal Gates?"
    answer: "Because you can build any other logic gate (AND, OR, NOT, XOR, XNOR) using only NAND gates or only NOR gates. Chip manufacturers love this because they can mass-produce a single gate type."
  - question: "What is the easiest way to remember XOR vs XNOR?"
    answer: "XOR (Exclusive OR) outputs 1 when the two inputs are DIFFERENT (0,1 or 1,0). XNOR outputs 1 when the two inputs are the SAME (0,0 or 1,1)—making it an equality detector."
  - question: "Which 74xx ICs correspond to basic logic gates?"
    answer: "Common 14-pin TTL lab ICs are: 7408 (Quad AND), 7432 (Quad OR), 7404 (Hex NOT), 7400 (Quad NAND), 7402 (Quad NOR), and 7486 (Quad XOR)."
---

Every smartphone processor, graphics card, and microcontroller on Earth is built from billions of microscopic switches called transistors arranged into **logic gates**. If you understand the 7 basic **logic gates**—**AND, OR, NOT, NAND, NOR, XOR, and XNOR**—you hold the keys to all of Digital Electronics.

In digital circuits, we don't worry about messy intermediate voltages. Instead, **HIGH (5V or 3.3V)** represents binary **`1` (TRUE)**, and **LOW (0V)** represents binary **`0` (FALSE)**. A logic gate simply looks at its inputs and follows a strict rule—summarized in a **Truth Table**—to decide whether its output should be `1` or `0`.

## 1. The Three Basic Gates: AND, OR, NOT

### AND Gate (IC 7408)
An **AND gate** outputs `1` **only when ALL inputs are `1`**.
- **Boolean Expression:** `Y = A · B`
- **Real-Life Analogy:** Two switches wired in **series** with a bulb. Both Switch A *and* Switch B must be ON for the bulb to light up.

| Input A | Input B | Output Y (`A · B`) |
| :---: | :---: | :---: |
| 0 | 0 | **0** |
| 0 | 1 | **0** |
| 1 | 0 | **0** |
| 1 | 1 | **1** |

### OR Gate (IC 7432)
An **OR gate** outputs `1` **when AT LEAST ONE input is `1`**.
- **Boolean Expression:** `Y = A + B`
- **Real-Life Analogy:** Two switches wired in **parallel** with a bulb. Turning ON Switch A *or* Switch B (or both) lights the bulb.

| Input A | Input B | Output Y (`A + B`) |
| :---: | :---: | :---: |
| 0 | 0 | **0** |
| 0 | 1 | **1** |
| 1 | 0 | **1** |
| 1 | 1 | **1** |

### NOT Gate / Inverter (IC 7404)
A **NOT gate** has only one input and **flips (inverts)** it.
- **Boolean Expression:** `Y = A'` (or `Ā`)

| Input A | Output Y (`A'`) |
| :---: | :---: |
| 0 | **1** |
| 1 | **0** |

## 2. The Universal Gates: NAND and NOR

### NAND Gate (IC 7400)
NAND = **NOT + AND**. It behaves like an AND gate followed by an inverter: it outputs `0` **only when all inputs are `1`**.
- **Boolean Expression:** `Y = (A · B)'`

| Input A | Input B | Output Y (`(A · B)'`) |
| :---: | :---: | :---: |
| 0 | 0 | **1** |
| 0 | 1 | **1** |
| 1 | 0 | **1** |
| 1 | 1 | **0** |

### NOR Gate (IC 7402)
NOR = **NOT + OR**. It outputs `1` **only when all inputs are `0`**.
- **Boolean Expression:** `Y = (A + B)'`

| Input A | Input B | Output Y (`(A + B)'`) |
| :---: | :---: | :---: |
| 0 | 0 | **1** |
| 0 | 1 | **0** |
| 1 | 0 | **0** |
| 1 | 1 | **0** |

**Why are NAND and NOR called Universal Gates?** Because using only NAND gates (or only NOR gates), you can construct NOT, AND, OR, XOR, and even entire CPUs!

## 3. Special Gates: XOR and XNOR

### XOR Gate — Exclusive OR (IC 7486)
An **XOR gate** outputs `1` **when the inputs are DIFFERENT**.
- **Boolean Expression:** `Y = A ⊕ B = A'B + AB'`
- **Where It Is Used:** Building [Half Adders and Full Adders](/digital-electronics/half-adder-and-full-adder/)! In binary addition, `1 + 1 = 0` (with carry 1), which is literally what XOR computes for the Sum bit.

| Input A | Input B | Output Y (`A ⊕ B`) |
| :---: | :---: | :---: |
| 0 | 0 | **0** |
| 0 | 1 | **1** |
| 1 | 0 | **1** |
| 1 | 1 | **0** |

### XNOR Gate — Exclusive NOR (IC 74266)
XNOR is the inverse of XOR: it outputs `1` **when the inputs are IDENTICAL** (`0,0` or `1,1`), making it a 1-bit equality comparator.
- **Boolean Expression:** `Y = (A ⊕ B)' = AB + A'B'`

| Input A | Input B | Output Y (`A ⊙ B`) |
| :---: | :---: | :---: |
| 0 | 0 | **1** |
| 0 | 1 | **0** |
| 1 | 0 | **0** |
| 1 | 1 | **1** |

## What to Learn Next

Now that you know how every logic gate works, you can simplify large gate expressions using [K-Maps Step by Step](/digital-electronics/k-map-explained-step-by-step/) or combine gates with memory in [Sequential Circuits](/digital-electronics/sequential-circuits-explained/).

## Building Basic Gates Using Only NAND Gates

Because **NAND** is a Universal Gate (IC 7400), ECE lab exams love asking you to build NOT, AND, and OR using only NAND gates. Here is the simple cheat sheet:

- **NOT from NAND:** Tie both inputs of a NAND gate together (`A` and `A`). Since `(A · A)' = A'`, you get an instant inverter!
- **AND from NAND:** Feed `A` and `B` into a NAND gate to get `(A · B)'`, then pass that output through a NAND-inverter (above) to flip it back to `A · B`. Total needed: **2 NAND gates**.
- **OR from NAND:** Invert `A` with one NAND gate (`A'`), invert `B` with a second NAND gate (`B'`), and feed `A'` and `B'` into a third NAND gate. By De Morgan's Law, `(A' · B')' = A + B`! Total needed: **3 NAND gates**.

Keep a breadboard, a 5V supply, an IC 7400, and a couple of LEDs with `220Ω` resistors handy—testing these three circuits in 10 minutes will lock Boolean algebra into your memory forever.
