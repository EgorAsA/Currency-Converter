import React, { useState, useEffect } from 'react';
import { CurrencySelectorProps } from '../types/currency.types';
import { CurrencyApi } from '../services/currencyApi';
import style from "./CurrencyConverter.module.css";

const COMMON_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'RUB'];

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
                                                                      label,
                                                                      value,
                                                                      onChange,
                                                                      excludeCurrency
                                                                  }) => {
    const [currencies, setCurrencies] = useState<string[]>(COMMON_CURRENCIES);

    useEffect(() => {
        const loadCurrencies = async () => {
            try {
                const data = await CurrencyApi.fetchRates();
                const allCurrencies = Object.keys(data.rates);
                setCurrencies(allCurrencies.sort());
            } catch (error) {
                console.error('Failed to load currencies:', error);
            }
        };

        loadCurrencies();
    }, []);

    const filteredCurrencies = currencies.filter(
        currency => currency !== excludeCurrency
    );

    return (
        <div className={style.currencySelector}>
            <label htmlFor={`currency-${label}`}>{label}</label>
            <select
                id={`currency-${label}`}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={style.currencyDropdown}
            >
                <option value="">Select currency</option>
                {filteredCurrencies.map((currency) => (
                    <option key={currency} value={currency}>
                        {currency} - {getCurrencyName(currency)}
                    </option>
                ))}
            </select>
        </div>
    );
};

function getCurrencyName(code: string): string {
    const names: { [key: string]: string } = {
        USD: 'US Dollar',
        EUR: 'Euro',
        GBP: 'British Pound',
        JPY: 'Japanese Yen',
        CAD: 'Canadian Dollar',
        AUD: 'Australian Dollar',
        CHF: 'Swiss Franc',
        CNY: 'Chinese Yuan',
        RUB: 'Russian Ruble',
    };
    return names[code] || code;
}