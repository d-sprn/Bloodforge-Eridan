// src/data/character-creation/startAvatars.ts
import type { RaceId, ClassId } from './races';

export interface StarterAvatar {
  id: string;
  race: RaceId;
  gender: 'male' | 'female';
  class: ClassId;
  imageUrl: string;
  prompt: string;
}

export const STARTER_AVATARS: StarterAvatar[] = [
  // Human
  { id: 'human_male_warrior', race: 'human', gender: 'male', class: 'warrior', imageUrl: '/avatars/starter/human-male-warrior.webp', 
    prompt: 'modern lineage 2 style, male human warrior full body, heavy dark plate armor with gold accents, broadsword, short dark hair, determined face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'human_female_warrior', race: 'human', gender: 'female', class: 'warrior', imageUrl: '/avatars/starter/human-female-warrior.webp', 
    prompt: 'modern lineage 2 style, female human warrior full body, heavy dark plate armor with gold accents, broadsword, long dark hair in ponytail, determined face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'human_male_mage', race: 'human', gender: 'male', class: 'mage', imageUrl: '/avatars/starter/human-male-mage.webp', 
    prompt: 'modern lineage 2 style, male human mage full body, ornate dark robe with golden runes, glowing staff, long dark hair, mysterious face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'human_female_mage', race: 'human', gender: 'female', class: 'mage', imageUrl: '/avatars/starter/human-female-mage.webp', 
    prompt: 'modern lineage 2 style, female human mage full body, ornate dark robe with golden runes, glowing staff, long flowing dark hair, mysterious elegant face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },

  // Elf
  { id: 'elf_male_warrior', race: 'elf', gender: 'male', class: 'warrior', imageUrl: '/avatars/starter/elf-male-warrior.webp', 
    prompt: 'modern lineage 2 style, male elf warrior full body, elegant dark-green plate armor with gold leaf motifs, elegant longsword, long silver hair, sharp elegant face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'elf_female_warrior', race: 'elf', gender: 'female', class: 'warrior', imageUrl: '/avatars/starter/elf-female-warrior.webp', 
    prompt: 'modern lineage 2 style, female elf warrior full body, elegant dark-green plate armor with gold leaf motifs, elegant longsword, long silver hair, sharp elegant face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'elf_male_mage', race: 'elf', gender: 'male', class: 'mage', imageUrl: '/avatars/starter/elf-male-mage.webp', 
    prompt: 'modern lineage 2 style, male elf mage full body, flowing dark-green robe with golden runes, glowing crystal staff, long silver hair, wise elegant face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'elf_female_mage', race: 'elf', gender: 'female', class: 'mage', imageUrl: '/avatars/starter/elf-female-mage.webp', 
    prompt: 'modern lineage 2 style, female elf mage full body, flowing dark-green robe with golden runes, glowing crystal staff, long silver hair, wise elegant face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },

  // Orc
  { id: 'orc_male_warrior', race: 'orc', gender: 'male', class: 'warrior', imageUrl: '/avatars/starter/orc-male-warrior.webp', 
    prompt: 'modern lineage 2 style, male orc warrior full body, massive heavy spiked dark plate armor with gold, huge battleaxe, short black hair with tusks, fierce aggressive face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'orc_female_warrior', race: 'orc', gender: 'female', class: 'warrior', imageUrl: '/avatars/starter/orc-female-warrior.webp', 
    prompt: 'modern lineage 2 style, female orc warrior full body, massive heavy spiked dark plate armor with gold, huge battleaxe, long black hair with tusks, fierce aggressive face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'orc_male_mage', race: 'orc', gender: 'male', class: 'mage', imageUrl: '/avatars/starter/orc-male-mage.webp', 
    prompt: 'modern lineage 2 style, male orc mage full body, dark shamanic robe with bone and gold details, glowing totem staff, short black hair with tusks, fierce mystical face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'orc_female_mage', race: 'orc', gender: 'female', class: 'mage', imageUrl: '/avatars/starter/orc-female-mage.webp', 
    prompt: 'modern lineage 2 style, female orc mage full body, dark shamanic robe with bone and gold details, glowing totem staff, long black hair with tusks, fierce mystical face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },

  // Dark Elf
  { id: 'dark_elf_male_warrior', race: 'dark_elf', gender: 'male', class: 'warrior', imageUrl: '/avatars/starter/dark-elf-male-warrior.webp', 
    prompt: 'modern lineage 2 style, male dark elf warrior full body, sleek black-purple plate armor with silver accents, curved longsword, long white hair, cold arrogant face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'dark_elf_female_warrior', race: 'dark_elf', gender: 'female', class: 'warrior', imageUrl: '/avatars/starter/dark-elf-female-warrior.webp', 
    prompt: 'modern lineage 2 style, female dark elf warrior full body, sleek black-purple plate armor with silver accents, curved longsword, long white hair, cold arrogant face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'dark_elf_male_mage', race: 'dark_elf', gender: 'male', class: 'mage', imageUrl: '/avatars/starter/dark-elf-male-mage.webp', 
    prompt: 'modern lineage 2 style, male dark elf mage full body, dark elegant robe with purple and silver runes, glowing purple staff, long white hair, cold mysterious face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
  { id: 'dark_elf_female_mage', race: 'dark_elf', gender: 'female', class: 'mage', imageUrl: '/avatars/starter/dark-elf-female-mage.webp', 
    prompt: 'modern lineage 2 style, female dark elf mage full body, dark elegant robe with purple and silver runes, glowing purple staff, long white hair, cold mysterious face, cinematic dramatic lighting, warm golden and deep emerald green tones, dark fantasy atmosphere, highly detailed yet stylized, thick black outlines, epic pose, vertical composition --ar 2:3 --stylize 110 --v 6' },
];