import { PromptData } from '../types';

export function generatePrompt(data: PromptData): string {
  const parts = [];

  parts.push(`${data.photoType || '[PHOTO_TYPE]'}, ${data.angle || '[ANGLE]'}, featuring the specific Yakut man.`);
  parts.push(`He has a distinctive round face, warm dark monolid eyes, a wide open-mouth smile showing teeth, short black hair with bangs, ${data.emotion || '[EMOTION]'}.`);

  parts.push(`He is wearing ${data.clothing || 'his signature black leather fur-lined ushanka hat with earflaps down, and the black Adidas tracksuit jacket with three white stripes and a white logo'}.`);

  parts.push(`He is ${data.action || '[ACTION]'}. In his hands, he holds ${data.items || '[ITEMS]'}.`);
  parts.push(`The location is ${data.location || '[LOCATION]'}. The lighting is ${data.lighting || '[LIGHTING]'}. The overall atmosphere is ${data.atmosphere || '[ATMOSPHERE]'}.`);
  parts.push(`Photorealistic quality, 8k, highly detailed, sharp focus on the face.`);

  return parts.join('\n\n');
}
