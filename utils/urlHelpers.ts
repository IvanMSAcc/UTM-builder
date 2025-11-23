export const sanitizeInput = (text: string): string => {
  if (!text) return '';
  return text
    .toLowerCase()
    .trim()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/\s+/g, '-') // Spaces to hyphens
    .replace(/[^a-z0-9-.]/g, ''); // Remove special chars except . and -
};

export const isValidUrl = (urlString: string): boolean => {
    try { 
        return Boolean(new URL(urlString)); 
    }
    catch(e){ 
        return false; 
    }
}

export const validateInput = (text: string, fieldName: string): string | null => {
  if (!text) return null;

  // 1. Check for spaces
  if (/\s/.test(text)) {
    return `El campo '${fieldName}' no debe contener espacios en blanco.`;
  }

  // 2. Check for accents and diacritics (includes á, é, í, ó, ú, ñ, ç, ü, etc.)
  // Range \u00C0-\u00FF covers standard Latin-1 Supplement (Accents, Ñ, Ç, etc.)
  // We also check specifically for diereses and backticks/acutes if not covered or entered as separate chars
  if (/[\u00C0-\u00FF`´¨]/.test(text)) {
    return `El campo '${fieldName}' no debe contener acentos, ñ, ç o diéresis.`;
  }

  // 3. Check for forbidden special characters: { } [ ] ^ < > / & % ¿ ? ¡ ! |
  const forbiddenChars = /[{}[\]^<>/&%¿?¡!|]/;
  if (forbiddenChars.test(text)) {
    return `El campo '${fieldName}' contiene caracteres prohibidos ({ } [ ] ^ < > / & % ¿ ? ¡ ! |).`;
  }

  return null;
};