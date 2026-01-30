import React, { useState } from 'react';
import { CurrencySelector } from './CurrencySelector';
import { ConversionHistory } from './ConversionHistory';
import { FavoritesList } from './FavoritesList';
import { Loader } from './Loader';
import { CurrencyApi } from '../services/currencyApi';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Conversion, FavoritePair } from '../types/currency.types';
import style from '../components/CurrencyConverter.module.css'

export const CurrencyConverter: React.FC = () => {
    const [amount, setAmount] = useState('1');
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [result, setResult] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [conversions, setConversions] = useLocalStorage<Conversion[]>('conversions', []);
    const [favorites, setFavorites] = useLocalStorage<FavoritePair[]>('favorites', []);

    const handleConvert = async () => {
        const numAmount = parseFloat(amount);

        if (!amount || isNaN(numAmount) || numAmount <= 0) {
            setError('Please enter a valid amount');
            return;
        }

        if (!fromCurrency || !toCurrency) {
            setError('Please select both currencies');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const { rate, result: conversionResult } = await CurrencyApi.convert(
                fromCurrency,
                toCurrency,
                numAmount
            );

            setResult(conversionResult);

            // Сохраняем в историю
            const newConversion: Conversion = {
                id: Date.now().toString(),
                from: fromCurrency,
                to: toCurrency,
                amount: numAmount,
                result: conversionResult,
                rate,
                timestamp: Date.now()
            };

            setConversions(prev => [newConversion, ...prev.slice(0, 9)]); // Храним последние 10
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Conversion failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSwap = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
        setResult(null);
        setError(null);
    };

    const handleAddToFavorites = () => {
        if (fromCurrency && toCurrency) {
            const newFavorite: FavoritePair = {
                id: `${fromCurrency}_${toCurrency}_${Date.now()}`,
                from: fromCurrency,
                to: toCurrency
            };

            // Проверяем, нет ли уже такой пары
            const exists = favorites.some(
                fav => fav.from === fromCurrency && fav.to === toCurrency
            );

            if (!exists) {
                setFavorites(prev => [newFavorite, ...prev]);
            }
        }
    };

    const handleRemoveFavorite = (id: string) => {
        setFavorites(prev => prev.filter(fav => fav.id !== id));
    };

    const handleSelectFavorite = (pair: FavoritePair) => {
        setFromCurrency(pair.from);
        setToCurrency(pair.to);
        setResult(null);
        setError(null);
    };

    const handleClearHistory = () => {
        setConversions([]);
    };

    const handleRemoveFromHistory = (id: string) => {
        setConversions(prev => prev.filter(conv => conv.id !== id));
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleConvert();
        }
    };

    return (
        <div className={style.converterContainer}>
            <div className={style.converterCard}>
                <header className={style.converterHeader}>
                    <h1>💱 Конвертер валют</h1>
                    <p className={style.subtitle}>Обменные курсы в режиме реального времени</p>
                </header>

                <div className={style.converterBody}>
                    <div className={style.inputGroup}>
                        <div className={style.inputField}>
                            <label htmlFor="amount">Сумма</label>
                            <input
                                id="amount"
                                type="number"
                                min="0"
                                step="0.01"
                                value={amount}
                                onChange={(e) => {
                                    setAmount(e.target.value);
                                    setError(null);
                                }}
                                onKeyPress={handleKeyPress}
                                placeholder="0.00"
                                disabled={isLoading}
                            />
                        </div>

                        <div className={style.currencyRow}>
                            <CurrencySelector
                                label="От"
                                value={fromCurrency}
                                onChange={(currency) => {
                                    setFromCurrency(currency);
                                    setError(null);
                                }}
                                excludeCurrency={toCurrency}
                            />

                            <button
                                className={style.swapButton}
                                onClick={handleSwap}
                                disabled={isLoading}
                                title="Swap currencies"
                            >
                                ↕
                            </button>

                            <CurrencySelector
                                label="К"
                                value={toCurrency}
                                onChange={(currency) => {
                                    setToCurrency(currency);
                                    setError(null);
                                }}
                                excludeCurrency={fromCurrency}
                            />
                        </div>

                        <div className={style.actionButtons}>
                            <button
                                className={style.convertButton}
                                onClick={handleConvert}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader size="small" color="#fff" />
                                        <span style={{ marginLeft: '8px' }}>Преобразование...</span>
                                    </>
                                ) : 'Преобразовать'}
                            </button>

                            <button
                                className={style.favoriteButton}
                                onClick={handleAddToFavorites}
                                disabled={!fromCurrency || !toCurrency || isLoading}
                                title="Add this pair to favorites"
                            >
                                ⭐ Добавить
                            </button>
                        </div>

                        {error && (
                            <div className={style.errorMessage}>
                                ⚠️ {error}
                            </div>
                        )}

                        {result !== null && (
                            <div className={style.resultDisplay}>
                                <div className={style.resultAmount}>
                                    <span className={style.fromAmount}>{amount} {fromCurrency}</span>
                                    <span className={style.equals}> = </span>
                                    <span className={style.toAmount}>{result.toFixed(2)} {toCurrency}</span>
                                </div>
                                <div className={style.rateInfo}>
                                    1 {fromCurrency} = {(result / parseFloat(amount)).toFixed(6)} {toCurrency}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className={style.sidebar}>
                <FavoritesList
                    favorites={favorites}
                    onSelect={handleSelectFavorite}
                    onRemove={handleRemoveFavorite}
                />

                <ConversionHistory
                    conversions={conversions}
                    onClear={handleClearHistory}
                    onRemove={handleRemoveFromHistory}
                />
            </div>
        </div>
    );
};