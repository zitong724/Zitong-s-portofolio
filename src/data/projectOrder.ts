import { PROJECT_ORDER } from './projectGroups';

/** 头图编号 P1–P10 对应的项目顺序（由首页技能包分组展开），供「下一个项目」跳转；占位项目不参与 */
export const PROJECT_SEQUENCE = PROJECT_ORDER;

export function getNextProjectSlug(slug: string): string {
  const i = PROJECT_SEQUENCE.indexOf(slug);
  if (i === -1) return PROJECT_SEQUENCE[0];
  return PROJECT_SEQUENCE[(i + 1) % PROJECT_SEQUENCE.length];
}
