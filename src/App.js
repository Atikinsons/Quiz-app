import React, { Component } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TestQuestion from './components/TestQuestion'
import StartQuiz from './components/StartQuiz'

export default class App extends Component {
  constructor(props){
    super(props)
    this.state = {
      isQuizStarted: false,
      questionNumber: 0
    }
    this.startQuiz = this.startQuiz.bind(this)
    this.nextQuestion = this.nextQuestion.bind(this)
    this.pastQuestion = this.pastQuestion.bind(this)
    this.stopQuiz = this.pastQuestion.bind(this)
  }

quiz1 = {
  name: "HTML test",
  description: "This is a test about HTML",
  questions: [
    {
      id: 1,
      text: "Which tag is used for styling?",
      answers: ["h1", "style", "script", "input"],
      correct: "style"
    },
    {
      id: 2,
      text: "Which tag is used to create a paragraph?",
      answers: ["p", "div", "span", "h1"],
      correct: "p"
    },
    {
      id: 3,
      text: "Which tag is used to create a link?",
      answers: ["link", "a", "href", "url"],
      correct: "a"
    },
    {
      id: 4,
      text: "Which tag is used to insert an image?",
      answers: ["image", "img", "picture", "src"],
      correct: "img"
    },
    {
      id: 5,
      text: "Which tag creates the largest heading?",
      answers: ["h6", "heading", "h1", "head"],
      correct: "h1"
    },
    {
      id: 6,
      text: "Which tag is used to create a list?",
      answers: ["list", "ul", "li", "ol"],
      correct: "ul"
    },
    {
      id: 7,
      text: "Which attribute specifies an image URL?",
      answers: ["href", "link", "src", "alt"],
      correct: "src"
    },
    {
      id: 8,
      text: "Which tag is used to add JavaScript?",
      answers: ["js", "script", "javascript", "code"],
      correct: "script"
    },
    {
      id: 9,
      text: "Which tag is used to create a button?",
      answers: ["input", "click", "button", "btn"],
      correct: "button"
    },
    {
      id: 10,
      text: "Which tag contains metadata and the page title?",
      answers: ["body", "main", "footer", "head"],
      correct: "head"
    }
  ]
};

  startQuiz(){
    this.setState({isQuizStarted: true})
  }
  stopQuiz(){
    this.setState({isQuizStarted: false})
  }

  nextQuestion(){
    if(this.state.questionNumber < this.quiz1.questions.length - 1){
      this.setState((prev)=>({questionNumber: prev.questionNumber + 1}))
    }
  }
  pastQuestion(){
    if(this.state.questionNumber > 0){
      this.setState((prev)=>({questionNumber: prev.questionNumber - 1}))
    }
  }
  render() {
    return (
      <>
        <Header/>
        <main>
        {this.state.isQuizStarted ? (
                        <TestQuestion
                            questionId={this.quiz1.questions[this.state.questionNumber].id}
                            questionText={this.quiz1.questions[this.state.questionNumber].text}
                            answers={this.quiz1.questions[this.state.questionNumber].answers}
                            correct={this.quiz1.questions[this.state.questionNumber].correct}
                            next={this.nextQuestion}
                            past={this.pastQuestion}
                        />
                    ) : (
                        <StartQuiz 
                        name="Web test" 
                        description={this.quiz1.description}
                        start={this.startQuiz}/>
                    )}
          </main>
        <Footer/>
      </>
    )
  }
}
