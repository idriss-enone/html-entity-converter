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



console.log(convertHTML("Dolce & Gabbana"));
// Dolce &amp; Gabbana

console.log(convertHTML("Hamburgers < Pizza < Tacos"));
// Hamburgers &lt; Pizza &lt; Tacos

console.log(convertHTML("Sixty > twelve"));
// Sixty &gt; twelve

console.log(convertHTML('Stuff in "quotation marks"'));
// Stuff in &quot;quotation marks&quot;

console.log(convertHTML("Schindler's List"));
// Schindler&apos;s List

console.log(convertHTML("<>"));
// &lt;&gt;

console.log(convertHTML("abc"));
// abc