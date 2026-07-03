export type ResourceCategory = 'platforms' | 'youtube' | 'free-labs' | 'documentation' | 'communities'

export interface ResourceItem {
  id: string
  title: string
  url: string
  category: ResourceCategory
  favorited: boolean
  completed: boolean
  notes: string
  tags: string[]
}
