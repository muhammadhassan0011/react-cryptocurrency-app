import React, { useState, useEffect } from "react";
import { Button, Menu, Typography, Avatar } from "antd";
import { Link } from "react-router-dom";
import {
    HomeOutlined,
    MoneyCollectOutlined,
    BulbOutlined,
    FundOutlined,
    MenuOutlined,
} from "@ant-design/icons";

import icon from "../images/cryptocurrency.png";

const Navbar = () => {
    const [activeMenu, setActiveMenu] = useState(true);
    const [screenSize, setScreenSize] = useState(null);

    // Handle screen resize
    useEffect(() => {
        const handleResize = () => setScreenSize(window.innerWidth);
        window.addEventListener("resize", handleResize);

        handleResize(); // initialize on mount

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Adjust menu visibility based on screen size
    useEffect(() => {
        if (screenSize < 760) {
            setActiveMenu(false);
        } else {
            setActiveMenu(true);
        }
    }, [screenSize]);

    const menuItems = [
        {
            key: "home",
            icon: <HomeOutlined />,
            label: <Link to="/">Home</Link>,
        },
        {
            key: "cryptocurrencies",
            icon: <FundOutlined />,
            label: <Link to="/cryptocurrencies">Cryptocurrencies</Link>,
        },
        {
            key: "news",
            icon: <BulbOutlined />,
            label: <Link to="/news">News</Link>,
        },
    ];

    return (
        <div className="nav-container">
            <div className="logo-container">
                <Avatar src={icon} size="large" />
                <Typography.Title level={2} className="logo">
                    <Link to="/">Cryptoverse</Link>
                </Typography.Title>

                {/* Toggle button for mobile */}
                <Button
                    className="menu-control-container"
                    onClick={() => setActiveMenu((prev) => !prev)}
                >
                    <MenuOutlined />
                </Button>
            </div>

            {activeMenu && <Menu theme="dark" items={menuItems} />}
        </div>
    );
};

export default Navbar;
