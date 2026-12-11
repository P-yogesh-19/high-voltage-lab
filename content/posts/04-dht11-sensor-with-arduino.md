---
title: "DHT11 Sensor with Arduino: Concept + Code"
seoTitle: "DHT11 Sensor with Arduino: Code & Wiring | High Voltage Lab"
h1: "DHT11 Sensor with Arduino: Working, Wiring & Complete Code"
description: "Learn how the DHT11 temperature and humidity sensor works, how to wire it to an Arduino Uno, and copy tested code for your project."
slug: "dht11-sensor-with-arduino"
category: "sensors"
tags: ["DHT11", "Arduino", "Temperature Sensor", "Humidity Sensor", "IoT"]
date: "2026-12-04"
youtubeId: "xjkABvq1xkY"
youtubeUrl: "https://www.youtube.com/shorts/xjkABvq1xkY"
imageAlt: "DHT11 temperature and humidity sensor wired to Arduino diagram"
whatYouWillLearn:
  - "How the DHT11 sensor measures both temperature and relative humidity inside one tiny blue module"
  - "Exact 3-pin and 4-pin DHT11 pinouts and breadboard wiring with Arduino Uno"
  - "Why a 10k ohm pull-up resistor is needed on bare DHT11 sensors"
  - "Complete, copy-paste Arduino code with Serial Monitor output and troubleshooting tips"
summary:
  - "DHT11 is a low-cost digital sensor that measures temperature (0–50°C) and humidity (20–80% RH) over a single data wire."
  - "Inside the blue housing are an NTC thermistor, a capacitive humidity element, and an 8-bit microcontroller."
  - "Wait at least 2 seconds between readings, because the DHT11 sampling rate is 0.5 Hz."
faqs:
  - question: "What is the difference between a 3-pin and 4-pin DHT11?"
    answer: "A 3-pin DHT11 comes mounted on a small PCB breakout board that already includes the 10k ohm pull-up resistor and decoupling capacitor. A bare 4-pin DHT11 has an extra NC (Not Connected) pin and requires you to add an external 10k ohm pull-up resistor between DATA and VCC."
  - question: "Why does my DHT11 print 'Failed to read from DHT sensor'?"
    answer: "The three most common causes are: loose breadboard jumper wires, forgetting the 10k pull-up resistor on a 4-pin sensor, or polling the sensor faster than once every 2 seconds."
  - question: "Can I use DHT11 with ESP32 instead of Arduino?"
    answer: "Yes! The DHT11 works at 3.3V to 5V, so you can connect its VCC pin to 3.3V on an ESP32 and use the exact same DHT library."
---

Building a room weather monitor, smart greenhouse, or fan controller is one of the most rewarding beginner projects you can make. At the heart of thousands of student projects sits the iconic blue **DHT11 sensor**. It is cheap, reliable for indoor projects, and measures both **temperature** and **humidity** using just a single digital pin on your [Arduino](/arduino/what-is-arduino-beginners-guide/).

In this guide, you will learn how the DHT11 actually works inside, how to wire both 3-pin and 4-pin versions safely, and how to run clean Arduino code in under five minutes.

## How Does the DHT11 Sensor Work Inside?

Even though it looks simple from the outside, the DHT11 is actually a mini smart sensor with three internal parts:

1. **Capacitive Humidity Sensing Component:** Two electrodes sandwich a moisture-holding substrate. As air humidity rises, the substrate absorbs water vapor, changing its capacitance.
2. **NTC Thermistor (Negative Temperature Coefficient):** A special resistor whose resistance drops smoothly as temperature rises, allowing accurate temperature measurement.
3. **Built-in 8-bit Microcontroller:** Instead of forcing your Arduino to do messy analog math, a tiny chip inside the DHT11 measures the thermistor and humidity element, applies factory calibration stored in memory, and sends out a clean **40-bit digital packet** over one wire!

### DHT11 Key Specifications

| Parameter | Specification |
| :--- | :--- |
| **Operating Voltage** | 3.3V to 5.5V DC |
| **Temperature Range** | 0°C to 50°C (±2°C accuracy) |
| **Humidity Range** | 20% to 80% RH (±5% accuracy) |
| **Sampling Rate** | 1 reading every 2 seconds (0.5 Hz max) |
| **Communication** | Single-wire proprietary digital protocol |

## DHT11 Pinout & Wiring with Arduino Uno

You will encounter two versions of the DHT11 in electronics kits:

- **3-Pin Breakout Module (Easier):** Has `VCC` (`+`), `DATA` (`OUT`), and `GND` (`-`). The pull-up resistor is already soldered on the board.
- **4-Pin Bare Sensor:** Pin 1 = `VCC`, Pin 2 = `DATA`, Pin 3 = `NC` (Not Connected), Pin 4 = `GND`. Add a **10kΩ pull-up resistor** between `VCC` and `DATA` so the single-wire signal stays cleanly HIGH when idle.

