import { Schema, model } from 'mongoose'

export type ResourceType = 'medicine' | 'formula' | 'guideline'

export interface KnowledgeResource {
  title: string
  type: ResourceType
  tags: string[]
  summary: string
  data: Record<string, string | number>
}

const knowledgeResourceSchema = new Schema<KnowledgeResource>(
  {
    title: { type: String, required: true },
    type: { type: String, required: true, enum: ['medicine', 'formula', 'guideline'] },
    tags: { type: [String], default: [] },
    summary: { type: String, required: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
)

export const KnowledgeResourceModel = model<KnowledgeResource>('KnowledgeResource', knowledgeResourceSchema)
