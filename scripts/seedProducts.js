#!/usr/bin/env node
(async () => {
  // Simple seed script to insert products into Supabase.
  // Usage: TABLE_NAME=products node scripts/seedProducts.js

  const SUPABASE_URL = "https://mvwxqasxmktrqcmqlhwq.supabase.co";
  const SUPABASE_API_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12d3hxYXN4bWt0cnFjbXFsaHdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzNTI4NTEsImV4cCI6MjA4MDkyODg1MX0.Y1fuVsXTRMdKpFut0e-WiHlMU55iEI7rbANcLUnic14";

  const TABLE = process.env.TABLE_NAME || process.env.TABLE || "products";

  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(SUPABASE_URL, SUPABASE_API_KEY);

  // Product list (copied from src/data/product.ts). We omit `id` so DB can assign it.
  const products = [
    {
      title: "Corsair K55 RGB Pro Gaming Keyboard",
      price: 49.99,
      description:
        "Bàn phím gaming Corsair K55 RGB Pro với 6 phím macro, chống nước IP42, đèn nền RGB đa vùng.",
      category: "bàn phím",
      image:
        "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRkpUy8zlPtXx8CllWSHCTKPEuzyvIE_EKsEkVvOz0mqngD5HaIFQ1sH3SrklNwuu2Qk4j6nYOMho30epISOQ8zU9SkfEZ8PBs_fofaqvw1Vij5NxAzQ_Of&usqp=CAc",
    },
    {
      title: "Logitech MX Master 3S Wireless Mouse",
      price: 89.99,
      description:
        "Chuột không dây Logitech MX Master 3S với cảm biến 8000 DPI, siêu êm, hỗ trợ 3 thiết bị cùng lúc.",
      category: "chuột",
      image:
        "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSj6Yh-gROkjZhd_GUMLsXsZC-BOoXoxIT5iz68bdtCAgzlZdTaYRDP4gjnckAOiGEiX6D_cm9yRVAX07GfaKkfhy_iW5AKso9ZviYQHUkwEb2hvMvP0XrpTlOeJlIppeI1mXIsYjk&usqp=CAc",
    },
    {
      title: "Kingston NV2 1TB NVMe SSD",
      price: 64.99,
      description:
        "Ổ cứng Kingston NV2 NVMe SSD tốc độ cao 3500MB/s, phù hợp nâng cấp laptop và PC.",
      category: "ổ cứng",
      image:
        "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "Samsung 980 PRO 500GB NVMe SSD",
      price: 79.99,
      description:
        "SSD Samsung 980 PRO PCIe 4.0 tốc độ 6900MB/s, siêu nhanh cho gaming và đồ họa.",
      category: "ổ cứng",
      image:
        "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "HyperX Fury DDR4 16GB 3200MHz",
      price: 39.99,
      description:
        "RAM HyperX Fury DDR4 dung lượng 16GB bus 3200MHz, hiệu năng ổn định cho gaming.",
      category: "ram",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "Corsair Vengeance RGB Pro 16GB",
      price: 69.99,
      description:
        "RAM Corsair Vengeance RGB Pro RGB đẹp mắt, hiệu năng cao, hỗ trợ XMP 2.0.",
      category: "ram",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "Logitech C920 HD Pro Webcam",
      price: 59.99,
      description:
        "Webcam Logitech C920 quay video Full HD 1080p, micro kép chống ồn, phù hợp học online và livestream.",
      category: "webcam",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "Elgato Wave 1 USB Microphone",
      price: 119.99,
      description:
        "Micro thu âm Elgato Wave 1 chất lượng cao, giảm nhiễu, phù hợp streamer và podcaster.",
      category: "microphone",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "SteelSeries QcK Heavy Mouse Pad",
      price: 24.99,
      description:
        "Lót chuột SteelSeries QcK Heavy dày 6mm, bám bàn tốt, bề mặt mịn tối ưu cho game FPS.",
      category: "lót chuột",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "Razer Firefly V2 RGB Mouse Pad",
      price: 49.99,
      description:
        "Lót chuột RGB Razer Firefly V2 siêu mỏng, LED Chroma, bề mặt ma sát thấp cho tốc độ cao.",
      category: "lót chuột",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "Anker USB-C Hub 7-in-1",
      price: 29.99,
      description:
        "Hub Anker 7-in-1 hỗ trợ HDMI 4K, USB 3.0, SD/TF, USB-C PD 100W.",
      category: "hub",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
    {
      title: "Ugreen USB 3.0 Hub 4 Ports",
      price: 12.99,
      description:
        "Hub USB 3.0 Ugreen 4 cổng tốc độ cao, nhỏ gọn, tiện lợi khi dùng laptop.",
      category: "hub",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    },
  ];

  try {
    console.log(`Inserting ${products.length} products into table '${TABLE}'...`);

    // Remove id fields in case they exist; keep other fields.
    const payload = products.map((p) => {
      const copy = { ...p };
      delete copy.id;
      return copy;
    });

    const { data, error } = await supabase.from(TABLE).insert(payload).select();

    if (error) {
      console.error("Insert error:", error);
      process.exitCode = 1;
      return;
    }

    console.log(`Inserted ${data.length} rows.`);
    console.log("Done.");
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  }
})();
