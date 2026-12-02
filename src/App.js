import React, { Component } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TestQuestion from './components/TestQuestion'
import StartQuiz from './components/StartQuiz'

export default class App extends Component {
  constructor(proops){
    super(proops)
    this.state = {
      isQuizStarted: false,
    }
  }
  render() {
    return (
      <>
        <Header/>
        <main>
        {this.state.isQuizStarted ? (
                        <TestQuestion
                            questionId={0}
                            questionText={
                                "What on the list is not programming language?"
                            }
                            answers={[
                                "JavaScript",
                                "HTML",
                                "C#",
                                "Cobol",
                                "Rust",
                            ]}
                        />
                    ) : (
                        <StartQuiz name="Web test" description="Something..." />
                    )}
          </main>
        <Footer/>
      </>
    )
  }
}
