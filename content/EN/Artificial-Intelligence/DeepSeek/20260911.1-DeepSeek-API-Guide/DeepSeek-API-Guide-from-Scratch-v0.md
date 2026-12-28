---
description: "Before starting, we need to understand a few terms. I did not understand them either, but over time I learned them:"
tags:
  - deepseek
  - api
  - artificial intelligence
alternate: ES/Inteligencia-Artificial/DeepSeek/20260911.1-DeepSeek-guía-API/Guía-completa-de-DeepSeek-API-desde-cero-v0
---
# Complete DeepSeek API Guide from Scratch

![](images/Designer.webp)

## 1. First, let's understand the basic words (don't worry, they are not difficult)

Before starting, we need to understand a few terms. I did not understand them either, but over time I learned them:

| Word in English | In Spanish | Explanation in simple words |
|---|---|---|
| **API** | Programming interface | Imagine a **waiter**. Your program tells the waiter what you want, the waiter goes to the kitchen (server), brings the food (data or response), and delivers it to you. |
| **Input** | Entry | **What you send to the AI**. For example, the text you type, a file you upload. |
| **Output** | Output | **What the AI answers you**. For example, the text it generates, the code it writes, the response it gives you. |
| **Token** | Token or text unit | The AI does not charge per "letter" or per "word", it charges per **Token**. A Token can be a word, a number, or a punctuation mark. **The more text you send, the more Tokens you use and the more you pay**. |
| **Cache Hit** | Cache hit | **"The AI remembers that you already sent it the same thing before"**. If you repeat the same text, the AI does not recalculate it, it takes it from its "memory". That is why it is **much cheaper**. |
| **Cache Miss** | Cache miss | **"The AI sees this for the first time"**. It has to calculate everything from scratch, which is why it is **more expensive**. |
| **Peak** | Peak time / rush hour | **"The busiest hour"**. Many people are using the service, which is why they charge **double**. |
| **Off-Peak** | Off-peak / quiet hour | **"The least busy hour"**. Few people are using the service, which is why they charge **half**. |
| **USD** | US dollars | The currency you are charged in. |
| **Base URL** | Base address | The internet address your program connects to in order to talk to the AI. |
| **API Key** | API key | It is like your **secret password**. With it the service knows it is you and charges you. **Never share it with anyone**. |

**Why do you need to understand this?** Because DeepSeek charges according to the amount of **Input** and **Output** in **Tokens**, and it also charges double during **Peak hours**. If you understand this, you can save a lot of money.

---

## 2. Official DeepSeek links (essential for users in Ecuador)

These are all the links you will use on the DeepSeek platform. I have organized them for you:

| What it is for | Link | Explanation |
|---|---|---|
| **Main platform** | https://platform.deepseek.com | Register, sign in, manage the account |
| **Top up balance** | https://platform.deepseek.com/top_up | Put money into your account (see the payment problem in Ecuador below) |
| **Payment history** | https://platform.deepseek.com/transactions | See how much money you have spent |
| **Generate API Key** | https://platform.deepseek.com/api_keys | Here you create your secret "key". **Do not show it to anyone** |
| **View usage** | https://platform.deepseek.com/usage | See how much balance you have left and how many Tokens you have used |

### ⚠Payment

- I am from Ecuador and I tested paying with Google Play and it worked once but then it did not work, and then I tried with **PayPal** and it did work for me.
- There are Chinese payment methods (WeChat Pay, Alipay).

**Note**: There are third-party services that let you buy DeepSeek balance with a normal credit card. For example, **AiCredits**. You pay them, and they give you an API Key. You only have to change the `base_url` in your code for it to work.

---

### New prices for Flash (as of September 10, 2026)

DeepSeek has lowered the price of the Flash series. The official prices are in yuan, but for your reference, here are the approximate values in dollars per million tokens for the lowest-demand time (off-peak):

*   **Input (Cache Hit)**: ~$0.003 USD
*   **Input (Cache Miss)**: ~$0.15 USD
*   **Output**: ~$0.60 USD

During the highest-demand time (peak), these prices double. Peak hours are **Monday to Friday, from 9:00 to 12:00 and from 14:00 to 18:00, Beijing time**.

### The end of V4 Pro and the redirect to Flash (September 14)

Starting **September 14**, if you try to use the **V4 Pro** model, DeepSeek will automatically redirect your requests to the **V4.1 Flash** model. This means that:
1.  **The V4 Pro service will disappear**: You will no longer be able to use the old model.
2.  **Billing will change**: Your requests to Pro will be charged at the Flash rate, which is cheaper.

---

## First: the time difference to take advantage of off-peak hours

**Take advantage of off-peak hours**: Since you live in Ecuador, the time difference with Beijing is 13 hours. China's peak hours (9:00-12:00 and 14:00-18:00) correspond to the **night and early morning in Ecuador**. If you can schedule your tasks to run during China's off-peak hours, you will pay half the price.

China (Beijing) is **13 hours ahead** of Ecuador.

- When it is **8:00 P.M.** in Ecuador, in China it is already the next day at **9:00 A.M.**
- That is why China's "expensive time" falls at **night and early morning** in Ecuador.

---

## Words you may not know