### Connections to Arduino Uno

- `VCC` &rarr; Arduino **5V** (or **3.3V** if using an [ESP32](/arduino/what-is-esp32/))
- `DATA` &rarr; Arduino **Digital Pin 2**
- `GND` &rarr; Arduino **GND**

## Installing the DHT Library in Arduino IDE

Before uploading code, install Adafruit's official library so you don't have to decode the 40-bit timing pulses manually:

1. Open **Arduino IDE** and go to **Sketch &rarr; Include Library &rarr; Manage Libraries...**
2. Search for **DHT sensor library** by **Adafruit** and click **Install**.
3. When asked to install **Adafruit Unified Sensor** as a dependency, click **Install All**.

## Complete Arduino Code for DHT11

Copy this tested sketch, upload it to your Arduino Uno, and open **Tools &rarr; Serial Monitor** at **9600 baud**:

```cpp
#include "DHT.h"

#define DHTPIN 2      // Digital pin connected to the DHT11 DATA pin
#define DHTTYPE DHT11 // Define sensor type (DHT11)

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  Serial.println("High Voltage Lab — DHT11 Sensor Test");
  dht.begin();
}

void loop() {
  // Wait 2 seconds between measurements (DHT11 max rate)
  delay(2000);

  float humidity = dht.readHumidity();
  float tempC = dht.readTemperature();
  float tempF = dht.readTemperature(true);

  // Check if any reads failed and exit early to try again
  if (isnan(humidity) || isnan(tempC) || isnan(tempF)) {
    Serial.println("Error: Failed to read from DHT11 sensor! Check wiring.");
    return;
  }

  float heatIndexC = dht.computeHeatIndex(tempC, humidity, false);

  Serial.print("Humidity: ");
  Serial.print(humidity);
  Serial.print("%  |  Temp: ");
  Serial.print(tempC);
  Serial.print(" °C (");
  Serial.print(tempF);
  Serial.print(" °F)  |  Feels Like: ");
  Serial.print(heatIndexC);
  Serial.println(" °C");
}
```

## Common Beginner Mistakes to Avoid

- **Reading Too Fast:** Calling `dht.readTemperature()` without `delay(2000)` causes `NaN` (Not a Number) errors because the sensor needs time to finish its internal conversion.
- **Swapping VCC and GND:** Reversing power pins makes the sensor heat up rapidly and can burn out the internal 8-bit chip. Always double-check `+` and `-` before plugging in USB.
- **Using Pin 0 or Pin 1:** Pins 0 (`RX`) and 1 (`TX`) are used for USB Serial communication—stick to Pin 2 or higher for sensors.

## DHT11 vs DHT22: Which One Should You Buy?

Once your DHT11 prototype works, you might wonder whether to upgrade to the white **DHT22 (AM2302)** sensor. Both sensors use the exact same library and wiring, so switching takes only one line of code (`#define DHTTYPE DHT22`), but their specs differ:

- **Temperature Range & Accuracy:** DHT11 covers `0°C to 50°C` (`±2°C`), whereas DHT22 covers `-40°C to 80°C` (`±0.5°C`).
- **Humidity Range & Accuracy:** DHT11 covers `20% to 80% RH` (`±5%`), while DHT22 covers `0% to 100% RH` (`±2–5%`).
- **Cost:** DHT11 is roughly half the price, making it ideal for classroom demos, indoor room monitors, and learning how digital single-wire protocols work.

## Project Ideas You Can Build Today

Now that you can read live temperature and humidity on your Serial Monitor, try taking the project one step further:

1. **16x2 LCD Weather Station:** Display temperature and humidity on an I2C 16x2 LCD screen so your project works without a laptop.
2. **Smart Exhaust Fan:** Use an `if (humidity > 70)` condition in `loop()` to automatically switch ON a relay or DC fan when a room gets too humid.
3. **Wi-Fi IoT Logger:** Move the exact same DHT11 sensor onto an [ESP32](/arduino/what-is-esp32/) and send live room graphs to your phone over Wi-Fi!

## How the Single-Wire Communication Protocol Works

Even though the Adafruit library handles the timing for you, knowing what happens on the `DATA` wire is a great interview talking point. First, the Arduino pulls the `DATA` line LOW for at least `18 ms` to wake up the DHT11, then releases it so the `10kΩ` pull-up resistor brings it HIGH. The DHT11 responds with an `80 µs` LOW + `80 µs` HIGH handshake, followed by **40 bits of data**: 8 bits integral humidity, 8 bits decimal humidity, 8 bits integral temperature, 8 bits decimal temperature, and an **8-bit checksum** so your code can verify the packet wasn't corrupted by electrical noise.
