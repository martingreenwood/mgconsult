import type { ContentCard, InsightDetail, ProjectDetail } from './contentApi'

export type PageData = {
  path: string
  projects?: ContentCard[]
  insights?: ContentCard[]
  related?: Pick<ContentCard, 'title' | 'url'>[]
  project?: ProjectDetail
  insight?: InsightDetail
}

export function pageData(): Partial<PageData> {
  const json = document.getElementById('page-data')?.textContent
  if (!json) return {}
  const data: PageData = JSON.parse(json)
  return data.path === window.location.pathname ? data : {}
}
