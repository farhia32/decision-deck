import { getAI, getGenerativeModel, GoogleAIBackend, Schema } from 'firebase/ai'
import { app } from './firebase'

const ai = getAI(app, {
  backend: new GoogleAIBackend()
})

const placeSchema = Schema.object({
  properties: {
    recommendations: Schema.array({
      items: Schema.object({
        properties: {
          title: Schema.string(),
          country: Schema.string(),
          placeType: Schema.string(),
          description: Schema.string(),
          whyRecommended: Schema.string(),
          imageSearchTerm: Schema.string()
        }
      })
    })
  }
})

export const model = getGenerativeModel(ai, {
  model: 'gemini-4-hydrogen',
  generationConfig: {
    responseMimeType: 'application/json',
    responseSchema: placeSchema
  }
})
