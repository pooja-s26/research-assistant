import axios from 'axios';

// Uses Hugging Face free inference API — no model retirement issues
// Get a free token at https://huggingface.co/settings/tokens
const HF_API = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3';

async function callHF(prompt, maxTokens = 800) {
  const key = process.env.HF_API_KEY;
  if (!key) throw new Error('HF_API_KEY is not set in .env — get a free token at https://huggingface.co/settings/tokens');

  const response = await axios.post(
    HF_API,
    {
      inputs: prompt,
      parameters: {
        max_new_tokens: maxTokens,
        temperature: 0.4,
        return_full_text: false,
        do_sample: true,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      timeout: 60000,
    }
  );

  // HF returns array of generated_text
  const text = response.data?.[0]?.generated_text || response.data?.generated_text;
  if (!text) throw new Error('Hugging Face returned an empty response.');
  return text.trim();
}

export async function summarizePaper(paper) {
  const prompt = `<s>[INST] You are an expert research analyst. Summarize this academic paper clearly and concisely.

Paper details:
Title: ${paper.title}
Year: ${paper.year || 'N/A'}
Authors: ${(paper.authors || []).map(a => a.name).join(', ') || 'N/A'}
Citations: ${paper.citationCount || 0}
Fields: ${(paper.fieldsOfStudy || []).join(', ') || 'N/A'}
Abstract: ${paper.abstract || 'No abstract available.'}
${paper.tldr ? `TL;DR: ${paper.tldr}` : ''}

Write a structured summary with these sections:
## Overview
## Methodology  
## Key Findings
## Limitations
## Impact

Be concise and use bullet points. [/INST]`;

  return callHF(prompt, 800);
}
