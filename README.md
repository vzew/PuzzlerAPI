# 📦 Puzzle API

API simples e leve para manipulação de puzzles. Feita com TypeScript e Express.

---

## 🚀 Tecnologias utilizadas

- **TypeScript**
- **Node.js**
- **Express**
- **Cors**

---

## 📌 Como rodar o projeto

1. Clone o repositório:
   ```bash
   git clone https://github.com/vzew/PuzzlerAPI.git
   cd PuzzlerAPI
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Rode o projeto em modo desenvolvimento:
   ```bash
   npm run dev
   ```

4. A API estará disponível em:
   ```
   http://localhost:80
   ```

---

## 📖 Endpoints


### 📥 `GET /api/`

- **Descrição:** Retorna um puzzle aleatório.
- **Resposta:**
  ```json
  {
    "category": "mathematics",
    "questionObj": {
      "id": 11,
      "question": "Qual é o dobro de 23?",
      "answer": [
        "46",
        "46"
      ]
    }
  }
  ```

---

### 📥 `GET /api/:category`

- **Descrição:** Retorna um puzzle aleatório de uma categoria especifica.
- **Resposta:**
  ```json
  {
    "category": "technology",
    "questionObj": {
      "id": 15,
      "question": "Qual foi o primeiro videogame da Nintendo?",
      "answer": [
        "NES",
        "Nintendo Entertainment System",
        "nes"
      ]
    }
  }
  ```
  
---

### 📥 `GET /api/categories`

- **Descrição:** Retorna todas as categorias.
- **Resposta:**
  ```json
  ["general, mathematics, technology, literature, geography, history, science, music, ..."]
  ```
---


> Feito com 💙 por [hax](https://github.com/vzew).
