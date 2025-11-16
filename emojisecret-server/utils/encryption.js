// Emoji encryption/decryption utilities with optional secret code support
const emojis = [
  '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
  '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '😘',
  '😗', '😚', '😙', '🥲', '😋', '😛', '😜', '🤪',
  '😌', '😔', '😑', '😐', '😶', '🤐', '🤨', '😐',
  '😏', '😒', '😞', '😔', '😟', '🥺', '😕', '🙁',
  '😲', '😖', '😤', '😠', '😡', '🤬', '😈', '👿',
  '💀', '☠️', '💩', '🤡', '👹', '👺', '👻', '👽',
  '👾', '🤖', '😺', '😸', '😹', '😻', '😼', '😽',
  '🎉', '🎊', '🎈', '🎁', '🎀', '🎂', '🍰', '🧁',
  '🍪', '🍩', '🍫', '🍬', '🍭', '🍮', '🍯', '🍼',
  '🥛', '☕', '🍵', '🍶', '🍾', '🍷', '🍸', '🍹',
  '🍺', '🍻', '🥂', '🥃', '🥤', '🧃', '🧉', '🧊',
  '⭐', '🌟', '✨', '⚡', '🔥', '💥', '🌈', '☀️',
  '🌙', '⭐', '💫', '🌠', '☄️', '🎯', '🎪', '🎨',
  '🎭', '🎬', '🎤', '🎧', '🎼', '🎹', '🎸', '🎺',
  '🎷', '🥁', '🎻', '🎲', '♠️', '♥️', '♦️', '♣️'
];

/**
 * Hash a secret code to get a consistent offset
 * @param {string} secret - The secret code
 * @returns {number} - Hash value for offset
 */
function hashSecret(secret) {
  if (!secret) return 0;
  
  let hash = 0;
  for (let i = 0; i < secret.length; i++) {
    const char = secret.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  return Math.abs(hash) % emojis.length;
}

/**
 * Convert text to emojis with optional secret code
 * @param {string} text - The text to encrypt
 * @param {string} secret - Optional secret code for additional security
 * @returns {string} - Encrypted emoji string
 */
function encryptToEmoji(text, secret = '') {
  if (!text) return '';
  
  const offset = hashSecret(secret);
  
  return text.split('').map(char => {
    const charCode = char.charCodeAt(0);
    const emojiIndex = (charCode + offset) % emojis.length;
    return emojis[emojiIndex];
  }).join('');
}

/**
 * Convert emojis back to text with optional secret code
 * @param {string} emojiString - The emoji string to decrypt
 * @param {string} secret - Optional secret code used during encryption
 * @returns {object} - { success: boolean, text: string, error: string }
 */
function decryptFromEmoji(emojiString, secret = '') {
  if (!emojiString) {
    return { success: false, text: '', error: 'No emojis provided' };
  }
  
  const offset = hashSecret(secret);
  const emojiArray = [...emojiString]; // Split emoji string properly
  
  // Validate that all characters are valid emojis
  const invalidEmojis = emojiArray.filter(emoji => !emojis.includes(emoji));
  if (invalidEmojis.length > 0) {
    return { 
      success: false, 
      text: '', 
      error: `Invalid emojis found: ${invalidEmojis.join(', ')}. Only use emojis from this app.` 
    };
  }
  
  const decrypted = emojiArray.map(emoji => {
    const index = emojis.indexOf(emoji);
    if (index === -1) return '';
    
    // Find the character that maps to this emoji with the offset
    for (let i = 0; i < 256; i++) {
      if ((i + offset) % emojis.length === index) {
        return String.fromCharCode(i);
      }
    }
    return '';
  }).join('');
  
  // Check if decryption resulted in something meaningful (not empty)
  if (!decrypted || decrypted.trim() === '') {
    return { 
      success: false, 
      text: '', 
      error: 'Decryption failed: unable to convert emojis back to text. Try with a different secret code if one was used.' 
    };
  }
  
  return { success: true, text: decrypted, error: null };
}

module.exports = {
  encryptToEmoji,
  decryptFromEmoji,
  emojis
};
