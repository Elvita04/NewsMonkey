import React, { Component } from 'react'

export class NewsItem extends Component {
  
  render() {
    let { title, description,imageUrl,newsUrl,author,date } = this.props;
    return (
        <div className="my-3">
        <div className="card" style={{ width: "18rem" }}>
          <img src={!imageUrl? "https://images.axios.com/Iu-Mw32SfnrKSwwlTG4QLBwZvNU=/1366x768/smart/2024/07/31/164936-1722444576207.jpg": imageUrl} className="card-img-top" alt="News Image" />
          <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text">{description}</p>
             <p className="card-text"><small className="text-body-secondary">By {!author?"unknown" :author} on {new Date(date).toString()} </small></p>
            <a rel='noreferrer' href={newsUrl} target='_blank' className="btn btn-sm btn-primary">read more</a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;