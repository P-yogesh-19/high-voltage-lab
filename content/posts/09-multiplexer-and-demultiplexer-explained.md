---
title: "Multiplexer and Demultiplexer Explained (MUX & DEMUX)"
seoTitle: "Multiplexer & Demultiplexer Explained | High Voltage Lab"
h1: "Multiplexer (MUX) and Demultiplexer (DEMUX) Explained Simply"
description: "Learn what a Multiplexer (MUX) and Demultiplexer (DEMUX) are, the 2^n = N select line formula, truth tables for 4:1 MUX and 1:4 DEMUX, and uses."
slug: "multiplexer-and-demultiplexer-explained"
category: "digital-electronics"
tags: ["Multiplexer", "Demultiplexer", "MUX", "DEMUX", "Digital Electronics"]
date: "2026-12-09"
imageAlt: "4 to 1 Multiplexer MUX and 1 to 4 Demultiplexer DEMUX block diagram"
whatYouWillLearn:
  - "What MUX (Many-to-One) and DEMUX (One-to-Many) do in real digital systems"
  - "The golden select-line formula: 2^n = N data lines"
  - "Complete truth tables and Boolean equations for a 4:1 MUX and 1:4 DEMUX"
  - "How MUX/DEMUX save wires in communication and implement Boolean functions"
summary:
  - "A Multiplexer (MUX) is a data selector with N inputs, n select lines (2^n = N), and 1 output."
  - "A Demultiplexer (DEMUX) is a data distributor with 1 input, n select lines, and N outputs."
  - "Together, MUX and DEMUX let multiple signals share a single communication wire."
faqs:
  - question: "What is the main difference between a MUX and a DEMUX?"
    answer: "A Multiplexer (MUX) takes many inputs and routes one selected input to a single output (Many-to-One). A Demultiplexer (DEMUX) takes a single input and routes it to one of many outputs (One-to-Many)."
  - question: "How many select lines does an 8:1 Multiplexer need?"
    answer: "Since 2^n = 8, n = 3. An 8:1 MUX requires 3 select lines (S2, S1, S0)."
  - question: "Can a Multiplexer be used to implement any Boolean function?"
    answer: "Yes! An N:1 MUX can implement any Boolean truth table with n select variables (or even n+1 variables) without needing extra logic gates or K-Map simplification."
---

Imagine four people in different rooms who all need to talk over a single telephone line—one at a time. At the sending end, you need a switch that picks which person gets the wire. At the receiving end, you need another switch that routes the voice to the right listener. In digital electronics, those two switches are called a **Multiplexer (MUX)** and a **Demultiplexer (DEMUX)**.

## What Is a Multiplexer (MUX)?

A **Multiplexer** (shortened to **MUX**) is a combinational circuit often called a **Data Selector**. It has:
- **`N` Data Inputs** (`I0, I1, ..., I(N-1)`)
- **`n` Select Lines** (`S0, S1, ...`)
- **1 Output (`Y`)**

The golden rule connecting inputs and select lines is:

**`N = 2^n`**

- `2:1 MUX` &rarr; `1` select line (`2^1 = 2`)
- `4:1 MUX` &rarr; `2` select lines (`2^2 = 4`)
- `8:1 MUX` &rarr; `3` select lines (`2^3 = 8`)
- `16:1 MUX` &rarr; `4` select lines (`2^4 = 16`)

### 4:1 Multiplexer Truth Table & Equation

In a **4:1 MUX**, two select lines (`S1, S0`) choose which of the four inputs (`I0, I1, I2, I3`) passes through to output `Y`:

| `S1` | `S0` | Selected Output `Y` |
| :---: | :---: | :---: |
| 0 | 0 | **`I0`** |
| 0 | 1 | **`I1`** |
| 1 | 0 | **`I2`** |
| 1 | 1 | **`I3`** |

**Boolean Expression:**
`Y = S1'·S0'·I0 + S1'·S0·I1 + S1·S0'·I2 + S1·S0·I3`

Notice how clean that is using [Logic Gates](/digital-electronics/logic-gates-explained/): four 3-input AND gates feeding into one 4-input OR gate!

