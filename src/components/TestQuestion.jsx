import React, { Component } from 'react';
import style from "../styles/components/TestQuestion.module.scss"

export default class TestQuestion extends Component {
  constructor(props){
    super(props)
    this.state={
      userAnswers: []
    }
    this.addAnswer = this.addAnswer.bind(this)
  }

  addAnswer(event){
    this.setState(prev=>{
      prev.userAnswers[this.props.questionId - 1] = event.target.value
      return prev
    })
  }

  componentDidUpdate(prevProps){
    if(prevProps.questionId !== this.props.questionId){
      document.querySelectorAll(".radio").forEach(input=>{
        input.checked = input.value === this.state.userAnswers[this.props.questionId - 1]
      })
    }
  }
  render() {
    return (
      <div className='question'>
        <button onClick={this.props.stop}>Stop</button>
        <h2>Question #{this.props.questionId}: {this.props.questionText}</h2>
        {this.state.userAnswers}
        <ul>
            {this.props.answers.map((a, index)=>(
            <li key={index}>
                <input className="radio" type="radio" name="answer" id={"answer_" + index}  value={a} onChange={this.addAnswer} />
                <label htmlFor={"answer_" + index}>{a}</label>
            </li>
            ))}
        </ul>
        <button onClick={this.props.next}>Next</button>
        <button onClick={this.props.past}>Past</button>
      </div>
    )
  }
}
