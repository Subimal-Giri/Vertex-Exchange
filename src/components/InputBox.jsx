import React, { useId, useState, useEffect } from 'react'

function currencyToCountryCode(currency = "") {
    if (currency.toLowerCase() === "eur") {
        return "EU"
    }
    return currency.slice(0, 2).toUpperCase()
}

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",
}) {
    const amountInputId = useId()
    const [flagBroken, setFlagBroken] = useState(false)

    useEffect(() => {
        setFlagBroken(false)
    }, [selectCurrency])

    const flagUrl = `https://flagsapi.com/${currencyToCountryCode(selectCurrency)}/flat/64.png`

    return (
        <div className={`bg-[#0e1626]/50 border border-white/10 p-4 rounded-xl text-sm flex transition-colors duration-300 hover:border-[#c9a15a]/30 ${className}`}>
            <div className="w-1/2">
                <label htmlFor={amountInputId} className="font-mono-tag text-[10px] tracking-[0.2em] uppercase text-[#cdd6e3]/50 mb-2 inline-block">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="ve-focus outline-none w-full bg-transparent py-1 font-display text-xl text-[#f2ede2] placeholder:text-[#cdd6e3]/30 disabled:text-[#cdd6e3]/70 disabled:cursor-not-allowed"
                    type="number"
                    placeholder="0.00"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="font-mono-tag text-[10px] tracking-[0.2em] uppercase text-[#cdd6e3]/50 mb-2 w-full">Currency</p>
                <div className="flex items-center gap-2">
                    {!flagBroken && (
                        <img
                            key={selectCurrency}
                            src={flagUrl}
                            alt={`${selectCurrency.toUpperCase()} flag`}
                            className="w-8 h-7 object-cover border-white/15 bg-[#161f33] shrink-0"
                            onError={() => setFlagBroken(true)}
                        />
                    )}
                    <select className="ve-focus rounded-lg px-2.5 py-1.5 bg-[#161f33] border border-white/10 text-[#e4c98a] uppercase tracking-wide text-xs cursor-pointer outline-none transition-colors duration-200 hover:border-[#c9a15a]/50"
                        value={selectCurrency}
                        onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                        disabled={currencyDisable}
                    >
                        {currencyOptions.map((currency) => (
                            <option key={currency} value={currency}>
                                {currency}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}

export default InputBox;

