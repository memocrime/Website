// helper function for formatting pixel fonts

export const textFormat = (s) => s
    .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>') 
    .replace(/\*([\s\S]+?)\*/g, '<em>$1</em>');
