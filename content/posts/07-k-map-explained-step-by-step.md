---
title: "K-Map Explained Step by Step (Karnaugh Map)"
seoTitle: "K-Map Explained Step by Step | High Voltage Lab"
h1: "K-Map (Karnaugh Map) Explained Step by Step with Examples"
description: "Learn how to solve 2, 3, and 4-variable K-Maps step by step to simplify Boolean expressions fast for ECE exams and digital design."
slug: "k-map-explained-step-by-step"
category: "digital-electronics"
tags: ["K-Map", "Karnaugh Map", "Boolean Algebra", "Digital Electronics", "SOP"]
date: "2026-12-07"
imageAlt: "Karnaugh Map K-Map grouping rules and Gray code order diagram"
whatYouWillLearn:
  - "Why engineers use Karnaugh Maps instead of long Boolean algebra proofs"
  - "Why K-Map rows and columns use Gray Code (00, 01, 11, 10) instead of binary order"
  - "The 5 golden grouping rules for simplifying SOP expressions"
  - "A complete worked 3-variable K-Map example from truth table to minimal logic"
summary:
  - "A K-Map (Karnaugh Map) is a visual grid for simplifying Boolean expressions into minimal Sum of Products (SOP) or Product of Sums (POS) forms."
  - "Adjacent cells in a K-Map differ by only 1 bit because they are ordered in Gray Code (00, 01, 11, 10)."
  - "Always form the largest possible groups of powers of 2 (1, 2, 4, 8, 16) and remember that K-Maps wrap around edges."
faqs:
  - question: "Why does a K-Map use 00, 01, 11, 10 instead of 00, 01, 10, 11?"
    answer: "That ordering is Gray Code, where each adjacent column or row changes by only one bit. This guarantees that two neighboring 1s cancel out one variable when grouped together."
  - question: "Can I group 3 or 6 ones together in a K-Map?"
    answer: "No! Group sizes MUST be a power of 2: 1, 2, 4, 8, or 16 cells in a rectangle or square. You can never make a diagonal group or a group of 3."
  - question: "What are Don't Care (X) conditions in a K-Map?"
    answer: "A Don't Care (X) is an input combination that never occurs in practice. You can treat X as a 1 if it helps you make a larger group, or treat it as 0 if it doesn't help."
---

Suppose you design a digital circuit from a truth table and end up with a giant Boolean expression containing 6 or 7 terms. Building that directly with [Logic Gates](/digital-electronics/logic-gates-explained/) wastes chips, board space, and power. You *could* simplify it using Boolean algebra laws, but one sign mistake ruins the whole answer.

Enter the **K-Map (Karnaugh Map)**—a brilliant visual grid invented by Maurice Karnaugh in 1953 that turns messy Boolean simplification into a simple pattern-matching puzzle.

## How a K-Map Works (And Why Gray Code Matters)

A K-Map rearranges a truth table into a 2D grid where each cell represents one minterm (one row of the truth table). The secret sauce is **Gray Code ordering**:

`00 -> 01 -> 11 -> 10`

Notice that between `01` and `11`, only the first bit changes. Between `11` and `10`, only the second bit changes. Even wrapping from `10` back to `00`, only one bit changes! Because any two adjacent cells differ by **exactly one variable**, grouping them together automatically eliminates that changing variable.

## K-Map Grid Sizes

- **2-Variable K-Map (`A, B`):** `2 × 2` = 4 cells (`m0` to `m3`)
- **3-Variable K-Map (`A, BC`):** `2 × 4` = 8 cells (`m0` to `m7`)
- **4-Variable K-Map (`AB, CD`):** `4 × 4` = 16 cells (`m0` to `m15`)

## The 5 Golden Rules of K-Map Grouping (SOP)

When simplifying a **Sum of Products (SOP)** expression (where we group `1`s):

