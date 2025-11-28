import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/quizapp')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));


const questionSchema = new mongoose.Schema({
    id: Number,
    question: String,
    option1: String,
    option2: String,
    option3: String,
    option4: String,
    answer: String
});
const Question = mongoose.model('question_answer', questionSchema);

insertmany();
async function insertmany() {
    try {
        const questions = [
            {
                id: 1,
                question: "Which planet is known as the Red Planet?",
                option1: "Earth",
                option2: "Mars",
                option3: "Jupiter",
                option4: "Saturn",
                answer: "Mars"
            },
            {
                id: 2,
                question: "What is the largest mammal in the world?",   
                option1: "Elephant",
                option2: "Blue Whale",
                option3: "Giraffe",
                option4: "Hippopotamus",
                answer: "Blue Whale"
            },
            {
                id: 3,  
                question: "Who wrote the play 'Romeo and Juliet'?",
                option1: "William Shakespeare",
                option2: "Charles Dickens",
                option3: "Jane Austen",
                option4: "Mark Twain",
                answer: "William Shakespeare"
            },
            {
                id: 4,
                question: "What is the chemical symbol for gold?",
                option1: "Au",
                option2: "Ag",
                option3: "Fe",
                option4: "Hg",
                answer: "Au"
            },
            {
                id: 5,
                question: "Which organ in the human body is responsible for pumping blood?",
                option1: "Lungs",
                option2: "Liver",   
                option3: "Heart",
                option4: "Kidneys",
                answer: "Heart"
            },
            {
                id: 6,
                question: "What is the capital city of Japan?",
                option1: "Tokyo",
                option2: "Kyoto",
                option3: "Osaka",
                option4: "Hiroshima",
                answer: "Tokyo"     

            },
            {
                id: 7,
                question: "Which gas do plants absorb from the atmosphere during photosynthesis?",
                option1: "Oxygen",  
                option2: "Carbon Dioxide",
                option3: "Nitrogen",
                option4: "Hydrogen",
                answer: "Carbon Dioxide"
            },
            {
                id: 8,
                question: "Who painted the Mona Lisa?",
                option1: "Vincent van Gogh",
                option2: "Pablo Picasso",
                option3: "Leonardo da Vinci",
                option4: "Claude Monet",
                answer: "Leonardo da Vinci"
            },
            {
                id: 9,
                question: "What is the smallest prime number?",
                option1: "0",
                option2: "1",
                option3: "2",
                option4: "3",
                answer: "2"
            },  
            {
                id: 10,
                question: "Which continent is the Sahara Desert located on?",
                option1: "Asia",
                option2: "Africa",
                option3: "Australia",
                option4: "Europe",
                answer: "Africa"
            }   
        ];
        const que=await Question.insertMany(questions);
        console.log('successfully completed my detalis insertion', que);
    } catch (error) {
        console.log('error occurred during insertion', error);
    }   
}
app.get('/questions', async (req, res) => {
    try {
        const questions = await Question.find({});      
        res.json(questions);
    } catch (error) {
        res.json({ message: error.message });

    }
});
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
