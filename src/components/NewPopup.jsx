import React from "react";

const NewPopup = ({ news, onClose }) => {
    return (
        <div className="news-popup">

            <div className="news-popup-close" onClick={onClose}>
                &times;
            </div>

            <h1>{news.title}</h1>

            <div className="news-popup-container">
                <div className="news-popup-content">
                    <div className="flex">
                        <div>Author: {news.creator || "Unknown"}</div>
                        <div>Date: {news.pubDate}</div>
                    </div>

                    <div className="flex">
                        <div>Source: {news.source_id}</div>
                        <div>
                            <strong>Category:</strong> {news.category?.join(", ")}
                        </div>
                    </div>

                    <img
                        className="news-popup-img"
                        src={news.image_url}
                        alt="news"
                    />

                    <p>{news.description}</p>
                </div>
            </div>

            <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
                className="news-popup-btn"
            >
                COMPLETE ARTICLE
            </a>
        </div>
    );
};

export default NewPopup;