## What Is a Demultiplexer (DEMUX)?

A **Demultiplexer (DEMUX)** does the exact opposite—it is a **Data Distributor**. It takes:
- **1 Data Input (`D`)**
- **`n` Select Lines**
- **`N = 2^n` Outputs** (`Y0, Y1, ..., Y(N-1)`)

Whatever binary value (`0` or `1`) is present on `D` gets forwarded **only** to the output channel selected by `S1, S0`; all other outputs stay `0`.

### 1:4 Demultiplexer Truth Table

| `S1` | `S0` | `Y0` | `Y1` | `Y2` | `Y3` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | **`D`** | 0 | 0 | 0 |
| 0 | 1 | 0 | **`D`** | 0 | 0 |
| 1 | 0 | 0 | 0 | **`D`** | 0 |
| 1 | 1 | 0 | 0 | 0 | **`D`** |

## MUX vs DEMUX Quick Comparison

| Feature | Multiplexer (MUX) | Demultiplexer (DEMUX) |
| :--- | :--- | :--- |
| **Nickname** | Data Selector | Data Distributor |
| **Signal Flow** | Many-to-One (`N -> 1`) | One-to-Many (`1 -> N`) |
| **Inputs** | `N` data inputs + `n` select lines | `1` data input + `n` select lines |
| **Outputs** | `1` output | `N` outputs |
| **Common IC** | 74151 (8:1 MUX), CD4051 | 74138 (3:8 Decoder/DEMUX), 74155 |

## Real-World Uses of MUX and DEMUX

1. **Pin Expansion on Arduino & ESP32:** Running out of analog pins on an [ESP32](/arduino/what-is-esp32/) or [Arduino](/arduino/what-is-arduino-beginners-guide/)? A 16-channel analog MUX like the **CD74HC4067** lets you read 16 sensors using just 1 analog pin and 4 digital select pins!
2. **Time-Division Multiplexing (TDM):** Telecom networks send thousands of phone calls over a single fiber-optic cable by rapidly cycling the select lines in sync with a [clock pulse](/digital-electronics/what-is-a-clock-pulse/).
3. **Implementing Logic Functions Without K-Maps:** You can wire `0`s and `1`s from a truth table directly to the inputs of an 8:1 MUX to build any 3-variable (or 4-variable) Boolean function on a single chip.

## How to Implement a Boolean Function Using a 4:1 MUX (Exam Trick!)

Suppose an exam gives you `F(A, B, C) = Σm(1, 3, 5, 6)` and asks you to implement it using a **4:1 MUX**. Here is the fast 3-step method:

1. **Connect `A` and `B` to the Select Lines (`S1 = A, S0 = B`).** Now each of the 4 MUX inputs (`I0, I1, I2, I3`) corresponds to one combination of `AB`, while `C` decides the value inside each pair:
   - `I0` (`AB = 00`): covers `m0 (C'=1)` and `m1 (C=1)`. Since only `m1` is in `F`, **`I0 = C`**.
   - `I1` (`AB = 01`): covers `m2` and `m3`. Only `m3` is in `F`, so **`I1 = C`**.
   - `I2` (`AB = 10`): covers `m4` and `m5`. Only `m5` is in `F`, so **`I2 = C`**.
   - `I3` (`AB = 11`): covers `m6` and `m7`. Only `m6` (`C=0`) is in `F`, so **`I3 = C'`**.
2. **Wire `C` to `I0, I1, I2` and `C'` (via one NOT gate) to `I3`.**
3. **Done!** You just implemented a 3-variable truth table using a single 4:1 MUX and one inverter—no [K-Map](/digital-electronics/k-map-explained-step-by-step/) needed.

## What About Enable (Strobe) Pins?

Real MUX and DEMUX chips like the **74151** or **74138** include an active-LOW **Enable (`E'` or `G'`)** pin. When `E' = 0`, the chip works normally; when `E' = 1`, all outputs turn off. By feeding an extra address bit into the Enable pin, you can easily cascade two `4:1` MUX chips together to build an `8:1` MUX!
