import { Client } from "pg";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables from .env file

const SQL = `
INSERT INTO product(productname,productdiscription,productprice,avaliability,quantity)
VALUES
('Wireless Ergonomic Mouse', 'A comfortable mouse designed for all-day use with a rechargeable battery.', 29.99, TRUE, 150),
('Mechanical Gaming Keyboard', 'RGB backlit keyboard with responsive blue switches and a durable aluminum frame.', 89.50, TRUE, 75),
('27-inch 4K Monitor', 'A UHD monitor with HDR support, perfect for creative work and entertainment.', 349.00, FALSE, 0),
('HD 1080p Webcam', 'Webcam with built-in microphone for clear video calls and streaming.', 55.25, TRUE, 120),
('Adjustable Laptop Stand', 'Ergonomic aluminum stand to elevate your laptop for better posture.', 35.99, FALSE, 0);`;

async function main() {
    console.log("seeding database...");
    const dbClient = new Client({
        connectionString: `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`,
    });
    await dbClient.connect();
    await dbClient.query(SQL);
    await dbClient.end();
    console.log("seeding completed");
}

main();