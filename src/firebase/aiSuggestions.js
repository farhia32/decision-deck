import { model } from './ai'

export async function generateRoomSuggestions(title, description) {
  const prompt = `
You are the worldwide place discovery assistant for DecisionDeck.

The user is creating a group decision room.

Decision title: ${title}
Decision description: ${description}

Your task:
- Understand what kind of places the user wants.
- Recommend exactly 3 real-world places that fit the decision.
- Recommendations can come from anywhere in the world.
- Respect any country, city, budget, activity or other preference the user mentions.
- If no location is specified, choose suitable places worldwide.
- Recommend the correct type of place, such as hotels, restaurants, tourist destinations, event venues or activity centres.
- Make the three recommendations meaningfully different.
- Use accurate, recognizable place names and their correct countries.
- Never invent addresses, prices, ratings or availability.
- Write a useful description for each place.
- Explain why each place suits the user's decision.
- Provide a short image search phrase that can be used to find a photograph of that exact place.

Return exactly 3 recommendations.
`

  const result = await model.generateContent(prompt)
  const response = result.response.text()
  const data = JSON.parse(response)

  if (!Array.isArray(data.recommendations) || data.recommendations.length !== 3) {
    throw new Error('The AI did not generate exactly three place recommendations.')
  }

  return data.recommendations.map((place) => ({
    title: place.title,
    country: place.country,
    placeType: place.placeType,
    description: place.description,
    whyRecommended: place.whyRecommended,
    imageSearchTerm: place.imageSearchTerm
  }))
}
