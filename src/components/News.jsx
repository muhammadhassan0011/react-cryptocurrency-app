import React, { useState } from "react";
import { useGetCryptosNewsQuery } from "../services/cryptoNewsApi.js"
import { useGetCryptosQuery } from "../services/cryptoApi.js";
// FROM  antd ... 
import { Card, Row, Col, Select, Spin } from "antd";
import Title from "antd/es/typography/Title";
import NewPopup from "./NewPopup.jsx";


const demoImage = 'https://www.ft.com/__origami/service/image/v2/images/raw/https%3A%2F%2Fd1e00ek4ebabms.cloudfront.net%2Fproduction%2F3eeb15d1-a70f-45cd-a02a-f4a21bf36674.png?fit=scale-down&source=next&width=700';

const News = ({ simplified }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedNews, setSelectedNews] = useState(null);
    const [newsCategory, setNewsCategory] = useState("Cryptocurrency");
    const { data: cryptoNews, isFetching, error } = useGetCryptosNewsQuery({ newsCategory, count: simplified ? 6 : 10 });
    const { data } = useGetCryptosQuery(100);
    // this is formate : ____________ > 
    // const { data: cryptoNews, isFetching, error } = useGetCryptosNewsQuery(count);


    // if (isFetching) return <h2>Loading News...</h2>; // Instead we use( Spin ) from antd ... >> 
    if (error) return <h2>Failed to fetch news.</h2>;

    function handleCardClick(news) {
        setIsOpen(true);
        setSelectedNews(news)
    }

    function handleClose() {
        setIsOpen(false)
        setSelectedNews(null);
    }

    return <>
        {isOpen && <NewPopup news={selectedNews} onClose={handleClose} />}
        <Row gutter={[24, 24]}>
            {!simplified && (
                <Col span={24}>
                    <Select
                        showSearch
                        className="select-news"
                        placeholder="Select a Crypto"
                        optionFilterProp="children"
                        value={newsCategory}
                        onChange={(value) => setNewsCategory(value)}
                        filterOption={(input, option) =>
                            option.children.toLowerCase().includes(input.toLowerCase())
                        }
                    >
                        <Select.Option value="Cryptocurrency">Cryptocurrency</Select.Option>
                        {data?.data?.coins.map((coin) => (
                            <Select.Option key={coin.uuid} value={coin.name}>
                                {coin.name}
                            </Select.Option>
                        ))}
                    </Select>
                </Col>
            )}

            <Spin spinning={isFetching}>
                <Row gutter={[24, 24]}>
                    {cryptoNews?.results?.map((news, i) => (
                        <Col xs={24} sm={12} lg={8} key={news.article_id || i}>
                            <Card
                                hoverable
                                className="news-card"
                                onClick={() => handleCardClick(news)}
                            >
                                <div className="news-image-container">
                                    <Title className="news-title" level={4}>
                                        {news.title}
                                    </Title>
                                    <img
                                        src={news.image_url || demoImage}
                                        className="news-image"
                                        alt="news_image"
                                    />
                                </div>
                                <p>
                                    {news.description && news.description.length > 100
                                        ? `${news.description.substring(0, 100)} ...`
                                        : news.description}
                                </p>
                                <p className="news-date">{news.pubDate}</p>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Spin>
        </Row>;
    </>
};

export default News;