1. **Group only powers of 2:** Valid group sizes are `1, 2, 4, 8, 16`. Never group 3, 5, or 6 cells.
2. **Make groups as LARGE as possible:** An octet (8) eliminates 3 variables; a quad (4) eliminates 2 variables; a pair (2) eliminates 1 variable.
3. **Use the FEWEST groups possible:** Stop as soon as every `1` on the map is covered at least once.
4. **Overlapping is allowed (and encouraged):** You can reuse a `1` if it helps another `1` form a bigger group.
5. **Wrap-around works:** The left edge touches the right edge, and the top edge touches the bottom edge (like a cylinder or donut!).

## Worked Example: 3-Variable K-Map Step by Step

Let's simplify: **`F(A, B, C) = Σm(0, 2, 4, 5, 6)`**

### Step 1: Draw the 3-Variable Grid
Put `A` on the rows (`0`, `1`) and `BC` on the columns in Gray Code (`00, 01, 11, 10`).

| `A \ BC` | `00` | `01` | `11` | `10` |
| :---: | :---: | :---: | :---: | :---: |
| **`0`** | `1` (`m0`) | `0` (`m1`) | `0` (`m3`) | `1` (`m2`) |
| **`1`** | `1` (`m4`) | `1` (`m5`) | `0` (`m7`) | `1` (`m6`) |

### Step 2: Form the Largest Groups
Look closely at the edges:
- **Group 1 (Quad of 4 via wrap-around):** Column `00` (`m0, m4`) wraps around to touch Column `10` (`m2, m6`)! Together they form a **4-cell quad**: `{m0, m2, m4, m6}`.
  - Inside this quad, `A` changes (`0` and `1`) &rarr; `A` cancels out.
  - `B` changes (`0` in `00`, `1` in `10`) &rarr; `B` cancels out.
  - `C` stays `0` across all four cells &rarr; gives **`C'`**.
- **Group 2 (Pair of 2):** `m5` (`101`) is still uncovered. Pair it with `m4` (`100`)!
  - Inside `{m4, m5}`, `A` stays `1`, `B` stays `0`, and `C` changes (`0` to `1`) &rarr; gives **`A · B'`**.

### Step 3: Write the Final Minimal Expression
Combine both terms with OR (`+`):

**`F(A, B, C) = C' + A·B'`**

Instead of 5 three-input AND gates and a 5-input OR gate, you now need only **one NOT gate, one AND gate, and one OR gate**!

## Next Steps in Digital Logic

Try applying K-Maps to derive the Sum and Carry equations for [Half Adders and Full Adders](/digital-electronics/half-adder-and-full-adder/), or see how selection lines work in [Multiplexers and Demultiplexers](/digital-electronics/multiplexer-and-demultiplexer-explained/).

## Common K-Map Mistakes Students Make in Exams

Even when you understand the grouping rules, three small slip-ups cost students easy marks in Digital Electronics exams:

1. **Forgetting the Gray Code Column Order:** Always label columns `00, 01, 11, 10`—never `00, 01, 10, 11`! If you swap the last two columns, `m2` and `m3` end up in the wrong boxes and your entire simplified expression becomes wrong.
2. **Missing Corner Wrap-Around Quads in 4-Variable K-Maps:** In a 4×4 K-Map, the four extreme corners (`m0, m2, m8, m10`) are all adjacent to each other and form a valid **4-cell quad**! Always check the four corners before settling for smaller pairs.
3. **Adding Redundant Groups:** Suppose you create a group whose `1`s are already completely covered by other essential groups. That extra group doesn't change the truth table, but it adds unnecessary logic gates—meaning your answer is no longer minimal.

## SOP vs POS in K-Maps

Everything we did above is **Sum of Products (SOP)**, where you group `1`s and write AND terms joined by `+`. If an exam asks for **Product of Sums (POS)** instead, simply group the **`0`s** on the exact same K-Map! Whenever a variable stays `0` inside a group of zeros, write it uncomplemented (`A`); whenever it stays `1`, write it complemented (`A'`), and join the sum terms with multiplication (`·`).
