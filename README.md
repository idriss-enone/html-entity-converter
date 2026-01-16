# HTML Entity Converter 

## Objectif 

Implémenter une fonction `convertHTML` qui convertit les caractères spéciaux d'une chaîne en leurs entités HTML correspondantes. 

---

## Description du projet 

- La fonction `convertHTML` accepte une chaîne (`str`) en argument. 
- Elle parcourt chaque caractère de la chaîne. 
- Si le caractère correspond à une clé du dictionnaire `htmlEntities`, il est remplacé par son entité HTML. 
- Sinon, le caractère est conservé tel quel. 
- La fonction retourne la nouvelle chaîne convertie. 

---

## Fonction attendue 

```js 
function convertHTML(str)
```

---

## Exemples 

```js
// Consoles demandées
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
```

---

## Compétences développées

- Création et utilisation de fonctions en JavaScript
- Manipulation des chaînes de caractères avec boucles et conditions
- Utilisation d’un dictionnaire (objet) pour gérer les correspondances
- Respect des consignes de tests unitaires et validation des cas d’usage

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |


---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/html-entity-converter.git 
   ```

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js
      ```

---

## Auteur

Projet réalisé par **Idriss Enone** dans le cadre d’un apprentissage en JavaScript.

---
