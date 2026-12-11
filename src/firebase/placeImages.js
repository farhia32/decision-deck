export async function findPlaceImage(searchTerm) {
  try {
    const params = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrsearch: searchTerm,
      gsrnamespace: '6',
      gsrlimit: '1',
      prop: 'imageinfo',
      iiprop: 'url|extmetadata',
      iiurlwidth: '1000',
      format: 'json',
      origin: '*'
    })

    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`)
    if (!response.ok) throw new Error('Image search failed.')

    const data = await response.json()
    const page = Object.values(data.query?.pages || {})[0]
    const image = page?.imageinfo?.[0]

    if (!image) return null

    const metadata = image.extmetadata || {}
    const cleanText = (value) => value?.value?.replace(/<[^>]*>/g, '').trim() || ''

    return {
      imageUrl: image.thumburl || image.url || '',
      imageSource: image.descriptionurl || '',
      imageLicense: cleanText(metadata.LicenseShortName),
      imageArtist: cleanText(metadata.Artist)
    }
  } catch (error) {
    console.error('Place image search error:', error)
    return null
  }
}
