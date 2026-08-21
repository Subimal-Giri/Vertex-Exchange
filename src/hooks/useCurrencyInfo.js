import { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})

    useEffect(() => {
                // Call API & fetch
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
            .then((res) => res.json())
            .then((res) => setData(res[currency]))

        console.log("The data is: ",data);
    }, [currency])
    console.log("The data is: ",data);

    return data
}

export default useCurrencyInfo;

