#!node
import fs from "node:fs/promises"

const filePath = process.argv[2];
const SpecificWord = process.argv[3];
if (!filePath) {
  console.log("❌ Please provide a file path");
  process.exit(1);
}
const FileRead = await fs.readFile(filePath, 'utf8');
const WordsArray = FileRead.split(/[\W]/).filter((words) => words);
//Here i am declaring an object to store all the values in key value pairs : 
let WordCounter = {};
let SpecificWordCounter = 0;
if (SpecificWord) {
  for (let i of WordsArray){
    if(i.toLowerCase()==SpecificWord){
      SpecificWordCounter++;
    }
  }
} else {
  WordsArray.forEach((values) => {
    if (values in WordCounter) {
      WordCounter[values] += 1;
    } else {
      WordCounter[values] = 1;
    }
  })
}
if(SpecificWord){
  console.log(`📊 Word  ${SpecificWord}  Appeared :${SpecificWordCounter} Times`);
}else{
  console.log("📊 Word Frequency:\n");
  console.log(WordCounter);
}