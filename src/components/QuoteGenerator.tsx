import { useEffect, useState } from "react"
import './QuoteGenerator.css';
interface Quote {
  quote: string;
  author: string;
  categoory: string;
}
const QuoteGenerator = () => {


  const [data, setData] = useState<Quote[]>([{
    quote: '',
    author: '',
    categoory: ''
  }]);
  const [loading, setLoading] = useState(false);
  const [ran, setRan] = useState(0);
  useEffect(() => {
    async function fetchQuotes() {
      setLoading(true);
      const res = await fetch("https://api.api-ninjas.com/v1/quotes", {
        headers: {
          'X-Api-Key': '7IgPIO2pYxomuY2XEOgqsA==nnTSQnEXCWvw9r1k'
        },

      });
      const dataRes = await res.json();

      setData(dataRes);
      setLoading(false);
      console.log(dataRes)
    }

    fetchQuotes();
  }, [ran])
  return (
    <div className="mainContainer">
      <div className="content">
        {!loading ? <div className="topConte">
          <div className="quotesBlock">
            {data[0].quote}
          </div>
          <div className="authorBlock">
           -- {data[0].author}
          </div>
        </div> : <p className="loadingBlock">Loading</p>}
        <button id="btn" onClick={() => setRan((ele) => ele + Math.floor(Math.random() * 100))}>Generate Quote</button>
      </div>
    </div>
  )
}

export default QuoteGenerator