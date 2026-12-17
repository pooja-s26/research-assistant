import Groq from 'groq-sdk';

let client = null;

function getClient() {
  if (!client) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error('GROQ_API_KEY is not set in environment variables. Get a free key at https://console.groq.com');
    }
    client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return client;
}

// Free, fast, stable model on Groq
const DEFAULT_MODEL = 'llama-3.3-70b-versatile';

/**
 * Core chat helper using Groq SDK
 */
async function chat(systemPrompt, userContent, options = {}) {
  const groq = getClient();

  const response = await groq.chat.completions.create({
    model: options.model || DEFAULT_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user',   content: userContent  },
    ],
    temperature:      options.temperature ?? 0.4,
    max_tokens:       options.maxTokens    || 1500,
  });

  const text = response.choices?.[0]?.message?.content;
  if (!text) throw new Error('Groq returned an empty response.');
  return text.trim();
}

/**
 * Summarize a research paper
 */
export async function summarizePaper(paper) {
  const system = `You are an expert research analyst. Summarize academic papers clearly and concisely for researchers.

Structure every summary with these sections:
1. **Overview** – What problem does the paper solve?
2. **Methodology** – How did they solve it? (methods, datasets, models)
3. **Key Findings** – What are the main results and contributions?
4. **Limitations** – What are the stated or apparent limitations?
5. **Impact** – Why does this matter to the field?

Be precise and use bullet points within sections where appropriate.`;

  const content = `Title: ${paper.title}
Year: ${paper.year || 'N/A'}
Authors: ${paper.authors?.map((a) => a.name).join(', ') || 'N/A'}
Citations: ${paper.citationCount || 0}
Fields: ${paper.fieldsOfStudy?.join(', ') || 'N/A'}
Abstract: ${paper.abstract || 'No abstract available.'}
${paper.tldr ? `\nTL;DR: ${paper.tldr}` : ''}

Please provide a comprehensive yet accessible summary of this paper.`;

  return chat(system, content, { maxTokens: 1200 });
}

/**
 * Compare methodologies across multiple papers
 */
export async function comparePapers(papers) {
  const system = `You are a senior research scientist. Compare multiple research papers across their methodologies, results, and contributions.

Structure your comparison as:
1. **Overview Table** – A markdown table comparing: Title, Year, Approach, Dataset, Key Metric, Result
2. **Methodology Analysis** – Detailed comparison of the approaches used
3. **Strengths & Weaknesses** – Per-paper strengths and weaknesses
4. **Consensus & Conflicts** – Where papers agree and disagree
5. **Research Gaps** – What open problems remain across these works
6. **Recommendation** – Which approach is most promising and why?

Be analytical, objective, and cite specific details from each paper.`;

  const paperSummaries = papers
    .map(
      (p, i) =>
        `--- Paper ${i + 1} ---
Title: ${p.title}
Year: ${p.year || 'N/A'}
Authors: ${p.authors?.map((a) => a.name).join(', ') || 'N/A'}
Citations: ${p.citationCount || 0}
Fields: ${p.fieldsOfStudy?.join(', ') || 'N/A'}
Abstract: ${p.abstract || 'No abstract available.'}
${p.tldr ? `TL;DR: ${p.tldr}` : ''}`
    )
    .join('\n\n');

  return chat(
    system,
    `Compare these ${papers.length} research papers:\n\n${paperSummaries}`,
    { maxTokens: 2000, temperature: 0.3 }
  );
}

/**
 * Generate a full research report
 */
export async function generateReport(papers, options = {}) {
  const { reportType = 'literature-review', topic = '', audience = 'researchers' } = options;

  const reportStyles = {
    'literature-review': 'a comprehensive literature review',
    'state-of-the-art':  'a state-of-the-art analysis report',
    'research-gap':      'a research gap analysis report',
    executive:           'an executive summary for non-technical stakeholders',
  };

  const style = reportStyles[reportType] || reportStyles['literature-review'];

  const system = `You are an expert academic writer and research analyst. Write ${style}.

Format the report in well-structured Markdown with:
# Title
## Abstract
## 1. Introduction
## 2. Background & Related Work
## 3. Methodology Overview
## 4. Key Findings & Results
## 5. Discussion
## 6. Research Gaps & Future Directions
## 7. Conclusion
## References

Use IEEE-style inline citations like [1], [2], etc. matching the reference list.
Target audience: ${audience}
Write in clear, formal academic prose.`;

  const paperData = papers
    .map(
      (p, i) =>
        `[${i + 1}] ${p.authors?.map((a) => a.name).join(', ') || 'Unknown'} (${p.year || 'n.d.'}). "${p.title}". ${p.journal?.name || 'Preprint'}.
Abstract: ${p.abstract || 'N/A'}
Citations: ${p.citationCount || 0}
${p.tldr ? `TL;DR: ${p.tldr}` : ''}`
    )
    .join('\n\n');

  const userContent = `${topic ? `Research Topic: ${topic}\n\n` : ''}Generate ${style} based on these ${papers.length} papers:\n\n${paperData}`;

  return chat(system, userContent, { maxTokens: 3000, temperature: 0.35 });
}

/**
 * Extract key topics/keywords from a paper
 */
export async function extractKeywords(paper) {
  const system = `Extract 5–10 key research topics, methods, and concepts from this paper as a JSON array of strings. Only return valid JSON array, nothing else. Example: ["deep learning", "transformers", "NLP"]`;

  const content = `Title: ${paper.title}\nAbstract: ${paper.abstract || 'N/A'}`;

  const result = await chat(system, content, { maxTokens: 200, temperature: 0.2 });

  try {
    const cleaned = result.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return result
      .split(',')
      .map((k) => k.trim().replace(/^["'\[]+|["'\]]+$/g, ''))
      .filter(Boolean);
  }
}
