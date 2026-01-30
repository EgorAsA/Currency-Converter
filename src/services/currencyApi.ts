import { CurrencyData } from '../types/currency.types';

// API
const BASE_URL = 'https://v6.exchangerate-api.com/v6/9bf0cf2a4774d3d77b6b9747';

// Фолбэк данные на случай отключенного API
const FALLBACK_RATES: { [key: string]: number } = {
    USD: 1,
    EUR: 0.85,
    GBP: 0.73,
    JPY: 110.5,
    CAD: 1.25,
    AUD: 1.35,
    CHF: 0.92,
    CNY: 6.45,
    RUB: 75.5,
    INR: 74.5,
    BRL: 5.25,
    MXN: 20.5,
    KRW: 1180,
    TRY: 8.5,
    ZAR: 14.8,
};

export class CurrencyApi {

    static async fetchRates(baseCurrency: string = 'USD'): Promise<CurrencyData> {
        if (baseCurrency === 'USD') {
            return {
                base: 'USD',
                rates: FALLBACK_RATES,
                timestamp: Date.now()
            };
        }

        try {
            const response = await fetch(
                `${BASE_URL}/pair/${baseCurrency}/'USD'`
            );

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();

            const rates: { [key: string]: number } = {};
            Object.entries(data.rates).forEach(([currency, rate]) => {
                rates[currency] = rate as number;
            });

            rates[baseCurrency] = 1;

            return {
                base: data.base,
                rates,
                timestamp: Date.now()
            };
        } catch (error) {
            console.warn('Using fallback data:', error);
            const rates: { [key: string]: number } = {};
            const usdToBase = 1 / (FALLBACK_RATES[baseCurrency] || 1);

            Object.keys(FALLBACK_RATES).forEach(currency => {
                rates[currency] = FALLBACK_RATES[currency] * usdToBase;
            });

            return {
                base: baseCurrency,
                rates,
                timestamp: Date.now()
            };
        }
    }

    static async convert(
        from: string,
        to: string,
        amount: number
    ): Promise<{ rate: number; result: number }> {
        if (from === to) {
            return {
                rate: 1,
                result: amount
            };
        }

        try {
            const response = await fetch(
                `${BASE_URL}/pair/${from}/${to}`
            );

            if (!response.ok) {
                throw new Error(`Conversion failed: ${response.status}`);
            }

            const data = await response.json();

            return {
                rate: data.conversion_rate,
                result: data.conversion_rate * amount
            };
        } catch (error) {
            console.warn('Using fallback conversion:', error);

            const fromRate = FALLBACK_RATES[from] || 1;
            const toRate = FALLBACK_RATES[to] || 1;
            const rate = toRate / fromRate;

            return {
                rate,
                result: amount * rate
            };
        }
    }
}