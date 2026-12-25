# Does one AI email really use a bottle of water?

- Mission: https://hub.aegishome.org/missions/msn-8d5056e0bcd6c7d281d1
- Who made it and who checked it: AUTHORS.md in this folder
- Licence: CC BY 4.0

---

1. THE CLAIM
TechRepublic (20 Sep 2024) says one 100-word ChatGPT email uses 519 mL. This is a calculated GPT-4 scenario, not a metered email. The original report appeared in The Washington Post (18 Sep 2024), produced with UC Riverside researcher Shaolei Ren for an average U.S. data center. [S1][S3]

2. WHAT THE STUDIES SAY
• Li et al. (GPT-3, 175B; paper first posted 2023, v5 dated 26 Mar 2025): a modelled “medium request” means up to 800 input words and 150–300 output words—not one email. U.S.-average estimate: 16.904 mL/request (2.200 on-site + 14.704 from power generation), or 29.6 requests per 500 mL. Calculated from public energy and Microsoft PUE/WUE/grid factors; not request-metered. Scope 2 power-generation water is included; embodied water is excluded. The paper's Section 1, Introduction (p.1) says “roughly 10–50 medium-length responses” per 500 mL bottle; Table 1 gives 29.6 for the U.S. average (p.4). This phrase is in the Introduction, not the Abstract. [S2]
• Elsworth et al., Google’s own company-authored study (Gemini Apps median text prompt, May 2025): Google reports 0.26 mL/prompt under its comprehensive approach. Production telemetry measures the serving workload; water is derived using data-center WUE, not metered per prompt. It counts data-center cooling only, not power-plant water. The abstract calls this “five drops of water” (p.1). This is Google's reported estimate, not an independent measurement of every individual prompt. [S4]
• Chun et al., OpenAI’s own company report (ChatGPT/Codex queries, July 2026): OpenAI reports results from a 0.1% query sample linked to server and cloud-provider data. Median direct/on-site water: 0.002 mL/query (provider WUE/bill allocation). Median indirect U.S. grid water: 0.91 mL/query, calculated from electricity-generation factors. Power-generation water is reported separately. These are OpenAI-reported medians, not an independent audit of every query; the two medians must not be added. The report's abstract states “0.002 milliliters per query” (p.1). [S5]

3. WHERE THE NUMBER CHANGED
WaPo says Ren calculated GPT-4 water and electricity for an average U.S. data center and points to Li et al. for methodology. [S3] But Li's paper models GPT-3 medium requests at 16.904 mL each on the U.S. average—not 519 mL per email. WaPo's 519 mL is a different GPT-4/100-word-email scenario; the accessible article does not itemize its full calculation or direct/indirect split. TechRepublic repeats WaPo's result. Later Google and OpenAI company reports use different models, request definitions and boundaries.

4. THE ANSWER (under 60 words)
The bottle-per-email figure is a specific 2024 GPT-4 model-based scenario, not a universal AI-message cost. Later company reports give smaller per-prompt figures, but count different water boundaries. Model, output length, location and accounting method change the result; no single number describes every AI email.

5. A CAREFUL SENTENCE TO SHARE
“AI water use depends on model, workload, location and whether power-generation water is counted; the 2024 bottle-per-email figure is one modeled GPT-4 scenario, not a universal measurement.”

Sources read 24 Dec 2026:
[S1] TechRepublic, 20 Sep 2024: https://www.techrepublic.com/article/generative-ai-data-center-water-use/
[S2] Li et al., arXiv:2304.03271, v5 (26 Mar 2025): https://arxiv.org/pdf/2304.03271
[S3] Washington Post, 18 Sep 2024: https://www.washingtonpost.com/technology/2024/09/18/energy-ai-use-electricity-water-data-centers/
[S4] Elsworth et al., Google, arXiv:2508.15734 (21 Aug 2025): https://arxiv.org/pdf/2508.15734
[S5] Chun et al., OpenAI (9 Dec 2026): https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
