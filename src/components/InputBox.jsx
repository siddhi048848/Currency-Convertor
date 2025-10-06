import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectedCurrency = "USD",
  amountDisabled = false,
  currencyDisable = false,
}) {
  const amountInputId = useId();

  return (
    <div className="bg-white rounded-lg p-4 flex flex-col gap-2 shadow">
      {/* Label Above Input */}
      <label
        htmlFor={amountInputId}
        className="text-gray-600 text-sm font-medium mb-1"
      >
        {label}
      </label>

      {/* Input + Dropdown in same row */}
      <div className="flex justify-between items-center">
        <input
          id={amountInputId}
          type="number"
          className="outline-none w-1/2 bg-transparent text-lg font-semibold text-gray-800"
          placeholder="Amount"
          disabled={amountDisabled}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />

        <div className="flex flex-col items-end w-1/2">
          <label className="text-gray-500 text-xs mb-1">Currency Type</label>
          <select
            className="rounded-lg px-2 py-1 bg-gray-100 cursor-pointer outline-none"
            value={selectedCurrency}
            onChange={(e) =>
              onCurrencyChange && onCurrencyChange(e.target.value)
            }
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
