---
description: "Google AI Studio lets you experiment with Google's artificial intelligence models and also obtain a Gemini API Key to use these…"
tags:
  - google ai studio
  - gemini
  - api
  - artificial intelligence
alternate: ES/Inteligencia-Artificial/Google/20261006-API-gratis-de-Google/API-Google
---
## Tutorial: How to create a free (limited) Gemini API Key with Google AI Studio

![](images/Portada.webp)

### Introduction

Google AI Studio lets you experiment with Google's artificial intelligence models and also obtain a **Gemini API Key** to use these models from your own programs, applications, and projects.

**"Free" does not mean unlimited use**. Google maintains a free tier of the Gemini API with certain models and limits; if billing is configured, you move to the paid tier. [Google AI for Developers](https://ai.google.dev/gemini-api/docs/billing?hl=es-419\&utm_source=chatgpt.com)

On certain accounts, AI Studio can automatically create the necessary Google Cloud project. However, the following message may appear:

> **A key and a Google Cloud project could not be created for you. Create a project in the Google Cloud console.**

When this happens, it does not necessarily mean there is a problem with the account. The solution is to **create the project manually in Google Cloud and then import it into Google AI Studio**.

> **Note:** The screens and the names of some options may change over time. This tutorial is based on the procedure currently available.

---

**"How to create a Gemini API Key for free from Google AI Studio when the project cannot be created automatically"**

# 1. Enter Google AI Studio

The first step is to go to:

[Google AI Studio](https://aistudio.google.com/?utm_source=chatgpt.com)

Sign in using the Google account with which you want to use the API.

Once inside AI Studio, look for the section related to **API Keys** or to projects.

If AI Studio can create the project automatically, the option to create a key may simply appear.

But if the message appears:

> **A key and a Google Cloud project could not be created for you.**

you will need to create the project manually.

---

# 2. Create the project in Google Cloud

Google AI Studio needs the API Key to be associated with a **Google Cloud project**. Google explains that each Gemini key is associated with a Google Cloud project, where aspects such as permissions, collaborators, and billing are managed. [Google AI for Developers](https://ai.google.dev/gemini-api/docs/api-key?cq_net=g\&utm_source=chatgpt.com)

You can go directly to:

[Create a project in Google Cloud](https://console.cloud.google.com/projectcreate?utm_source=chatgpt.com)

Make sure you have signed in with **the same Google account you use in AI Studio**.

The screen to create a new project will appear.

### Project name

In **Project name**, type a name that lets you identify it.

For example:

```text
My Gemini Project
```

or:

```text
Gemini API
```

The name is only for identification, so you can use whichever you prefer.

Then press:

**Create**

Google Cloud will create the project.

---

# 3. Wait for Google Cloud to create the project

After pressing **Create**, Google Cloud may take a few moments to finish creating the project.

Once created, select it from the Google Cloud project selector.

For example:

```text
My Gemini Project
```

It is important to check that you are working inside the project you just created.

---

# 4. Return to Google AI Studio

Now go back to:

[Google AI Studio](https://aistudio.google.com/?utm_source=chatgpt.com)

Enter the **API Keys** or **Projects** section again.

Look for the option:

**Import projects**

or its Spanish equivalent.

This option lets you add to AI Studio a project that already exists in Google Cloud.

Select the project you just created.

For example:

```text
My Gemini Project
```

and confirm the import.

---

# 5. Create the API Key

Once the project is imported, return to the **API Keys** section.

Now the option to create a key should appear.

Select:

**Create API key**

AI Studio will ask you to select the associated project.

Select:

```text
My Gemini Project
```

and confirm.

Google will generate the API Key.

**Done! You now have a key to use the Gemini API.**

---

# 6. ⚠️ Very important: do not publish your API Key

The API Key must be treated like a password.

**You must never put it directly in:**

- Public GitHub.
- A public repository.
- A web page whose code anyone can see.
- Screenshots.
- Blog articles.
- Forums.

For example, **do not do this**:

```python
API_KEY = "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX"
```

if the file is going to end up published.

It is much better to use an environment variable:

```bash
export GEMINI_API_KEY="TU_API_KEY"
```

and then make the program read it from the environment.

This way you can share the code without revealing the key.

---

# 7. Is the Gemini API really free?

Here an important clarification is needed.

Google currently offers a **Free Tier** for the Gemini API. This tier lets you use certain models without paying, although there are usage limits. [Google AI for Developers](https://ai.google.dev/gemini-api/docs/billing?hl=es-419\&utm_source=chatgpt.com)

Therefore, it is more accurate to say:

> **You can create and use a Gemini API Key with the free tier, within the limits established by Google.**

It would not be correct to state:

> ❌ "Gemini API is unlimited and completely free."

Models, limits, and conditions may change.

Google publishes the current limits and prices on its official pricing page:

[Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing?hl=es&utm_source=chatgpt.com)

---

# 8. Do not confuse the free tier with billing

To start, it is not necessary to activate a paid project simply to get a free-tier key.

Google indicates that new accounts start on the **Free Tier**, which provides access to certain models and is subject to the corresponding rate limits. [Google AI for Developers](https://ai.google.dev/gemini-api/docs/billing?hl=es-419\&utm_source=chatgpt.com)

If you later need higher limits, you can configure billing and move to a paid tier.

In that case, charges apply based on usage. Google explains that to move to the paid tier you currently must link a billing account and, depending on the assigned billing process, a minimum prepayment may be required. [Google AI for Developers](https://ai.google.dev/gemini-api/docs/billing.md?utm_source=chatgpt.com)

**Therefore, if you only want to start experimenting with the API, do not activate billing without knowing exactly what it involves.**

---

# 9. An important 2026 update

There is another detail worth including in the tutorial because many old articles on the Internet are already outdated.

Google reports that, since **May 28, 2026**, new keys created in Google AI Studio are generated as **auth keys** by default. In addition, the Gemini API rejects standard keys without restrictions; standard keys that have explicit restrictions can continue working. [Google AI for Developers](https://ai.google.dev/gemini-api/docs/api-key?cq_net=g\&utm_source=chatgpt.com)

Therefore, if you find an old tutorial that shows a different screen, **it does not necessarily mean you are doing something wrong**.

The Google AI Studio interface and authentication system have changed.

---

# 10. Procedure summary

The complete process can be summarized as follows:

```text
Google AI Studio
       │
       ▼
Can it create the project automatically?
       │
       ├── YES ──► Create API Key
       │
       └── NO
             │
             ▼
     Google Cloud Console
             │
             ▼
       Create project
             │
             ▼
       Return to AI Studio
             │
             ▼
        Import projects
             │
             ▼
      Select project
             │
             ▼
        Create API key
             │
             ▼
          API Key
```

---

## Conclusion

If, when trying to create an API Key from Google AI Studio, the message appears:

> **"A key and a Google Cloud project could not be created for you."**

the solution is simple: **first create the project manually in Google Cloud, then import it into AI Studio, and finally generate the API Key from AI Studio**.

This procedure lets you start using the **Gemini API free tier**, always respecting the available models and the limits established by Google. [Google AI for Developers](https://ai.google.dev/gemini-api/docs/billing?hl=es-419\&utm_source=chatgpt.com)

### Official links

- [Google AI Studio](https://aistudio.google.com/?utm_source=chatgpt.com)
- [Create Google Cloud project](https://console.cloud.google.com/projectcreate?utm_source=chatgpt.com)
- [Official documentation on Gemini API Keys](https://ai.google.dev/gemini-api/docs/api-key?utm_source=chatgpt.com)
- [Gemini API pricing and free tier](https://ai.google.dev/gemini-api/docs/pricing?hl=es&utm_source=chatgpt.com)
- [Official information about billing](https://ai.google.dev/gemini-api/docs/billing?hl=es-419&utm_source=chatgpt.com)
