import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
  render() {
    return (
      <div className="container" my-3>
        <h2>NewsMonkey - Top headlines</h2>
        <div className="row">
            <div className="col-md-3">
               <NewsItem title="myTitle" description="mydesc"/>
            </div>
        
        <NewsItem/>
        <NewsItem/>
        <NewsItem/>
        </div>
        <NewsItem/>
        <NewsItem/>
      </div>
    )
  }
}

export default News
