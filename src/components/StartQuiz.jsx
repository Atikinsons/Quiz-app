import React, { Component } from 'react'

export default class StartQuiz extends Component {
  render() {
    return (
      <div>
        <h1>{this.proops.name}</h1>
        <p>{this.proops.desciption}</p>
        <button>Start</button>
      </div>
    )
  }
}
