const express = require("express");
const app = express();
const path = require("path");
const port=3000
app.use(express.json());
app.use(express.static("public"));
let secret = ""
let attempts = 0

function generateSecret(length){
    
   const words = [
  
  "cat", "dog", "bat", "rat", "sun", "sky", "cow", "fox", "ant", "pen",
  
  "tree", "book", "fish", "milk", "snow", "fire", "door", "lamp", "frog", "sand",
  
  "apple", "grape", "chair", "train", "snake", "plant", "light", "water", "phone", "pizza",
  
  "planet", "orange", "bridge", "monkey", "castle", "button", "window", "garden", "pencil", "circle",
  
  "computer", "holiday", "diamond", "picture", "teacher", "kitchen", "flaming", "monster", "country", "morning",

  "elephant", "airplane", "notebook", "backpack", "mountain", "football", "hospital", "computer", "shopping", "sunshine",
  
  "adventure", "chocolate", "television", "dictionary", "blackboard", "hamburger", "restaurant", "laboratory", "literature", "basketball",
  
  "technology", "basketballs", "volleyball", "journalist", "smartphone", "watermelon", "playground", "friendship", "environment", "leadership"
];
    
    const filtered = words.filter(word => word.length == length);
      const randomIndex = Math.floor(Math.random() * filtered.length);
    secret = filtered[randomIndex];

    attempts = 0
}

app.post("/start",(req,res)=>{
    const length=req.body.length
    generateSecret(length)

    res.json({
        message:"Game started",
        length:length
    })
})

app.post("/guess",(req,res)=>{

    const guess=req.body.guess
    attempts++

    if(guess===secret){
        return res.json({
            result:"correct",
            attempts:attempts
        })
    }

    let result=""

    for(let i=0;i<secret.length;i++){
        if(secret[i]===guess[i]){
            result+=secret[i]
        }else{
            result+="_  "
        }
    }

    res.json({
        result:result,
        attempts:attempts
    })

})

app.listen(port, () => {
    console.log(`Server running on port http://localhost:${port}`);
});
