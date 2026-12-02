import React, { Component } from 'react'
import style from "../styles/components/Header.module.scss"

export default class Header extends Component {
  render() {
    return (
      <header className={style.header}>
        <h1>web Quiz</h1>
        <img src="images.png" alt="logo" />
      </header>
    )
  }
}
