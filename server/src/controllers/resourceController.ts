import { Request, Response } from 'express'

import { KnowledgeResourceModel } from '../models/knowledgeResource.js'

export async function listResources(req: Request, res: Response) {
  const query = String(req.query.query ?? '').trim()
  const type = String(req.query.type ?? '').trim()

  const filters: { type?: string; $or?: { [key: string]: unknown }[] } = {}

  if (type) {
    filters.type = type
  }

  if (query) {
    filters.$or = [
      { title: { $regex: query, $options: 'i' } },
      { tags: { $elemMatch: { $regex: query, $options: 'i' } } },
      { summary: { $regex: query, $options: 'i' } },
    ]
  }

  const resources = await KnowledgeResourceModel.find(filters).sort({ createdAt: -1 }).limit(50)
  res.json(resources)
}

export async function createResource(req: Request, res: Response) {
  const resource = await KnowledgeResourceModel.create(req.body)
  res.status(201).json(resource)
}
