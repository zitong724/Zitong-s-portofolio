import { projects as enProjects } from '../src/data/portfolio';
import { projects as zhProjects } from '../src/data/portfolio.zh';
import { PROJECT_SEQUENCE } from '../src/data/projectOrder';
import { euOverview as enEu } from '../src/data/euBusiness';
import { euOverview as zhEu } from '../src/data/euBusiness.zh';

const pad = (n: number) => String(n).padStart(2, '0');
const clean = (s?: string) => (s ?? '').trim();
const bullet = (items: string[]) => items.map(i => `\`${i}\``).join(' · ');

function projectBlock(
  index: number,
  zh: any,
  en: any,
  eu?: { zh: any; en: any },
) {
  const out: string[] = [];
  out.push(`## ${pad(index)} ${clean(zh.title)}`);
  out.push('');
  out.push(`> ${clean(en.title)}`);
  out.push('');
  out.push(`| 字段 | 中文 | English |`);
  out.push(`| --- | --- | --- |`);
  out.push(`| 分类 | ${clean(zh.category)} | ${clean(en.category)} |`);
  out.push(`| 周期 | ${clean(zh.period)} | ${clean(en.period)} |`);
  out.push(`| 标签 | ${bullet(zh.tags ?? [])} | ${bullet(en.tags ?? [])} |`);
  out.push(`| 链接 | \`#project/${zh.slug}\` | 同左 |`);
  out.push('');
  out.push('**概述**');
  out.push('');
  out.push(`- 中：${clean(zh.summary)}`);
  out.push(`- EN：${clean(en.summary)}`);
  out.push('');
  out.push('### 业务问题 Context');
  out.push('');
  out.push(`- 中：${clean(zh.context)}`);
  out.push(`- EN：${clean(en.context)}`);
  out.push('');
  out.push('### 我的职责 Role');
  out.push('');
  out.push(`- 中：${clean(zh.responsibility)}`);
  out.push(`- EN：${clean(en.responsibility)}`);
  out.push('');
  if (zh.discovery || en.discovery) {
    out.push('### 关键发现 Discovery');
    out.push('');
    out.push(`- 中：${clean(zh.discovery)}`);
    out.push(`- EN：${clean(en.discovery)}`);
    out.push('');
  }
  out.push('### 具体行动 Actions');
  out.push('');
  const count = Math.max(zh.actions?.length ?? 0, en.actions?.length ?? 0);
  for (let i = 0; i < count; i += 1) {
    const za = zh.actions?.[i];
    const ea = en.actions?.[i];
    out.push(`${i + 1}. **${clean(za?.title)}** / ${clean(ea?.title)}`);
    out.push(`   - 中：${clean(za?.description)}`);
    out.push(`   - EN：${clean(ea?.description)}`);
  }
  out.push('');
  if ((zh.metrics?.length ?? 0) > 0 || (en.metrics?.length ?? 0) > 0) {
    out.push('### 关键指标 Metrics');
    out.push('');
    const mCount = Math.max(zh.metrics?.length ?? 0, en.metrics?.length ?? 0);
    for (let i = 0; i < mCount; i += 1) {
      const zm = zh.metrics?.[i];
      const em = en.metrics?.[i];
      out.push(`- ${clean(zm?.label)} / ${clean(em?.label)}：**${clean(zm?.value)}**`);
    }
    out.push('');
  }
  out.push('### 成果 Impact');
  out.push('');
  out.push(`- 中：${clean(zh.outcome)}`);
  out.push(`- EN：${clean(en.outcome)}`);
  out.push('');
  out.push('### 复盘 Reflection');
  out.push('');
  out.push(`- 中：${clean(zh.takeaway)}`);
  out.push(`- EN：${clean(en.takeaway)}`);
  out.push('');

  if (eu) {
    out.push('### 该项目的详情页专页（关键发现等）');
    out.push('');
    out.push('**详情页 Challenge**');
    out.push('');
    out.push(`- 中：${clean(eu.zh.challenge)}`);
    out.push(`- EN：${clean(eu.en.challenge)}`);
    out.push('');
    out.push('**详情页 Role**');
    out.push('');
    out.push(`- 中：${clean(eu.zh.role)}`);
    out.push(`- EN：${clean(eu.en.role)}`);
    out.push('');
    out.push('**详情页 Findings**');
    out.push('');
    const fCount = Math.max(eu.zh.findings?.length ?? 0, eu.en.findings?.length ?? 0);
    for (let i = 0; i < fCount; i += 1) {
      const zf = eu.zh.findings?.[i];
      const ef = eu.en.findings?.[i];
      out.push(`${i + 1}. 【${clean(zf?.category)}】${clean(zf?.title)}`);
      out.push(`   - 中：${clean(zf?.text)}`);
      out.push(`   - EN (${clean(ef?.category)}) ${clean(ef?.title)}：${clean(ef?.text)}`);
    }
    out.push('');
    out.push('**详情页 Impact**');
    out.push('');
    out.push(`- 中：${clean(eu.zh.impact)}`);
    out.push(`- EN：${clean(eu.en.impact)}`);
    out.push('');
    out.push('**详情页 Reflection**');
    out.push('');
    out.push(`- 中：${clean(eu.zh.reflection)}`);
    out.push(`- EN：${clean(eu.en.reflection)}`);
    out.push('');
  }

  out.push('---');
  out.push('');
  return out.join('\n');
}

const zhBySlug = new Map(zhProjects.map((p: any) => [p.slug, p]));
const enBySlug = new Map(enProjects.map((p: any) => [p.slug, p]));

const lines: string[] = [];
lines.push('# 作品集 · 项目描述全量导出');
lines.push('');
lines.push('> 来源：<https://zitong724.github.io/Zitong-s-portofolio/>（线上版本，含最新改动）');
lines.push('> 说明：中英双语对照。「中」为中文页面文案，「EN」为英文页面文案；两版为独立维护，改文案时需同步。');
lines.push('');
lines.push(`共 ${PROJECT_SEQUENCE.length} 个项目，按线上「下一个项目」顺序排列。`);
lines.push('');
lines.push('## 目录');
lines.push('');
PROJECT_SEQUENCE.forEach((slug, i) => {
  const p = zhBySlug.get(slug);
  if (p) lines.push(`${i + 1}. ${p.title}（\`${slug}\`）`);
});
lines.push('');
lines.push('---');
lines.push('');

PROJECT_SEQUENCE.forEach((slug, i) => {
  const zh = zhBySlug.get(slug);
  const en = enBySlug.get(slug);
  if (!zh || !en) return;
  const eu = slug === 'eu-business-zero-to-one' ? { zh: zhEu, en: enEu } : undefined;
  lines.push(projectBlock(i + 1, zh, en, eu));
});

console.log(lines.join('\n'));
