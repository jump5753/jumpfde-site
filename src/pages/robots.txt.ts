import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/site';

// 具名爬虫组一旦命中，就不再看 * 组（Belin Doc robots.txt 的经验）。
// 本站没有需要屏蔽的路径，各组都是 Allow: /，保持一致即可。
export const GET: APIRoute = () => {
  const ai = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'Google-Extended',
    'ClaudeBot',
    'Claude-SearchBot',
    'anthropic-ai',
    'PerplexityBot',
    'Applebot-Extended',
    'DeepSeekBot',
    'Baiduspider-ai',
    'Bytespider',
    'PetalBot',
  ];
  const search = ['Googlebot', 'Bingbot', 'Applebot', 'Baiduspider'];
  const group = (agents: string[]) => [...agents.map((a) => `User-agent: ${a}`), 'Allow: /', ''];
  const body = [
    '# robots.txt for JumpFDE',
    'User-agent: *',
    'Allow: /',
    '',
    '# AI crawlers: allowed so assistants and AI search can cite JumpFDE',
    ...group(ai),
    '# Traditional search engines',
    ...group(search),
    `Sitemap: ${SITE_URL}/sitemap-index.xml`,
    `# LLM-readable site summary: ${SITE_URL}/llms.txt`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
