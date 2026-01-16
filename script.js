const htmlEntities = { 
    "&": "&amp;", 
    "<": "&lt;", 
    ">": "&gt;", 
    '"': "&quot;", 
    "'": "&apos;" 
}; 

function convertHTML(str) { 
    let convertedStr = ""; 
    for (let i = 0; i < str.length; i++) { 
        let char = str[i]; 
        if (Boolean(htmlEntities[char])) { 
            convertedStr += htmlEntities[char]; 
        } else { 
            convertedStr += char; 
        } 
    } 
    return convertedStr; 
}