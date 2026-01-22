## 🧩 Exercices React – Débutant (Shirt Shop)

### 1️⃣ Afficher le nombre de t-shirts

👉 Affiche le nombre total de t-shirts sous le titre **Shirt Shop**.

💡 Indice : utilise `shirts.length`

---

### 2️⃣ Ajouter un texte si la liste est vide

👉 Si `shirts.length === 0`, affiche :

> "Aucun t-shirt en stock"

---

### 3️⃣ Changer la couleur du texte selon la taille

👉 Si la taille est `"xxl"`, affiche le texte en **bold**.

💡 Indice : `style` ou `className`

---

### 4️⃣ Afficher uniquement les t-shirts en stock

👉 Ne rends que les t-shirts avec `inStock: true`.

💡 Indice : `.filter()`

---

### 5️⃣ Désactiver le bouton "Remove" si le t-shirt est en stock

👉 Le bouton **Remove** doit être désactivé (`disabled`) quand `inStock === true`.

---

### 6️⃣ Ajouter un placeholder dans l’input

👉 Ajoute un texte dans l’input :

> "Entrez une marque"

---

### 7️⃣ Empêcher l’ajout d’un t-shirt vide

👉 Si l’input est vide, le bouton d’ajout ne doit rien faire.

💡 Indice : `if (!input) return;`

---

### 8️⃣ Réinitialiser l’input après l’ajout

👉 Une fois le t-shirt ajouté, vide l’input.

💡 Indice : `setInput("")`

---

### 9️⃣ Afficher la couleur en majuscules

👉 Affiche `shirt.colour` en majuscules comme la marque.

💡 Indice : `.toUpperCase()`

---

### 🔟 Changer le statut "In stock"

👉 Ajoute un bouton **Toggle stock** qui inverse `inStock` pour un t-shirt.

💡 Indice :

```js
inStock: !shirt.inStock;
```

---

## 🎯 Objectifs pédagogiques travaillés

- `useState`
- événements (`onClick`, `onChange`)
- rendu conditionnel
- `.map()` / `.filter()`
- props implicites
- immutabilité du state
- logique simple côté front
