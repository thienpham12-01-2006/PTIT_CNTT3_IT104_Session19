import React, { useState } from "react";

interface RandomQuoteProps {
  qute: string;
}

const quoteLists: RandomQuoteProps[] = [
  { qute: "Học, học nữa, học mãi." },
  {
    qute: "Thất bại là mẹ thành công.",
  },
  { qute: "Không có gì là không thể." },
  { qute: "Kiên tha lâu cũng đầy tổ." },
  { qute: "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau." },
];

export const RandomQuote = () => {
  const [quote, setQuote] = useState("Học, học nữa, học mãi.");

  const handleClick = () => {
    const randomIndex = Math.floor(Math.random() * quoteLists.length);
    setQuote(quoteLists[randomIndex].qute);
  };

  return (
    <>
      <h1>Câu nói truyền cảm hứng hôm nay:</h1>
      <div>{quote}</div>
      <button onClick={handleClick}>Lấy câu nói mới</button>
    </>
  );
};
