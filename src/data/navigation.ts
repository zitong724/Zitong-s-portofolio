/** 记录项目详情页的进入来源，使 Back 能精确返回对应经历或项目分组列表 */

export type ReturnContext =
  | { type: 'experience'; index: number }
  | { type: 'projects'; group: string | null }
  | { type: 'project'; slug: string }
  | null;

export function projectHref(slug: string, from?: ReturnContext): string {
  if (!from) return `#project/${slug}`;
  if (from.type === 'experience') {
    return `#project/${slug}?from=experience/${from.index}`;
  }
  if (from.type === 'project') {
    return `#project/${slug}?from=project/${from.slug}`;
  }
  return `#project/${slug}?from=projects${from.group ? `/${from.group}` : ''}`;
}

export function experienceHref(index: number): string {
  return `#experience/${index}`;
}

/** 解析 hash 中的路径、章节锚点与 ?from= 来源 */
export function parseHash(hash: string): {
  path: string;
  section?: string;
  from: ReturnContext;
} {
  const clean = hash.replace(/^#/, '');
  const [pathPart, queryPart] = clean.split('?');
  const segments = pathPart.split('/');
  const fromParam = new URLSearchParams(queryPart ?? '').get('from');
  let from: ReturnContext = null;

  if (fromParam) {
    const [type, value] = fromParam.split('/');
    if (type === 'experience' && /^\d+$/.test(value ?? '')) {
      from = { type: 'experience', index: Number(value) };
    } else if (type === 'projects' && (!value || /^[a-z0-9-]+$/.test(value))) {
      from = { type: 'projects', group: value || null };
    } else if (type === 'project' && /^[a-z0-9-]+$/.test(value ?? '')) {
      from = { type: 'project', slug: value };
    }
  }

  return { path: pathPart, section: segments[2], from };
}

/** 保留当前 hash 中的 ?from= 参数，供目录跳转使用 */
export function appendHashQuery(base: string): string {
  const query = window.location.hash.split('?')[1];
  return query ? `${base}?${query}` : base;
}