| Word in English | What it means |
|---|---|
| **Peak** | "Peak" or "rush hour". It is when there are **more people using the service**, which is why they charge **double (more expensive)**. |
| **Off-peak** | The opposite of peak: **off-peak hour** or "quiet hour". There are **fewer people**, which is why they charge **half (cheaper)**. |
| **Input** | What **you send** to the API (your question, your text). |
| **Output** | What **the API answers you** (the response it gives you). |
| **Cache hit** | "Cache hit". When you had already sent **the same thing before** and the system remembers it → they charge you **much less**. |
| **Cache miss** | "Cache miss". When it is **new text** that the system did not have stored → they charge you **more** than in a cache hit. |
| **Tokens** | They are like **"little pieces of text"**. It is not exactly a word, but it works to measure how much text you use. You are charged **per million tokens**. |
| **API** | It is the "bridge" your program uses to **talk to DeepSeek's servers**. |
| **USD** | US dollars (the currency you are charged in). |

---

## Schedule table in Ecuador (local time)

| Time in Ecuador | Time in China (Beijing) | Peak or Off-peak? | Is it convenient for you? |
|---|---|---|---|
| **12:00 A.M. – 8:00 A.M.** | 1:00 P.M. – 9:00 P.M. | **PEAK** (expensive) | ❌ Not convenient |
| **8:00 A.M. – 11:00 A.M.** | 9:00 P.M. – 12:00 A.M. | **OFF-PEAK** (cheap) | ✅ Yes, convenient |
| **11:00 A.M. – 2:00 P.M.** | 12:00 A.M. – 3:00 A.M. | **OFF-PEAK** (cheap) | ✅ Yes, convenient |
| **2:00 P.M. – 5:00 P.M.** | 3:00 A.M. – 6:00 A.M. | **OFF-PEAK** (cheap) | ✅ Yes, convenient |
| **5:00 P.M. – 8:00 P.M.** | 6:00 A.M. – 9:00 A.M. | **OFF-PEAK** (cheap) | ✅ Yes, convenient |
| **8:00 P.M. – 12:00 A.M.** | 9:00 A.M. – 1:00 P.M. | **PEAK** (expensive) | ❌ Not convenient |

---

## Easy summary to remember

- **EXPENSIVE (peak) in Ecuador:** from **8:00 P.M. to 8:00 A.M.** (all night and early morning).
- **CHEAP (off-peak) in Ecuador:** from **8:00 A.M. to 8:00 P.M.** (all day).

> ⚠️ **Note:** China's peak hours only apply **Monday to Friday**. On **Saturdays and Sundays** in China **the whole day is off-peak (cheap)**. Since China is 13 hours ahead, this means that in Ecuador **from Friday night until Sunday night** everything is probably cheap. I recommend confirming it in your usage panel.

---

## Practical advice

If you can **schedule your heavy tasks** (those that use a lot of text or many responses) to run **during the day in Ecuador** (8:00 A.M. to 8:00 P.M.), **you will pay half** compared to running them at night.

---

## Example: how much you pay depending on the time

Let's suppose you do **one task** that spends:

- **1 million input tokens** (what you send)
- **1 million output tokens** (what the API answers you)

And suppose **all your input is "cache miss"** (new text, the most expensive case) so the example is clear.

### 💵 Prices (in dollars, per million tokens)

| Concept | Off-peak (cheap) | Peak (expensive = double) |
|---|---|---|
| Input (cache miss) | $0.15 | $0.30 |
| Output | $0.60 | $1.20 |

---

## Cost of that task

| Concept | Off-peak | Peak |
|---|---|---|
| Input (1 million) | $0.15 | $0.30 |
| Output (1 million) | $0.60 | $1.20 |
| **TOTAL per task** | **$0.75** | **$1.50** |

👉 **The same task costs you DOUBLE if you do it during peak hours.**

---

## Example of a full month

Suppose you do **this task once a day, all 30 days of the month**:

| Scenario | Cost per task | Times per month | **Total for the month** |
|---|---|---|---|
| 😀 All in **off-peak** (cheap) | $0.75 | 30 | **$22.50** |
| 😢 All in **peak** (expensive) | $1.50 | 30 | **$45.00** |
| 😐 Half and half | — | — | **$33.75** |

### 💰 Savings if you always do it during cheap hours:
**$45.00 − $22.50 = $22.50 saved per month** (half!)

---

## 🕗 How to apply it to your day in Ecuador?

| If you work in this schedule... | Cheap or expensive? |
|---|---|
| **8:00 A.M. to 8:00 P.M.** | ✅ CHEAP (you save half) |
| **8:00 P.M. to 8:00 A.M.** | ❌ EXPENSIVE (you pay double) |

**Easy trick:** If your computer can run tasks **on its own and scheduled**, set them to run **in the morning or afternoon** (Ecuador time), not at night.

---

## Bonus: if you use "cache hit" you save even more

If you repeat the **same input text** a lot, the system remembers it and charges you much less:

| Concept | Off-peak price |
|---|---|
| Input **cache hit** (repeated) | **$0.003** (almost nothing!) |
| Input **cache miss** (new) | $0.15 |

👉 The difference is such that it is **50 times cheaper** if you repeat text. That is why, if you can **reuse the same input text**, you save a lot.

---
